# Threads

Several workers inside one process

## Start

### The idea in one minute

In a restaurant kitchen one cook cuts and another fries, using the same fridge. They are threads: workers inside one process, sharing its things.

### Words you need first

| Word | Meaning |
|---|---|
| **Thread** | one line of work in a process |
| **User thread** | managed by a library |
| **Kernel thread** | managed by the kernel |
| **Core** | one processing unit |
| **Pool** | a group of waiting threads |

### The whole picture

```mermaid
flowchart TD
subgraph Process
C[Shared: code, data, files]
T1[Thread 1: own stack, registers]
T2[Thread 2: own stack, registers]
end
C --- T1
C --- T2
```

### What a thread is

A thread has its own stack, registers and program counter. It shares code, data and files.

**Advantages**

- Quick to create and switch
- Program stays responsive
- Easy sharing

**Disadvantages and limits**

- One bad thread can crash all
- Shared data needs locks

**Where it is used**

- Browsers, games, web servers

### Multicore programming: the basics

Real parallel work on several cores.

**Main points**

- **Data parallelism:** same work, other data
- **Task parallelism:** other work

**Disadvantages and limits**

- Hard to divide, balance and test

### Multithreading models: the basics

How user threads meet kernel threads.

**Main points**

- **Many-to-one:** cheap, but one block stops all
- **One-to-one:** real parallelism, more cost
- **Many-to-many:** flexible, complicated

**Where it is used**

- Linux and Windows use one-to-one

### Thread libraries: the basics

Ready functions to make and join threads: Pthreads, Windows threads, Java threads.

**Advantages**

- Programs are portable where the library exists

### Implicit threading: the basics

The compiler or library makes the threads for you: thread pools, OpenMP, Grand Central Dispatch.

**Advantages**

- Fewer mistakes

**Disadvantages and limits**

- Less control

### Threading issues: the basics

Does fork copy all threads or one? Which thread gets a signal? How do we stop a thread safely?

**Main points**

- **Asynchronous cancellation:** at once
- **Deferred:** at a safe point
- **Thread-local storage:** private data

**Where it is used**

- **Stop button in a browser:** the loading threads must be cancelled

## Lesson

### First walk-through

A **thread** is a path of work inside a process. One process can have many. In a word processor, one thread takes your typing, one checks spelling, and one saves.

**Shared by all threads of a process:** code, global data, heap and open files. **Private to each thread:** stack, registers and program counter.

**Why use threads?** They are quick to create, quick to switch, share data easily, and can use several processor cores.

**Process or thread?** Processes are separate houses. Threads are people in one house: they share the kitchen, but one careless person can affect everyone.

- **User-level threads:** managed by a library. Fast, but if one makes a blocking call, the whole process may stop.
- **Kernel-level threads:** managed by the OS. Slower to switch, but others continue when one waits, and they can run on different cores.

**Models:** **many-to-one** (many user threads on one kernel thread), **one-to-one** (used by Linux and Windows) and **many-to-many**.

**Thread pool:** make some threads in advance and reuse them, so that a busy server does not create thousands.

**Worked example.** A web server gets 3 requests. With one thread, the third waits for the first two. With 3 threads, all three progress together, and while one waits for the disk the others use the CPU.

**Exam tip.** Threads share the heap and global data but not the stack. This is a frequent question.

**Quick check.** Which model lets threads of one process run on different cores and is used by Linux?

<details>
<summary>Show the answer</summary>

One-to-one.

</details>

### Process and thread compared

![One process with three threads: code, data and files are shared; each thread has its own registers and stack](/assets/diagrams/process-and-threads.svg)

| | Process | Thread |
|---|---|---|
| Memory | Own | Shared with its group |
| Creation | Slow | Quick |
| Switch | Slow | Quick |
| Talk | IPC | Shared variables |
| If one crashes | Others go on | Whole process may end |

### Multicore programming

**Concurrency** means several jobs make progress. **Parallelism** means they run at the same instant, which needs several cores.

- **Data parallelism:** same work on different parts of the data.
- **Task parallelism:** different work at the same time.

**Worked example.** Adding 1000 numbers on 2 cores: each adds 500, then one final addition.

### User threads, kernel threads and Pthreads

**Weak point of user-level threads:** the kernel sees one process, so one blocking call stops all, and they cannot use several cores.

**Pthreads** is a **specification** (POSIX standard) of thread behaviour, not one fixed implementation. UNIX and Linux systems provide it; Windows has its own thread API.

```c
pthread_t t;
pthread_create(&t, NULL, work, NULL);   // start work() in a new thread
pthread_join(t, NULL);                  // wait for it
```

### Multithreading models

![Threading models: many user threads on one kernel thread, one each, or many on some](/assets/diagrams/threading-models.svg)

| Model | User : kernel | Weak point |
|---|---|---|
| Many-to-one | Many : 1 | One blocking call stops all; no parallelism |
| One-to-one | 1 : 1 | Making many costs more |
| Many-to-many | Many : some | Hard to build |

### Thread libraries

**Pthreads** (UNIX and Linux standard), **Windows threads** and **Java threads**.

```java
class Work extends Thread {
    public void run() { System.out.println("working"); }
}
new Work().start();   // start() makes a thread; calling run() does not
```

### Implicit threading

Writing threads by hand is hard, so tools do it.

- **Thread pool:** ready threads wait for jobs.
- **OpenMP:** one line, #pragma omp parallel for, splits a C loop.
- **Fork-join:** split a job, wait for the parts, combine.

### Threading issues

- **fork in a threaded program:** copy all threads or only the caller? Systems differ.
- **Cancellation:** stop at once (**asynchronous**) or at a safe point (**deferred**).
- **Signals:** which thread receives it?
- **Thread-local storage:** private data for each thread.

### Life of a thread

```mermaid
flowchart LR
  N[New] -->|start| R[Ready]
  R -->|gets the CPU| U[Running]
  U -->|time is over| R
  U -->|waits for disk or lock| W[Waiting]
  W -->|event comes| R
  U -->|work is done| T[Ended]
```

The states are the same as for a process. A switch between two threads of **one** process is quicker, because the memory map stays the same. Only the registers, the program counter and the stack pointer change.

### Race condition, step by step

Threads share data, and that can go wrong. Two threads each add 1 to **count**, which is 5. The answer should be 7.

One line, count++, is really three steps: **read, add, write**.

| Step | Thread A | Thread B | count |
|---|---|---|---|
| 1 | reads 5 | | 5 |
| 2 | | reads 5 | 5 |
| 3 | makes 6 | makes 6 | 5 |
| 4 | writes 6 | | 6 |
| 5 | | writes 6 | **6** |

One addition is lost. The result depends on who runs when, so this is called a **race condition**.

**The cure:** a **lock** (mutex) round the shared line, so that only one thread is inside at a time.

```c
pthread_mutex_lock(&m);
count++;                  // critical section
pthread_mutex_unlock(&m);
```

**Advantages of threads:** quick answer to the user, easy sharing, less memory, use of many cores.

**Disadvantages of threads:** races and deadlocks, hard to test, and one bad thread can end the whole process.

## Examples

### Amdahl’s law

Speed-up = 1 ÷ (serial part + parallel part ÷ cores).

**1.** 50% of a program can run in parallel. What is the largest speed-up with 8 cores?

<details><summary>Show the working</summary>

- Serial part = 0.5
- Speed-up = 1 ÷ (0.5 + 0.5 ÷ 8)
- **1.78 times**

</details>

**2.** 75% of a program can run in parallel. What is the largest speed-up with 4 cores?

<details><summary>Show the working</summary>

- Serial part = 0.25
- Speed-up = 1 ÷ (0.25 + 0.75 ÷ 4)
- **2.29 times**

</details>

**3.** 95% of a program can run in parallel. What is the largest speed-up with 16 cores?

<details><summary>Show the working</summary>

- Serial part = 0.05
- Speed-up = 1 ÷ (0.05 + 0.95 ÷ 16)
- **9.14 times**

</details>

**4.** 70% of a program can run in parallel. What is the largest speed-up with 8 cores?

<details><summary>Show the working</summary>

- Serial part = 0.3
- Speed-up = 1 ÷ (0.3 + 0.7 ÷ 8)
- **2.58 times**

</details>

**5.** 95% of a program can run in parallel. What is the largest speed-up with any number of cores?

<details><summary>Show the working</summary>

- Serial part = 0.05
- With endless cores the parallel part takes no time: 1 ÷ 0.05
- **20 times**

</details>

**6.** 50% of a program can run in parallel. What is the largest speed-up with 16 cores?

<details><summary>Show the working</summary>

- Serial part = 0.5
- Speed-up = 1 ÷ (0.5 + 0.5 ÷ 16)
- **1.88 times**

</details>

**7.** 60% of a program can run in parallel. What is the largest speed-up with 16 cores?

<details><summary>Show the working</summary>

- Serial part = 0.4
- Speed-up = 1 ÷ (0.4 + 0.6 ÷ 16)
- **2.29 times**

</details>

**8.** 80% of a program can run in parallel. What is the largest speed-up with 4 cores?

<details><summary>Show the working</summary>

- Serial part = 0.2
- Speed-up = 1 ÷ (0.2 + 0.8 ÷ 4)
- **2.5 times**

</details>

**9.** 95% of a program can run in parallel. What is the largest speed-up with 2 cores?

<details><summary>Show the working</summary>

- Serial part = 0.05
- Speed-up = 1 ÷ (0.05 + 0.95 ÷ 2)
- **1.9 times**

</details>

**10.** 90% of a program can run in parallel. What is the largest speed-up with 8 cores?

<details><summary>Show the working</summary>

- Serial part = 0.1
- Speed-up = 1 ÷ (0.1 + 0.9 ÷ 8)
- **4.71 times**

</details>

**11.** 90% of a program can run in parallel. What is the largest speed-up with 4 cores?

<details><summary>Show the working</summary>

- Serial part = 0.1
- Speed-up = 1 ÷ (0.1 + 0.9 ÷ 4)
- **3.08 times**

</details>

**12.** 75% of a program can run in parallel. What is the largest speed-up with 16 cores?

<details><summary>Show the working</summary>

- Serial part = 0.25
- Speed-up = 1 ÷ (0.25 + 0.75 ÷ 16)
- **3.37 times**

</details>

**13.** 90% of a program can run in parallel. What is the largest speed-up with any number of cores?

<details><summary>Show the working</summary>

- Serial part = 0.1
- With endless cores the parallel part takes no time: 1 ÷ 0.1
- **10 times**

</details>

**14.** 50% of a program can run in parallel. What is the largest speed-up with any number of cores?

<details><summary>Show the working</summary>

- Serial part = 0.5
- With endless cores the parallel part takes no time: 1 ÷ 0.5
- **2 times**

</details>

**15.** 60% of a program can run in parallel. What is the largest speed-up with 8 cores?

<details><summary>Show the working</summary>

- Serial part = 0.4
- Speed-up = 1 ÷ (0.4 + 0.6 ÷ 8)
- **2.11 times**

</details>

**16.** 50% of a program can run in parallel. What is the largest speed-up with 2 cores?

<details><summary>Show the working</summary>

- Serial part = 0.5
- Speed-up = 1 ÷ (0.5 + 0.5 ÷ 2)
- **1.33 times**

</details>

**17.** 90% of a program can run in parallel. What is the largest speed-up with 16 cores?

<details><summary>Show the working</summary>

- Serial part = 0.1
- Speed-up = 1 ÷ (0.1 + 0.9 ÷ 16)
- **6.4 times**

</details>

**18.** 80% of a program can run in parallel. What is the largest speed-up with 16 cores?

<details><summary>Show the working</summary>

- Serial part = 0.2
- Speed-up = 1 ÷ (0.2 + 0.8 ÷ 16)
- **4 times**

</details>

**19.** 70% of a program can run in parallel. What is the largest speed-up with 4 cores?

<details><summary>Show the working</summary>

- Serial part = 0.3
- Speed-up = 1 ÷ (0.3 + 0.7 ÷ 4)
- **2.11 times**

</details>

**20.** 70% of a program can run in parallel. What is the largest speed-up with 2 cores?

<details><summary>Show the working</summary>

- Serial part = 0.3
- Speed-up = 1 ÷ (0.3 + 0.7 ÷ 2)
- **1.54 times**

</details>

## Remember

### Threads

**Start here.** Threads are several cooks in one kitchen. They share the kitchen (code, data, heap, files), but each has a **stack, registers and program counter** of its own.

| | Process | Thread |
|---|---|---|
| Creating, switching | Slow | Fast |
| Memory | Separate | Shared |
| A crash | Stays inside | Can end all threads |

| Model | User : kernel threads | Problem |
|---|---|---|
| Many-to-one | n : 1 | One blocking call stops all; no use of several cores |
| One-to-one | 1 : 1 (Linux, Windows) | Many kernel threads cost memory |
| Many-to-many | n : m | Complex |

Java's virtual threads (since version 21) use many-to-many.

- **Concurrency:** progress on several tasks. **Parallelism:** at the same instant, which needs several cores. *Data* parallelism does the same work on parts of the data; *task* parallelism does different work.
- **Libraries:** Pthreads, Windows threads, Java threads.
- **Implicit threading:** thread pools, fork-join, OpenMP, Grand Central Dispatch. You describe tasks, and the library makes the threads.
- **Issues:** does fork copy all threads? Which thread gets a signal? Cancel at once (*asynchronous*) or at a safe point (*deferred*)?

## Recall

**Which parts does a thread not share?**

**Stack, registers, program counter**.
