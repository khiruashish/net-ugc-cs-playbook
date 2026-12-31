# Process management

A running program and its life: scheduling, communication, synchronisation, critical section, semaphores

## Start

### The idea in one minute

A recipe on paper is a program. Cooking it now is a process. Two cooks can use the same recipe at the same time: one program, two processes.

### Words you need first

| Word | Meaning |
|---|---|
| **Process** | a running program |
| **PCB** | the record card of a process |
| **Context switch** | changing to another process |
| **Race condition** | result depends on who is faster |
| **Critical section** | code that uses shared data |

### The whole picture

```mermaid
stateDiagram-v2
[*] --> New
New --> Ready
Ready --> Running: chosen
Running --> Ready: time is over
Running --> Waiting: needs input
Waiting --> Ready: input arrived
Running --> Terminated
```

### Process scheduling and operations

Many processes wait in queues and the scheduler chooses. A process can create children (fork), change its program (exec), wait and end.

**Main points**

- **Long-term scheduler:** lets jobs in
- **Short-term:** gives the CPU
- **Medium-term:** swaps out

**Disadvantages and limits**

- Context switches do no useful work

### Interprocess communication: the basics

Processes are separated, so they need a way to talk.

**Main points**

- **Shared memory:** a common board; fast, needs care
- **Message passing:** letters; safe, slower
- **Pipe:** output of one goes into another

```mermaid
flowchart LR
A[Process A] -->|write| S[Shared memory]
S -->|read| B[Process B]
A -->|send| K[Kernel queue]
K -->|receive| B
```

**Where it is used**

- Copy and paste, print service, browser tabs

### Communication in client-server systems

Socket: an address with a port. Remote procedure call: call a function on another machine as if it were here. Pipes also work.

**Where it is used**

- Every website and app

### Process synchronisation

Making processes wait for each other at the right moments.

**Example:** Two people read a balance of 100, each adds 10 and writes 110. The right answer is 120.

**Disadvantages and limits**

- Too much waiting makes programs slow

**Where it is used**

- Bank accounts, seat booking

### Critical-section problem

Only one may be in the critical section. Three demands: mutual exclusion, progress, bounded waiting.

**Picture it:** One bathroom with a lock: one person inside, a free room is given at once, and nobody waits for ever.

**Disadvantages and limits**

- A long critical section makes everyone wait

**Where it is used**

- Shared counters and lists

### Peterson's solution

For two processes: "I want to enter, but you may go first." It uses flag[2] and turn.

**Advantages**

- Needs no special hardware

**Disadvantages and limits**

- Only two processes
- Busy waiting
- Modern processors may change the order of memory steps

### Semaphores: the basics

A number with two operations: wait (take one, or wait) and signal (give one back).

**Picture it:** Parking with 5 places: the display counts down to 0, and then cars wait.

**Main points**

- **Binary:** 0 or 1
- **Counting:** any number

**Advantages**

- Solves many problems
- No busy waiting with a queue

**Disadvantages and limits**

- One wrong order gives a deadlock

### Classic problems and monitors

Producer-consumer, readers-writers and dining philosophers are models of real situations. A monitor is a safer tool: only one process at a time can be active inside.

**Advantages**

- **Monitor:** harder to make mistakes

**Disadvantages and limits**

- **Monitor:** the language must support it

## Lesson

### First walk-through

A **program** is a recipe on paper. A **process** is the cooking itself: the program running now, with its data.

**States:** new → **ready** (waiting for the CPU) → **running** → **waiting** (for input or disk) → ready again → terminated.

The **PCB** (process control block) is its record: ID, state, program counter, registers, memory details. A **context switch** saves one PCB and loads another. No useful work is done during it.

**Communication:** **shared memory** (fast, both read one area) or **message passing** (send and receive, simpler across machines).

**Synchronisation.** If two processes change the same data together, the result may be wrong. This is a **race condition**. The code that touches shared data is the **critical section**. A solution needs: **mutual exclusion** (one at a time), **progress** (no needless blocking) and **bounded waiting** (nobody waits forever).

**Semaphore:** a counter with two actions. **wait (P)** reduces it and may block. **signal (V)** increases it and may wake someone. A **binary semaphore** is 0 or 1. A **counting semaphore** guards several copies.

**Worked example.** Semaphore S = 7. After 10 P and 4 V actions: 7 − 10 + 4 = 1.

**Famous problems:** producer-consumer (bounded buffer), readers-writers, dining philosophers, sleeping barber. A **monitor** is a safer, built-in way to protect shared data.

**Peterson's solution** works for two processes, using a flag for each and one turn variable.

**Exam tip.** For a bounded buffer of size n: mutex = 1, empty = n, full = 0.

**Quick check.** A process finishes reading from disk. Which state does it go to?

<details>
<summary>Show the answer</summary>

Ready, not running.

</details>

### Process states, with a picture

```mermaid
stateDiagram-v2
  [*] --> New
  New --> Ready: admitted
  Ready --> Running: chosen by the scheduler
  Running --> Ready: time up
  Running --> Waiting: needs input or disk
  Waiting --> Ready: input arrived
  Running --> [*]: finished
```

A process cannot go straight from waiting to running, or from ready to waiting.

**Schedulers:** **long-term** (which jobs enter memory), **short-term** (which gets the CPU; runs very often), **medium-term** (swaps out and in).

### What a PCB holds, and the four schedulers

**In the PCB:** process ID, state, program counter, CPU registers, scheduling facts, memory facts (page tables), open files, accounting. **Not** in it: the program's code and data themselves.

```mermaid
flowchart TD
  J["New jobs"] -->|"long-term scheduler"| R["Ready queue"]
  R -->|"short-term scheduler"| C["CPU"]
  R -->|"medium-term: swap out"| D["Disk"]
  D -->|"swap in"| R
```

| Scheduler | Does |
|---|---|
| Long-term (job) | Lets jobs into the ready queue; controls how many are in memory |
| Medium-term | Swaps processes out and in |
| Short-term (CPU) | Chooses the next to run |
| I/O | Orders the device requests |

**Monitor:** a module in which only one process can be active at a time. **Critical region:** a language form of the same idea.

### Parts of a process; when a parent ends

| Part | Holds |
|---|---|
| Text | Program code |
| Data | Global variables |
| Heap | Memory asked for while running (malloc, new) |
| Stack | Function calls, local variables |

**Cascading termination:** some systems end all children when the parent ends. In Linux an orphan is given to another process instead.

**clone()** in Linux makes a task and lets you choose what is shared: memory, files, signals. **fork()** shares the least.

**n forks in a row** make 2ⁿ processes. Example: Three forks and then one print: 8 lines.

### Creating processes

```c
int pid = fork();
if (pid == 0) printf("child");
else { wait(NULL); printf("parent"); }   // prints childparent
```

After fork there are two processes, each with its own copy of the variables. If one changes x, the other does not see it. Actual copying is delayed until a write (**copy-on-write**).

### Interprocess communication

```mermaid
flowchart TD
  A["Shared memory"] --> B["Both use one area: fast, needs care"]
  C["Message passing"] --> D["Kernel carries messages: safer, slower"]
```

| | Shared memory | Message passing |
|---|---|---|
| Speed | Fast after setup | Slower; the kernel helps each time |
| Clash handling | You must do it | Done for you |
| Across machines | No | Yes |

**Direct:** send to a named process. **Indirect:** through a mailbox. **Blocking (synchronous):** wait until done. **Non-blocking:** go on.

**Client-server:** **pipes** (parent and child on one machine), **sockets** (IP address + port), **remote procedure calls**.

### Race condition, worked

count = 5. One process adds 1, another subtracts 1. Each does: read, change, write.

```mermaid
flowchart TD
  A["Count = 5"] --> P["P reads 5"]
  A --> Q["Q reads 5"]
  P --> X["P writes 6"]
  Q --> Y["Q writes 6"]
  X --> E["Count = 6, but it should be 7"]
  Y --> E
```

1. P reads 5. Q reads 5.
2. P writes 6.
3. Q writes 4.

The right answer is 5, but we got **4**. In another order we would get 6. So the three steps must run without interruption.

### Peterson's solution, line by line

```text
flag[i] = true          / I want to enter
turn = j                / but you go first
while (flag[j] and turn == j) wait
   ... critical section ...
flag[i] = false
```

It works for two processes. If both want to enter, turn has only one value, so exactly one waits. It gives all three: mutual exclusion, progress and bounded waiting. Modern CPUs may reorder memory steps, so real systems use hardware help such as **test-and-set** or **compare-and-swap**.

### Semaphores and the classic problems

```text
Producer                 Consumer
wait(empty)              wait(full)
wait(mutex)              wait(mutex)
  add an item              take an item
signal(mutex)            signal(mutex)
signal(full)             signal(empty)
```

Swapping the first two waits can cause deadlock: the producer holds mutex and waits for space that the consumer can never make.

- **Readers-writers:** many may read together, but a writer must be alone.
- **Dining philosophers:** five people, five forks, each needs two. If all take the left fork, all starve. Fixes: allow only four at the table, or make one take the right fork first.

**Busy waiting (spinlock)** keeps checking. It is fine for very short waits on multicore systems.

### Counting with semaphores, more cases

Value after = start − (number of P) + (number of V). A negative value −k means k processes are waiting (in the blocking version).

**Worked example.** Start 1, three P and two V: 1 − 3 + 2 = 0.

**Worked example.** Start 10, then 12 P and x V, final 7: 10 − 12 + x = 7, so x = 9.

P and V must be **atomic**. The **dispatcher** hands the CPU to the process that the short-term scheduler has chosen; the time it takes is the **dispatch latency**.

## Examples

### Counting processes made by fork()

After fork(), both the parent and the child go on from the next line.

**1.** `for (i = 0; i < 2; i++) fork(); printf("Hi");` How many times is Hi printed?

<details><summary>Show the working</summary>

- The loop forks 2 times, so there are 2² processes at the end.
- Every process prints once.
- **4 times**

</details>

**2.** How many letters in all does this print? fork(); print A; print B; fork(); print C;

<details><summary>Show the working</summary>

- fork(): now 2 processes
- print A: 2 times
- print B: 2 times
- fork(): now 4 processes
- print C: 4 times
- **8 letters**

</details>

**3.** `for (i = 0; i < 6; i++) fork(); printf("Hi");` How many times is Hi printed?

<details><summary>Show the working</summary>

- The loop forks 6 times, so there are 2⁶ processes at the end.
- Every process prints once.
- **64 times**

</details>

**4.** How many letters in all does this print? fork(); print A; fork(); print B;

<details><summary>Show the working</summary>

- fork(): now 2 processes
- print A: 2 times
- fork(): now 4 processes
- print B: 4 times
- **6 letters**

</details>

**5.** A program calls fork() 5 times, one after another. How many processes are there at the end, and how many are new?

<details><summary>Show the working</summary>

- Each fork doubles the number of processes.
- 2⁵ = **32 processes**, of which **31 are new**

</details>

**6.** How many letters in all does this print? fork(); fork(); print A; print B;

<details><summary>Show the working</summary>

- fork(): now 2 processes
- fork(): now 4 processes
- print A: 4 times
- print B: 4 times
- **8 letters**

</details>

**7.** A program calls fork() 3 times, one after another. How many processes are there at the end, and how many are new?

<details><summary>Show the working</summary>

- Each fork doubles the number of processes.
- 2³ = **8 processes**, of which **7 are new**

</details>

**8.** A program calls fork() 7 times, one after another. How many processes are there at the end, and how many are new?

<details><summary>Show the working</summary>

- Each fork doubles the number of processes.
- 2⁷ = **128 processes**, of which **127 are new**

</details>

**9.** `for (i = 0; i < 3; i++) fork(); printf("Hi");` How many times is Hi printed?

<details><summary>Show the working</summary>

- The loop forks 3 times, so there are 2³ processes at the end.
- Every process prints once.
- **8 times**

</details>

**10.** A program calls fork() 1 time, one after another. How many processes are there at the end, and how many are new?

<details><summary>Show the working</summary>

- Each fork doubles the number of processes.
- 2¹ = **2 processes**, of which **1 are new**

</details>

**11.** How many letters in all does this print? fork(); fork(); print A; fork(); print B;

<details><summary>Show the working</summary>

- fork(): now 2 processes
- fork(): now 4 processes
- print A: 4 times
- fork(): now 8 processes
- print B: 8 times
- **12 letters**

</details>

**12.** A program calls fork() 4 times, one after another. How many processes are there at the end, and how many are new?

<details><summary>Show the working</summary>

- Each fork doubles the number of processes.
- 2⁴ = **16 processes**, of which **15 are new**

</details>

**13.** `for (i = 0; i < 5; i++) fork(); printf("Hi");` How many times is Hi printed?

<details><summary>Show the working</summary>

- The loop forks 5 times, so there are 2⁵ processes at the end.
- Every process prints once.
- **32 times**

</details>

**14.** How many letters in all does this print? print A; fork(); fork(); print B;

<details><summary>Show the working</summary>

- print A: 1 time
- fork(): now 2 processes
- fork(): now 4 processes
- print B: 4 times
- **5 letters**

</details>

**15.** How many letters in all does this print? print A; fork(); print B; fork(); print C;

<details><summary>Show the working</summary>

- print A: 1 time
- fork(): now 2 processes
- print B: 2 times
- fork(): now 4 processes
- print C: 4 times
- **7 letters**

</details>

**16.** `for (i = 0; i < 7; i++) fork(); printf("Hi");` How many times is Hi printed?

<details><summary>Show the working</summary>

- The loop forks 7 times, so there are 2⁷ processes at the end.
- Every process prints once.
- **128 times**

</details>

**17.** How many letters in all does this print? fork(); print A; fork(); fork(); print B;

<details><summary>Show the working</summary>

- fork(): now 2 processes
- print A: 2 times
- fork(): now 4 processes
- fork(): now 8 processes
- print B: 8 times
- **10 letters**

</details>

**18.** A program calls fork() 2 times, one after another. How many processes are there at the end, and how many are new?

<details><summary>Show the working</summary>

- Each fork doubles the number of processes.
- 2² = **4 processes**, of which **3 are new**

</details>

**19.** A program calls fork() 6 times, one after another. How many processes are there at the end, and how many are new?

<details><summary>Show the working</summary>

- Each fork doubles the number of processes.
- 2⁶ = **64 processes**, of which **63 are new**

</details>

**20.** A program calls fork() 8 times, one after another. How many processes are there at the end, and how many are new?

<details><summary>Show the working</summary>

- Each fork doubles the number of processes.
- 2⁸ = **256 processes**, of which **255 are new**

</details>

### Semaphore values

Here the value may go below zero, and its size is then the number of waiting processes.

**1.** A counting semaphore starts at 6. Then 5 wait (P) and 5 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 6 − 5 + 5 = **6**

</details>

**2.** A counting semaphore starts at 8. Then 4 wait (P) and 8 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 8 − 4 + 8 = **12**

</details>

**3.** A counting semaphore starts at 7. Then 9 wait (P) and 8 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 7 − 9 + 8 = **6**

</details>

**4.** A counting semaphore starts at 8. Then 6 wait (P) and 11 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 8 − 6 + 11 = **13**

</details>

**5.** A counting semaphore starts at 6. Then 4 wait (P) and 2 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 6 − 4 + 2 = **4**

</details>

**6.** A counting semaphore starts at 8. Then 8 wait (P) and 5 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 8 − 8 + 5 = **5**

</details>

**7.** A counting semaphore starts at 3. Then 11 wait (P) and 8 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 3 − 11 + 8 = **0**

</details>

**8.** A counting semaphore starts at 9. Then 12 wait (P) and 1 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 9 − 12 + 1 = **−2**
- Negative means 2 processes are waiting.

</details>

**9.** A counting semaphore starts at 4. Then 2 wait (P) and 3 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 4 − 2 + 3 = **5**

</details>

**10.** A counting semaphore starts at 8. Then 12 wait (P) and 3 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 8 − 12 + 3 = **−1**
- Negative means 1 process is waiting.

</details>

**11.** A counting semaphore starts at 10. Then 2 wait (P) and 3 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 10 − 2 + 3 = **11**

</details>

**12.** A counting semaphore starts at 5. Then 6 wait (P) and 10 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 5 − 6 + 10 = **9**

</details>

**13.** A counting semaphore starts at 10. Then 6 wait (P) and 10 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 10 − 6 + 10 = **14**

</details>

**14.** A counting semaphore starts at 3. Then 11 wait (P) and 4 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 3 − 11 + 4 = **−4**
- Negative means 4 processes are waiting.

</details>

**15.** A counting semaphore starts at 6. Then 8 wait (P) and 8 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 6 − 8 + 8 = **6**

</details>

**16.** A counting semaphore starts at 0. Then 12 wait (P) and 3 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 0 − 12 + 3 = **−9**
- Negative means 9 processes are waiting.

</details>

**17.** A counting semaphore starts at 0. Then 6 wait (P) and 5 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 0 − 6 + 5 = **−1**
- Negative means 1 process is waiting.

</details>

**18.** A counting semaphore starts at 5. Then 5 wait (P) and 1 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 5 − 5 + 1 = **1**

</details>

**19.** A counting semaphore starts at 2. Then 12 wait (P) and 7 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 2 − 12 + 7 = **−3**
- Negative means 3 processes are waiting.

</details>

**20.** A counting semaphore starts at 1. Then 5 wait (P) and 9 signal (V) operations are done. What is its final value?

<details><summary>Show the working</summary>

- Each wait takes 1 away. Each signal adds 1.
- 1 − 5 + 9 = **5**

</details>

## Remember

### Process

**Start here.** A program is a recipe on paper. A *process* is the cooking: ingredients, tools, and the step you are at.

| Memory part | Holds |
|---|---|
| Text | Code |
| Data | Global and static variables |
| Heap | `malloc`, `new`; grows up |
| Stack | Calls and local variables; grows down |

```mermaid
stateDiagram-v2
  New --> Ready: admitted
  Ready --> Running: dispatched
  Running --> Ready: time is up
  Running --> Waiting: asks for I/O
  Waiting --> Ready: I/O done
  Running --> Terminated: exit
```

A waiting process goes to **ready**, never directly to running.

The **process control block** (PCB) keeps the state, program counter, registers, memory limits and open files. A **context switch** saves one PCB and loads another. It is pure overhead.

| Scheduler | Chooses | Runs |
|---|---|---|
| Long-term | Which jobs enter memory | Rarely |
| Medium-term | Which to swap out | Sometimes |
| Short-term | Who gets the CPU next | Very often |

#### fork

`fork()` makes a copy. It returns **0 in the child** and the child's number in the parent.

n calls in a row give **2ⁿ** processes. For `fork(); fork(); fork(); printf("x");`, x is printed **8** times.

**Worked example.** `if (fork() && fork()) printf("x");` The parent's first call is non-zero, so it calls again. Only the original parent sees two non-zero values, so x is printed **once**; there are 3 processes.

**Zombie:** has ended, but the parent has not called `wait`. **Orphan:** the parent ended first; init adopts it.

### Interprocess communication

| | Shared memory | Message passing |
|---|---|---|
| Speed | Fast after set-up | A system call each time |
| Synchronisation | Your job | Done by the kernel |
| Across machines | No | Yes |

**Client-server:** sockets (IP address + port), remote procedure calls (a *stub* packs the parameters), pipes. An ordinary pipe is one-way and joins related processes; a *named* pipe joins any.

### The critical-section problem

**Start here.** Two people take money from one account at the same time. `count++` is really three steps: read, add, write. If they mix, one update is lost. This is a **race condition**.

With count = 5, one ++ and one −− can leave 4, 5 or 6.

**A correct solution needs**

1. **Mutual exclusion:** at most one inside.
2. **Progress:** if nobody is inside, the choice is not blocked by those who do not want to enter.
3. **Bounded waiting:** nobody waits for ever.

#### Peterson's solution (two processes)

```c
flag[i] = true;          // I want to enter
turn = j;                // but you may go first
while (flag[j] && turn == j) ;   // wait
/* critical section */
flag[i] = false;
```

`turn` can hold only one value, so both cannot pass. All three conditions hold. Strict alternation with only `turn` fails **progress**; only `flag` can **deadlock**. On modern CPUs it also needs memory barriers.

**Hardware help:** test-and-set, compare-and-swap. A simple test-and-set lock does not give bounded waiting.

### Semaphores

A semaphore is an integer with two *atomic* operations.

- **wait (P):** subtract 1; if the result is negative, sleep.
- **signal (V):** add 1; if someone sleeps, wake one.

With this definition a value of −3 means **3 processes are waiting**.

| Use | Start value |
|---|---|
| Mutual exclusion | 1 |
| Counting n resources | n |
| Order: B after A | 0 |

**Exam pattern.** S = 7, then 20 waits and 15 signals: 7 − 20 + 15 = **2**.

#### Producer and consumer

mutex = 1, empty = n, full = 0

| Producer | Consumer |
|---|---|
| wait(empty) | wait(full) |
| wait(mutex) | wait(mutex) |
| add an item | remove an item |
| signal(mutex) | signal(mutex) |
| signal(full) | signal(empty) |

**Trap.** If the first two waits are exchanged, a producer may hold mutex while the buffer is full: **deadlock**. The order of the signals does not matter for safety.

#### Other classic problems

- **Readers-writers:** many readers *or* one writer. The first version can starve writers.
- **Dining philosophers:** five people, five forks. If all take the left fork, deadlock. Cures: allow only four to sit, take both forks at once, or let one person take the right fork first.

**Monitor:** a class in which only one thread at a time can be active, with *condition variables* (wait, signal). Java's `synchronized`, `wait` and `notify` follow it.

| | Semaphore signal | Condition signal |
|---|---|---|
| Nobody waiting | Remembered (+1) | **Lost** |

**Expert note.** A **spinlock** wastes CPU, but is good for very short waits on a multicore. **Priority inversion:** a low-priority thread holds a lock that a high one needs, while a medium one runs. *Priority inheritance* cures it.

## Recall

**How many *new* processes do four fork() calls in a row create?**

**15**.

---

**S starts at 3. After 5 waits, how many processes are blocked?**

**2**.

---

**A solution lets P0 and P1 enter only in strict turns. Which condition fails?**

**Progress**.
