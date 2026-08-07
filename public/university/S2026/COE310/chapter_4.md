**chapter 4** 

pthread_create(&tid, &attr, function, arg)
pthread_join(tid, NULL)
pthread_exit(0)
pthread_cancel(tid)

Process
 ├── Thread 1
 ├── Thread 2
 └── Thread 3
*** A thread is an execution unit inside a process. It is created by
the process, shares the process’s memory and resources, and cannot
exist independently.***

-kernel are multithreaded 


 “ A thread shares all of that with its siblings; it only needs its
 own stack, registers, and PC. That's why thread creation is
 "lightweight."

This is the key part.

A thread does not need its own:

    heap
    address space
    file descriptors
    code
    global variables

It only needs:
🟦 Its own stack


🟩 Its own registers


🟨 Its own program counter (PC)

The PC tells the CPU which instruction the thread is currently executing.



*The 4 Benefits* (RRES — *memorize this*)
# Responsiveness — one thread blocks (e.g., waiting on I/O), others keep running. Crucial for UIs.

# Resource Sharing — threads share the process's memory by default. No need for explicit IPC.

# Economy — cheaper to create and context-switch than full processes.

# Scalability — on multicore hardware, threads can run truly in parallel.


~~ cores run threads ~~~ 

## Concurrency  = multiple tasks making progress — even on a single core, by interleaving. The scheduler is doing the work.

## Parallelism = multiple tasks running simultaneously — requires multiple cores.
|
 -------->> # *Data parallelism*
  **distributes subsets of the same data across multiple cores, same
    operation on each**

 -------->> # *Task parallelism* 
   **distributing threads across cores,
     each thread performing unique operation**


# Amdahl's Law — guaranteed exam material


$\text{speedup} \le \frac{1}{S + \frac{1 - S}{N}}$

Where **S = serial fraction**,
      **N = number of cores**. 
      The key insight: the serial portion is the
bottleneck. As*N → ∞*, *speedup → 1/S*. 
So if 50% of your program is serial?
you can never exceed 2× speedup no matter how many cores you
add. This is why parallelizing 100% of code is the holy grail

---------------------------------------------------------
   # User thread:  
    A thread the kernel doesn’t know about; managed by a user-space
    library.

   # Kernel thread:  
    A thread the kernel knows and schedules directly on CPUs.

    Thread libraries (Pthreads, Windows, Java):

    User-facing APIs
    that create threads, which are then implemented either as user
    threads, kernel threads, or a mix, depending on the OS and model.
----------------------
multithreading models:
======================


1. Many-to-one:

###  Many user-level threads mapped to single kernel thread

### kernel only sees one thread

### if a use thread ( from the many created) makes a blocking system call, the entire process blocks

###  One thread blocking causes all to block

###  Multiple threads may not run in parallel on multicore system because only one may be in kernel at a time

 Few systems currently use this model
###  Examples:
• *Solaris Green Threads
• GNU Portable Threads*

2. One-to-one:
###  Each user-level thread maps to kernel thread
###  Creating a user-level thread creates a kernel thread
###  More concurrency than many-to-one
###  Number of threads per process sometimes restricted due to overhead
###  Examples
*• Windows
*• Linux



3. Many-to-many:


### Many‑to‑Many lets many user threads run on many kernel threads.

### It provides parallelism, concurrency, and efficiency, but is complex to implement. 

### Windows fibers use this model, but most OSes prefer One‑to‑One today.

4. Two-level model:
### Two‑Level is a hybrid of Many‑to‑Many and One‑to‑One.


--------------------------------------------------
# Thread Libraries

## Three major ones: Pthreads (POSIX, Unix/Linux/macOS), Windows Threads, Java Threads.

### Pthreads:
- kernel or user threads depending on OS
- POSIX standard API for thread creation, synchronization, etc.
- linux/unix use kernel threads
---------------------------------------------------
# Implicit Threading:Creation and management of threads done by compilers and run-time
libraries rather than programmers 
|
-------->> *Thread pools*
 pre-create N threads at startup, they sit waiting for tasks. Faster than creating on-demand; bounds the total thread count.


-------->> *OpenMP* 
**What it is**:
### A set of compiler directives for C, C++, and Fortran. You annotate your code with #pragma statements and the compiler automatically generates the threading code for you.

*Parallel region **— this block runs simultaneously on all available cores:
<pre
c#pragma omp parallel
{
    printf("I am running in parallel");
}
If you have 8 cores, this prints 8 times, once per thread.
Parallel for loop — this is the most useful one. It splits loop iterations across cores automatically:
c#pragma omp parallel for
for (int i = 0; i < N; i++) {
    c[i] = a[i] + b[i];
}
>
### Instead of one thread doing all N iterations sequentially, each core handles a chunk. This is pure data parallelism — same operation,
different data. The beauty of OpenMP is that the original sequential
code barely changes. You're just dropping hints to the compiler about
what's safe to parallelize.

-------->> *Grand Central Dispatch (GCD)*
###  Apple technology for macOS and iOS operating systems
###  Extensions to C, C++ and Objective-C languages, API, and run-time library
###  Allows identification of parallel sections
###  Manages most of the details of threading
###  Block is in 
“^{ }” :
<pre
ˆ{ printf("I am a block"); }
>
-------->> *Fork-Join*
### The idea: The main thread forks into multiple parallel subtasks, does work in parallel, then all threads join back to the main thread before continuing.
## This is naturally recursive. The pattern looks like:
```c
Task(problem):
    if problem is small enough:
        solve it directly
    else:
        subtask1 = fork(half the problem)
        subtask2 = fork(other half)
        result = join(subtask1) + join(subtask2)
```
The classic example is merge sort — split the array in half, sort each half in parallel, merge the results. The runtime figures out how many threads to actually use based on available cores.
Key distinction from explicit threading: You're not manually calling pthread_create. You're just saying "this can be done in parallel" and the framework handles it.
Java's ForkJoinPool is the main real-world implementation.



# "Why is implicit threading preferred as thread count increases?"

<pre
The answer has two parts: first, managing thread correctness becomes exponentially harder as you add more threads (synchronization bugs, race conditions, deadlocks). Second, implicit systems can make smarter decisions than programmers — the runtime knows exactly how many cores are available and can optimize thread count dynamically, whereas a programmer who hardcodes 8 threads might be wrong on a 4-core or 32-core machine. >


===================================
# Threading Issues
==================================

1. fork() and exec() Semantics
------------
You already know fork() creates a copy of a process. But now imagine a process has 4 threads running and one of them calls fork(). What happens?
Two possible behaviors:

Duplicate only the calling thread — the new process has 1 thread (the one that called fork)
Duplicate all threads — the new process has all 4 threads

Some UNIX systems actually provide both versions of fork for this reason.
Which one should you use? It depends on what comes next:

If fork() is immediately followed by exec() — use the single-thread version. There's no point copying all threads if you're about to wipe the process image entirely anyway. exec() replaces everything — all threads, all memory, all code — with a new program.
If fork() is not followed by exec() — you probably want all threads duplicated so the child process can continue doing the same work.

The key thing to remember: exec() always replaces the entire process regardless. That part is straightforward. The ambiguity is only with fork().
----------------
2. Signal Handling
**What is a *signal*?**
### In UNIX, a signal is a software notification sent to a process when something happens. Examples:
<pre
You press Ctrl+C → OS sends SIGINT to the process
A program divides by zero → OS sends SIGFPE
A child process terminates → parent gets SIGCHLD

The lifecycle of a signal has 3 steps:

Signal is generated by some event
Signal is delivered to the process
Signal is handled — either by the kernel's default handler (e.g., terminate the process) or a user-defined handler you wrote yourself

For a single-threaded process this is simple — there's only one thread, signal goes there, done.
The problem with multithreading: Now you have 4 threads. Where does the signal go?
The slide gives 4 options and all 4 are valid depending on the situation:

Deliver to the thread it applies to — makes sense for synchronous signals like divide-by-zero. Thread 2 caused it, Thread 2 gets it.
Deliver to every thread — makes sense for something like Ctrl+C (SIGINT). The whole process should probably die, so tell everyone.
Deliver to certain threads — some threads may have that signal masked/blocked, so only eligible threads receive it.
Designate one thread to handle all signals — one dedicated signal-handling thread. Clean and predictable.
>
# In practice, UNIX uses a combination — synchronous signals (caused by the thread itself) go to that thread, asynchronous signals (external events) can be directed to a specific thread or any unblocked thread.

----------------
# 3. Thread Cancellation

This is about stopping a thread before it finishes naturally. The thread you want to stop is called the target thread.

Why is this complicated? Because you can't just yank a thread out of existence safely. It might be halfway through writing to a file, holding a lock, or in the middle of allocating memory. Killing it instantly could corrupt your program's state.

Two approaches:

**Asynchronous cancellation** — kill the target thread immediately, right now, no questions asked. Fast, but dangerous. If the thread was holding a mutex when it died, that lock is now held forever and every other thread waiting on it is stuck.

**Deferred cancellation (the default in Pthreads)** — the cancellation request is registered but not acted on immediately. The target thread keeps running and periodically checks "have I been asked to cancel?" at safe points called cancellation points. In Pthreads, `pthread_testcancel()` is one such point. When the thread reaches that check and sees a pending cancellation, it runs a cleanup handler (to release locks, free memory, close files) and then exits gracefully.

The state table from the slide:

Mode |       State |  Type  
Off          Disabled —  
Deferred     Enabled Deferred  
Asynchronous Enabled Asynchronous  
<pre
When cancellation is disabled, the request just sits pending until the thread re-enables it. Nothing happens in the meantime.


The mental model: Deferred cancellation is like texting someone "hey, stop what you're doing when you get a chance." Asynchronous cancellation is like pulling the power cord out of their computer mid-sentence.

>

--------------
5. Thread-Local Storage (TLS)

### You have three types of data in a threaded program — understand the difference clearly:

# Local variables — live on the thread's stack. Private to the thread, but only exist within a single function call. When the function returns, they're gone.

# Global/static variables — shared across all threads. Every thread sees the same copy. This is often what you want, but sometimes it's a problem.

# TLS — the middle ground. Each thread gets its own private copy of the variable, but unlike local variables, TLS persists across function calls for the lifetime of the thread.

Regular static variable — one copy exists for the entire program, shared by all threads. Thread 1 writes to it, Thread 2 sees that change. It persists for the whole program lifetime.

TLS — behaves like a static variable in terms of lifetime (persists across function calls, lives for the thread's entire lifetime), but each thread gets its own independent copy. Thread 1 writes to it, Thread 2 sees nothing — it has its own separate copy.
So the "similar to static" part refers to lifetime and scope — not sharing. The distinction from static is precisely that it is not shared.

**Think of it this way:
TypeScopePersists across function calls?Shared between threads?Local variableWithin one functionNoNoStatic/GlobalWhole programYesYesTLSWhole threadYesNo
TLS fills the gap in that table — persistent like static, private like local.

*Simple analogy: imagine 4 workers (threads) each have a personal notebook (TLS). They can write in it across multiple tasks throughout their shift and it stays there. But no other worker can see what's in your notebook. A static variable would be more like a shared whiteboard — everyone reads and writes to the same one.
-----------------
6. LighhtWeigth Processes (LWPs) and Scheduler Activations


# The problem: In M:M models, the kernel and the user-thread library are two separate layers that can't see each other. The kernel doesn't know how many user threads need to run. The user library doesn't know when a kernel thread blocks.

### M:M and Two-Level threading models require
communication to ensure the right number of
kernel threads are allocated to user threads.

###  LWPs act as a bridge between user threads and kernel threads.

###  Each LWP is attached to a kernel thread and acts as a virtual processor for user threads.
###  The kernel notifies the user thread library (via
upcalls) when it needs to adjust the number of
kernel threads
