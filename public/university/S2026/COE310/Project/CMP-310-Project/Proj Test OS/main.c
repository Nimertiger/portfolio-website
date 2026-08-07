#include <unistd.h>
#include <stdio.h>
#include <pthread.h>
#include <semaphore.h>
#include <sys/time.h> //for timestamps
#include <stdlib.h>     // for standard functions



#define NUM_PRODUCER_ITEMS 20  //Each producer thread will produce 20 items before exitting
#define POISON_PILL -1 //Poison pill is assigned value of -1 as consumer will terminate when a negative value is consumed

typedef struct
{

//Mutex and Semaphores:
pthread_mutex_t mutex,mutex_p;  // 2 mutexes, one for regular and one for priority buffer
// empty and full semaphores are used to ensure that no over or underflow occurs. The producer signals full and waits on empty while the consumer signals empty and waits on full
//Priority processing has its own separate empty and full semaphores
sem_t *empty,*empty_p;    //signaled by consumer to let producers know that an index is available
sem_t *full,*full_p;    //signaled by producer to let consumers know that an item has been produced

// Shared variables
int *buffer;                   //shared buffer
int *priority_buffer;           //priority buffer
int buffer_size;               //inputted by user when executing program
int total_items_to_produce;    //producer_count*20

int in;//points to the first available index where producer can produce
int out;  //points to the first available index where consumer can consume

int in_priority;//points to the first available index where producer can produce in priority buffer
int out_priority;  //points to the first available index where consumer can consume in priority buffer




//latency tracking varabiles:
double *enqueue_time_p, *enqueue_time;   //buffer enqueue times
double total_latency,total_latency_p;  //latency of the process

}SharedData;// to be used in ThreadData
void produce(SharedData *data, int id, int prod_item);
void produce_priority(SharedData *data, int id, int prod_item);
void consume(SharedData *data, int id, int cons_item);
void consume_priority(SharedData *data, int id);
void consume_poison(SharedData *data, int id, int cons_item);
void *producer(void *arg);
void *consumer(void *arg);
typedef struct
{
SharedData *data;
int id;
}ThreadData;// contains a pointer to the shareddata as well as a thread id

double now(void) { //this is for latency calculation
    struct timeval t;
    gettimeofday(&t, NULL);
    return t.tv_sec + t.tv_usec / 1e6; //seconds with microsecond precision
    
    
}





//producer threads runner function
void *producer(void *prod) {//takes a ThreadData as argument
    ThreadData thread_data = *(ThreadData *)prod;
    SharedData *data=thread_data.data;
    int id=thread_data.id;

    for (int i = 0; i < NUM_PRODUCER_ITEMS; i++) {

        int priority = rand()%4;
        int prod_item = rand() % 100;
        

        if (priority == 1) {//if prioirity == 1 assign item an urgent priority
            produce_priority(data, id, prod_item);

        }

        else{
            produce(data, id, prod_item);
        }


    }

    printf("[Producer #%d] Finished and produced %d items.\n", id, NUM_PRODUCER_ITEMS);
    
    pthread_exit(NULL); //the current thread is killed, waiting to be joined
}





void produce(SharedData *data, int id, int prod_item) {
        sem_wait(data->empty);              //producer waits on empty buffer, we want mutual exclusion without busy waiting
        pthread_mutex_lock(&data->mutex);   //locking mutex

        data->enqueue_time[data->in] = now(); //recording enqueue time
        data->buffer[data->in] = prod_item; //place produced item into the buffer

        printf("[Producer #%d] Produced item: %d at index %d\n", id, prod_item, data->in);

        data->in = (data->in + 1) % data->buffer_size;  //circular increment

        pthread_mutex_unlock(&data->mutex); // unlocking the mutex
        sem_post(data->full);              //signal buffer is not empty
    
    }


void produce_priority(SharedData *data, int id, int prod_item) {//producing an urgent item
        sem_wait(data->empty_p);              //producre waits on priority buffer empty
        pthread_mutex_lock(&data->mutex_p);

        // handle URGENT ITEM
        data->enqueue_time_p[data->in_priority] = now();
        data->priority_buffer[data->in_priority] = prod_item;      //place produced item into the priority buffer
        printf("[Producer #%d] Produced URGENT item: %d at index %d\n", id, prod_item, data->in_priority);


        data->in_priority = (data->in_priority + 1) % data->buffer_size;
                   


        pthread_mutex_unlock(&data->mutex_p);
        sem_post(data->full_p);    //signal priority buffer not empty
    }



//runner function for consumer thread
void *consumer(void *cons) {//takes a ThreadData argument
    ThreadData thread_data = *(ThreadData *)cons;
    SharedData *data=thread_data.data;
    int id=thread_data.id;

    while (1) {

        //checked priority before normal buffer
        if (sem_trywait(data->full_p) == 0) { //this simply checks if an item is available to be consumed. Very neat sem trick, source: https://pubs.opengroup.org/onlinepubs/000095399/functions/sem_trywait.html
            pthread_mutex_lock(&data->mutex_p);  //priority mutex locked
            consume_priority(data, id);
            continue; //skipping normal buffer logic since urgent item consumed
        }

        sem_wait(data->full);
        pthread_mutex_lock(&data->mutex);

        int cons_item = data->buffer[data->out]; //consuming the item



        if (cons_item == POISON_PILL) { //once consuming complete only poison pill remains, indicating to terminate gracefully
            consume_poison(data, id,cons_item);
            break;
        }
    

        else{
            consume(data, id,cons_item);

        }
        
    }

    printf("[Consumer #%d] Finished consuming.\n", id);

    pthread_exit(NULL);
}

void consume(SharedData *data, int id,int cons_item) { //consume a normal item (non-priority)


    //track latency on consumed object
    double dequeue_time = now(); //record deqeueue
    double latency = dequeue_time - data->enqueue_time[data->out];     //compute latency by subtracting the time of enqueuing from the time the item was dequeued
    data->total_latency += latency;   //increments total latency by the latency of the current item consumption
    printf("[Consumer #%d] Consumed item: %d at index %d | Latency: %.6f micro_s\n",id, cons_item, data->out, latency*1e6);//latency stored in seconds and printed in microseconds

    data->out = (data->out + 1) % data->buffer_size; //increment index circularly

    pthread_mutex_unlock(&data->mutex);
    sem_post(data->empty);  //signal empty spot in buffer so that producer thread can produce next item
}


void consume_priority(SharedData *data, int id) { //consume an urgent item
           
            //track latency on consumed urgent object
            double dequeue_time = now(); // record dequeue time
            double latency = dequeue_time - data->enqueue_time_p[data->out_priority]; //computing latency by subtracting enqueue time from dequeue time
            int cons_item = data->priority_buffer[data->out_priority]; //consume the urgent item from the priority buffer

            data->total_latency_p += latency; //increment total latency by the latency of this urgent item consumption
            printf("[Consumer #%d] Consumed URGENT item: %d at index %d | Latency: %.6f micro_s\n", id, cons_item, data->out_priority, latency*1e6);//printing time in microsecs

          
            data->out_priority = (data->out_priority + 1) % data->buffer_size; //next index

            pthread_mutex_unlock(&data->mutex_p); //mutex unlock
            sem_post(data->empty_p); //signal to empty priority buffer
}



void consume_poison(SharedData *data, int id,int cons_item) {

    printf("[Consumer #%d] Consumed POISON PILL at index %d\n", id, data->out);
    data->out = (data->out + 1) % data->buffer_size; // we STILL need to increment after consuming
    pthread_mutex_unlock(&data->mutex);
    sem_post(data->empty);
}







int main(int argc, char *argv[]) {
    if (argc != 4) {// argc can only be = 4 as there are 3 inputs
        printf("Usage: (producer_count) (consumer_count) (buffer_size)\n");
        exit(1);
    }
    
    if (atoi(argv[1]) <= 0 || atoi(argv[2])  <= 0 || atoi(argv[3]) <= 1) {
    //checking for invalid arguments, either negative inputs or NaN inputs

    printf("All input values must be positive integers, buffer size must be > 1.\n");
    exit(1);
    }
    
    srand((unsigned int)time(NULL));//random number seed for producing

    SharedData *data = malloc(sizeof(SharedData)); // allocate necessary memory for shared data structure that will be used by all threads
    
    
    //initialize all attributes to 0
    data->total_latency = 0;
    data->total_latency_p = 0;
    data->in = 0;
    data->out = 0;
    data->in_priority = 0;
    data->out_priority = 0;
    int producer_count = atoi(argv[1]);// # producers
    int consumer_count = atoi(argv[2]);// # consumers
    data->buffer_size = atoi(argv[3]);// buffer size

    data->total_items_to_produce = NUM_PRODUCER_ITEMS * producer_count; //total items that will be produced throughout the execution

    //allocate memory for buffer and enqueue time
    data->enqueue_time = malloc(sizeof(double) * data->buffer_size);//to store enqueue timestamp
    data->buffer = malloc(sizeof(int) * data->buffer_size);//allocate buffer space
    data->enqueue_time_p = malloc(sizeof(double) * data->buffer_size);//to store URGENT enqueue timestamp
    data->priority_buffer = malloc(sizeof(int) * data->buffer_size);


    
    //mutex and semaphore initialization
    
    //using pthread.h function to initialize mutexes for both regular and priority buffer, if initialization fails print error message and exit
    if(pthread_mutex_init(&data->mutex, NULL)!=0){
        printf("Failed to create normal Mutex :(\n");
        exit(1);
    }

    if(pthread_mutex_init(&data->mutex_p, NULL)!=0){
        printf("Failed to create el priority mutex!!1!\n");
        exit(1);
    }

    
    //making sure semaphores are all cleaned up
    sem_unlink("/empty");
    sem_unlink("/full");
    sem_unlink("/empty_p");
    sem_unlink("/full_p");
    
    //rw permissions granted to user only
    data->empty   = sem_open("/empty",   O_CREAT, 0600, data->buffer_size);
    data->full    = sem_open("/full",    O_CREAT, 0600, 0);
    data->empty_p = sem_open("/empty_p", O_CREAT, 0600, data->buffer_size);
    data->full_p  = sem_open("/full_p",  O_CREAT, 0600, 0);

    if (data->empty == SEM_FAILED || data->full == SEM_FAILED ||
        data->empty_p == SEM_FAILED || data->full_p == SEM_FAILED) {
        printf("Failed to create el semaphorinho\n"); //semaphore creation error. Exiting...
        exit(1);
    }
    

    //thread arrays to hold producer and consumer threads (makes managing threads more convenient)
    pthread_t producers[producer_count];
    pthread_t consumers[consumer_count];

    //threadinfo structs arrays
    ThreadData producer_shared[producer_count];
    ThreadData consumer_shared[consumer_count];

    double start_time = now(); //recording start time

    // loop to create producer threads and assign their ids while passing it to them for printing purposes
    for (int i = 0; i < producer_count; i++) {
        producer_shared[i].data=data;
        producer_shared[i].id=i+1;

        if(pthread_create(&producers[i], NULL, producer, &producer_shared[i])!=0){
            printf("Failed to create producer thread\n");
            exit(1);
        }
    }

    // loop to create consumer threads and assign their ids while passing it to them for printing purposes
    for (int i = 0; i < consumer_count; i++) {
        consumer_shared[i].data=data;
        consumer_shared[i].id=i+1;

        if(pthread_create(&consumers[i], NULL, consumer, &consumer_shared[i])!=0){
            printf("Failed to create consumer thread\n");
            exit(1);
        }
    }

    //join (collecting) all producer threads
    for (int i = 0; i < producer_count; i++) {
        pthread_join(producers[i], NULL);
    }
    // poison pill is inserted into the buffer for consumers to consume and exit
    //we do not insert poison pill into urgent buffer, consumer function will eventually reach normal buffer in all cases. thanks to sem_trywait on the priority buffer, consumer threads will not be stuck waiting on the priority buffer and will check the normal buffer in a timely manner, ensuring that they consume the poison pill and exit gracefully once all producers are done producing
    
    for (int i = 0; i < consumer_count; i++) {
        sem_wait(data->empty);//mutual exclusion is still important as we are inserting item
        pthread_mutex_lock(&data->mutex);
        data->buffer[data->in] = POISON_PILL; //place the poison pill in the next available index
        data->in = (data->in + 1) % data->buffer_size;
        pthread_mutex_unlock(&data->mutex);
        sem_post(data->full);
    }

    //join (collect) all consumer threads, once done calculate all latencies and print them
    for (int i = 0; i < consumer_count; i++) {
        pthread_join(consumers[i], NULL);
    }

    double end_time = now(); // recording overall end time

    
    printf("Total runtime: %.6f microseconds\n", (end_time - start_time)*1e6);//total running time from start to finish
    printf("Average item latency: %.6f microseconds\n", ((data->total_latency + data->total_latency_p) / data->total_items_to_produce) * 1e6);//average time for a single item, be it urgent or normal, to be produced & consumed

//cleanup
    sem_close(data->empty);   sem_unlink("/empty");
    sem_close(data->full);    sem_unlink("/full");
    sem_close(data->empty_p); sem_unlink("/empty_p");
    sem_close(data->full_p);  sem_unlink("/full_p");
    pthread_mutex_destroy(&data->mutex);
    pthread_mutex_destroy(&data->mutex_p);
    free(data->buffer);
    free(data->enqueue_time);
    free(data->priority_buffer);
    free(data->enqueue_time_p);
    free(data);


return 0;


}


