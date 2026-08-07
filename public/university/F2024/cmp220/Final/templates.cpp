#include <iostream>
using namespace std;


class stackEmpty : public Exception{
private:
    string msg_;



public:
 stackEmpty(const string& msg = "stack is empty ") : msg_(msg) {}
~StackEmpty(){}

string getMessage() const {
    return(msg_);
}
const char* what() const noexcept {
    return msg_.c_str();
}





}

class Stack
{
public:
    Stack(int cap = 10);

    Stack(const Stack &in);
    ~Stack();

    Stack &operator=(const Stack &in);

    Stack(Stack &&in);

    Stack &operator=(Stack &&in);
    void push(int x)

    {

        if (full())

        {

            cout << "Full stack\n";

            exit(1);
        }

        data[head] = x;

        head++;
    }

    int pop() 1

    {

        if (empty())

        {

            cout << "Empty Stack\n";

            exit(1);
        }

        head--;

        return data[head];
    }

    bool empty() { return head == 0; }

    bool full() { return head == capacity; }

private:
    int capacity;

    int *data;

    int head;
};
Stack::Stack(int cap)
{

    capacity = cap;

    data = new int[capacity];

    head = 0;
}
Stack::Stack(const Stack &in)
{

    capacity = in.capacity;

    head = in.head;

    data = new int[capacity];
    for (int i = 0; i < head; i++)

    {

        data[i] = in.data[i];
    }
}
Stack::Stack(Stack &&in)
{

    capacity = in.capacity;

    head = in.head;

    data = in.data;

    in.data = nullptr;
}
Stack::~Stack()
{
    delete[] data;
}
Stack &Stack::operator=(const Stack &in)
{

    if (this == &in)

    {

        return *this;
    }

    if (capacity != in.capacity)

    {

        delete[] data;

        capacity = in.capacity;

        data = new int[capacity];
    }

    head = in.head;
    for (int i = 0; i < head; i++)

    {

        data[i] = in.data[i];
        2
    }

    return *this;
}
Stack &Stack::operator=(Stack &&in)
{

    if (this == &in)

    {

        return *this;
    }

    capacity = in.capacity;

    head = in.head;
    delete[] data;

    data = in.data;

    in.data = nullptr;

    return *this;
}
Stack createStack(int size, int numOfItems)
{

    Stack res(size);
    for (int i = 0; i < numOfItems; i++)

    {

        res.push(i + 1);
    }

    return res;
}
void printStack(Stack stk)
{
    while (!stk.empty())

    {

        cout << stk.pop() << " ";
    }

    cout << endl;
}
//Test the stack using the following main, you should get a StackEmpty message at the end and
 //  
int main()                                          your program will exit.int
{

    Stack stk1 = createStack(7, 7);
    for (int i = 0; i < 100; i++)

    {

        cout << stk1.pop() << " ";
    }

    cout << endl;

    return 0;
}
Test the stack using the following main, you should get a StackFull message end and your
                                             program will exit.int
                                             main()
{

    Stack stk1 = createStack(7, 8);

    printStack(stk1);

    return 0;
