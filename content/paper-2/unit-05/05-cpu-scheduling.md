# CPU scheduling

Who uses the processor next: FCFS, SJF, priority, round robin, multilevel queues

## Start

### The idea in one minute

One doctor and five patients. First come first served? The quickest case first? The most serious? Five minutes each by turns? Each answer is a scheduling algorithm.

### Words you need first

| Word | Meaning |
|---|---|
| **Burst** | the CPU time a process needs |
| **Turnaround** | finish − arrival |
| **Waiting** | turnaround − burst |
| **Preemptive** | may be interrupted |
| **Quantum** | the length of one turn |

### The whole picture

```mermaid
flowchart LR
N0["Ready queue"]
N1["Scheduler chooses"]
N2["CPU"]
N3["Finished or back to the queue"]
N0 --> N1
N1 --> N2
N2 --> N3
```

### Scheduling criteria: the basics

What we want: high CPU use and throughput; low turnaround, waiting and response time.

**Where it is used**

- **Choosing an algorithm:** phones want quick response, large computing centres want throughput

> **Common mistake:** These wishes conflict. Many short turns give quick response but more switching.

### First come, first served

In order of arrival.

**Advantages**

- Simple and fair by arrival

**Disadvantages and limits**

- One long job makes all wait (convoy effect)

### Shortest job first

The shortest burst goes first. Preemptive form: shortest remaining time first.

**Advantages**

- Least average waiting time

**Disadvantages and limits**

- The length must be guessed
- Long jobs may starve

### Priority scheduling

The most important goes first.

**Disadvantages and limits**

- Low priority may starve; ageing slowly raises the priority of waiting jobs

### Round robin

Everyone gets a quantum by turns.

**Advantages**

- Good response for all

**Disadvantages and limits**

- **Small quantum:** much switching
- **Large quantum:** becomes FCFS

**Where it is used**

- Time-sharing systems

### Multilevel queues

Different queues for different kinds of jobs. With feedback, a job can move between queues.

```mermaid
flowchart TD
Q1[Queue 1: system, first] --> C[CPU]
Q2[Queue 2: interactive] --> C
Q3[Queue 3: batch, last] --> C
```

**Advantages**

- Flexible

**Disadvantages and limits**

- Many settings to choose

### Thread scheduling

Process contention scope: threads of one process compete. System contention scope: all threads of the system compete.

**Where it is used**

- Decides whether a program with many threads gets more CPU time than others

### Multiple-processor scheduling

Share the jobs over CPUs. Affinity keeps a job on one CPU because its data is still in the cache. Load balancing moves jobs.

**Advantages**

- More work at the same time

**Disadvantages and limits**

- Moving a job loses its cached data

### Real-time scheduling: the basics

The answer must come in time. Hard: a late answer is a failure (airbag). Soft: late is only bad (video).

**Main points**

- **Rate monotonic:** shorter period first, fixed
- **Earliest deadline first:** changes with time

**Advantages**

- EDF can use the CPU fully; rate monotonic is simple

**Disadvantages and limits**

- Rate monotonic guarantees only about 69% use with many processes

**Where it is used**

- Airbags, robots, audio

## Lesson

### First walk-through

Many processes are ready but the CPU can run only one at a time. **CPU scheduling** chooses the next, like a clerk with a queue.

**Measures:** **turnaround time** = finish − arrival. **Waiting time** = turnaround − CPU time needed (burst). **Response time** = first run − arrival.

- **FCFS:** first come, first served. Simple, but one long job delays everyone (**convoy effect**).
- **SJF:** shortest job first. Gives the least average waiting time, but you must guess the length.
- **SRTF:** SJF that may interrupt a job for a shorter one.
- **Priority:** most important first. Low ones may wait forever (**starvation**). Fix: **ageing**, which slowly raises priority.
- **Round robin:** each gets a fixed turn (**quantum**). Fair, good for time-sharing.
- **Multilevel queue:** separate queues for different kinds. With **feedback**, processes can move between queues.

**Worked example.** P1 = 6, P2 = 3, P3 = 1, all arriving at 0. **FCFS** waits: 0, 6, 9, average 5. **SJF** order P3, P2, P1 waits: 0, 1, 4, average 1.67.

**Worked example.** Same jobs, round robin with quantum 2: P1 0–2, P2 2–4, P3 4–5, P1 5–7, P2 7–8, P1 8–10. Waits: P1 = 10 − 6 = 4, P2 = 8 − 3 = 5, P3 = 5 − 1 = 4. Average 4.33.

**Preemptive** means the CPU can be taken away. FCFS and SJF are non-preemptive.

**Exam tip.** A very large quantum makes round robin behave like FCFS. A very small one wastes time on switching.

**Quick check.** Which algorithm gives the minimum average waiting time when all jobs arrive together?

<details>
<summary>Show the answer</summary>

SJF.

</details>

### Scheduling criteria

Good scheduling means **high** CPU use and throughput, and **low** turnaround, waiting and response times. Batch systems care about turnaround. Interactive systems care about response.

### Jobs with different arrival times, worked

| Process | Arrival | Burst |
|---|---|---|
| P1 | 0 | 7 |
| P2 | 2 | 4 |
| P3 | 4 | 1 |
| P4 | 5 | 4 |

**SRTF (shortest remaining time):** P1 0–2, P2 2–4, P3 4–5, P2 5–7, P4 7–11, P1 11–16.

| | Finish | Turnaround | Waiting |
|---|---|---|---|
| P1 | 16 | 16 | 9 |
| P2 | 7 | 5 | 1 |
| P3 | 5 | 1 | 0 |
| P4 | 11 | 6 | 2 |

Average waiting = 12/4 = **3**. With non-preemptive SJF the order is P1, P3, P2, P4 and the average is 4.

### Guessing the next burst

SJF needs the length of the next burst, so we estimate it: next = α × last real + (1 − α) × last guess.

**Worked example.** α = 0.5, last guess 10, real 6: next guess = 3 + 5 = 8.

### HRRN, weighted turnaround and Little's rule

**Highest response ratio next:** choose the largest (waiting + burst)/burst. Long waiting raises the ratio, so nobody starves.

**Worked example.** A waited 9 ms, burst 3: 12/3 = 4. B waited 4 ms, burst 1: 5/1 = 5. **B** runs first.

**Weighted turnaround** = turnaround ÷ burst. Example: Turnaround 12, burst 4: 3.

**Little's rule:** jobs in the queue = arrivals per second × waiting time. Example: 12 waiting, 4 arrive each second: 3 seconds.

**Aging** also cures starvation: the priority of a waiting process slowly rises.

**Rate monotonic, worked:** period 50 ms, work 20 ms: use 20/50 = 0.4, rate 1/0.05 = 20 Hz.

### Priority scheduling, worked

Smaller number = more important. P1 (burst 10, priority 3), P2 (1, 1), P3 (2, 4), P4 (1, 5), P5 (5, 2), all at time 0.

```mermaid
flowchart TD
  N0["Waiting too long: starvation"] --> N1
  N1["Aging: raise the priority slowly"] --> N2
  N2["The process runs at last"]
```

Order: P2, P5, P1, P3, P4. Waits: P2 0, P5 1, P1 6, P3 16, P4 18. Average = 41/5 = **8.2**.

### Fair-share scheduling and starvation

**Fair share:** the CPU is divided among **groups** first, then among the group's processes. If user A runs 9 programs and user B runs 1, plain round robin gives A 90%. Fair share gives each 50%.

**Can starve:** SJF, SRTF, priority without ageing, multilevel queues. **Cannot starve:** FCFS, round robin.

**Lottery scheduling:** give tickets and draw one; more tickets, more CPU.

**Worked example.** SRTF: A (arrives 0, burst 5), B (1, 2), C (3, 1). A 0–1, B 1–3, C 3–4, A 4–8. Waits: A 3, B 0, C 0. Average 1.

### Thread and multiprocessor scheduling

**Process contention scope:** threads of one process compete, managed by the library. **System contention scope:** all threads compete, managed by the OS.

With several processors: **asymmetric** (one master decides) or **symmetric** (each decides for itself). **Processor affinity** keeps a process on the same CPU, because its cache is warm. **Load balancing** moves work from busy to idle ones: **push** or **pull** migration.

### Real-time scheduling

Jobs repeat with a period and must finish in time.

```mermaid
flowchart LR
  R["Real-time"] --> N0["Hard: a late answer is a failure"]
  R --> N1["Soft: a late answer is only bad"]
  R --> N2["Rate monotonic: shortest period first"]
  R --> N3["EDF: earliest deadline first"]
```

- **Rate monotonic:** a shorter period gets a higher fixed priority. Surely safe if use ≤ n(2^(1/n) − 1): 0.83 for two jobs, about 0.69 for many.
- **Earliest deadline first (EDF):** the nearest deadline runs first. Works up to 100% use.

**Worked example.** Jobs (time 20, period 50) and (35, 100): use = 0.4 + 0.35 = 0.75, which is below 0.83. Rate monotonic works.

**Worked example.** Jobs (25, 50) and (35, 80): use = 0.5 + 0.4375 = 0.94. Above 0.83, so rate monotonic is not guaranteed (here it fails), but EDF works.

## Examples

### First come, first served

Run the jobs in order of arrival. The CPU waits if nobody has come yet.

**1.** Processes P1, P2, P3 arrive at 0, 1, 5 and need 1, 7, 3 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–1) → P2 (1–8) → P3 (8–11)
- Finish: P1 at 1, P2 at 8, P3 at 11
- Turnaround = finish − arrival: 1, 7, 6, average 4.67
- Waiting = turnaround − burst: 0, 0, 3
- **Average waiting time = 3 ÷ 3 = 1**

</details>

**2.** Processes P1, P2, P3, P4 arrive at 0, 4, 5, 6 and need 3, 1, 2, 5 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (4–5) → P3 (5–7) → P4 (7–12)
- Finish: P1 at 3, P2 at 5, P3 at 7, P4 at 12
- Turnaround = finish − arrival: 3, 1, 2, 6, average 3
- Waiting = turnaround − burst: 0, 0, 0, 1
- **Average waiting time = 1 ÷ 4 = 0.25**

</details>

**3.** Processes P1, P2, P3 arrive at 0, 2, 4 and need 8, 6, 7 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–8) → P2 (8–14) → P3 (14–21)
- Finish: P1 at 8, P2 at 14, P3 at 21
- Turnaround = finish − arrival: 8, 12, 17, average 12.33
- Waiting = turnaround − burst: 0, 6, 10
- **Average waiting time = 16 ÷ 3 = 5.33**

</details>

**4.** Processes P1, P2, P3, P4 arrive at 0, 0, 3, 4 and need 7, 1, 8, 5 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–7) → P2 (7–8) → P3 (8–16) → P4 (16–21)
- Finish: P1 at 7, P2 at 8, P3 at 16, P4 at 21
- Turnaround = finish − arrival: 7, 8, 13, 17, average 11.25
- Waiting = turnaround − burst: 0, 7, 5, 12
- **Average waiting time = 24 ÷ 4 = 6**

</details>

**5.** Processes P1, P2, P3 arrive at 0, 6, 6 and need 4, 7, 2 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–4) → P2 (6–13) → P3 (13–15)
- Finish: P1 at 4, P2 at 13, P3 at 15
- Turnaround = finish − arrival: 4, 7, 9, average 6.67
- Waiting = turnaround − burst: 0, 0, 7
- **Average waiting time = 7 ÷ 3 = 2.33**

</details>

**6.** Processes P1, P2, P3 arrive at 0, 3, 4 and need 1, 7, 2 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–1) → P2 (3–10) → P3 (10–12)
- Finish: P1 at 1, P2 at 10, P3 at 12
- Turnaround = finish − arrival: 1, 7, 8, average 5.33
- Waiting = turnaround − burst: 0, 0, 6
- **Average waiting time = 6 ÷ 3 = 2**

</details>

**7.** Processes P1, P2, P3 arrive at 0, 0, 1 and need 6, 7, 8 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–6) → P2 (6–13) → P3 (13–21)
- Finish: P1 at 6, P2 at 13, P3 at 21
- Turnaround = finish − arrival: 6, 13, 20, average 13
- Waiting = turnaround − burst: 0, 6, 12
- **Average waiting time = 18 ÷ 3 = 6**

</details>

**8.** Processes P1, P2, P3 arrive at 0, 0, 4 and need 8, 6, 4 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–8) → P2 (8–14) → P3 (14–18)
- Finish: P1 at 8, P2 at 14, P3 at 18
- Turnaround = finish − arrival: 8, 14, 14, average 12
- Waiting = turnaround − burst: 0, 8, 10
- **Average waiting time = 18 ÷ 3 = 6**

</details>

**9.** Processes P1, P2, P3, P4 arrive at 0, 2, 3, 5 and need 6, 2, 4, 5 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–6) → P2 (6–8) → P3 (8–12) → P4 (12–17)
- Finish: P1 at 6, P2 at 8, P3 at 12, P4 at 17
- Turnaround = finish − arrival: 6, 6, 9, 12, average 8.25
- Waiting = turnaround − burst: 0, 4, 5, 7
- **Average waiting time = 16 ÷ 4 = 4**

</details>

**10.** Processes P1, P2, P3 arrive at 0, 4, 5 and need 3, 6, 5 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (4–10) → P3 (10–15)
- Finish: P1 at 3, P2 at 10, P3 at 15
- Turnaround = finish − arrival: 3, 6, 10, average 6.33
- Waiting = turnaround − burst: 0, 0, 5
- **Average waiting time = 5 ÷ 3 = 1.67**

</details>

**11.** Processes P1, P2, P3 arrive at 0, 3, 6 and need 8, 4, 6 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–8) → P2 (8–12) → P3 (12–18)
- Finish: P1 at 8, P2 at 12, P3 at 18
- Turnaround = finish − arrival: 8, 9, 12, average 9.67
- Waiting = turnaround − burst: 0, 5, 6
- **Average waiting time = 11 ÷ 3 = 3.67**

</details>

**12.** Processes P1, P2, P3 arrive at 0, 0, 5 and need 3, 4, 2 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–7) → P3 (7–9)
- Finish: P1 at 3, P2 at 7, P3 at 9
- Turnaround = finish − arrival: 3, 7, 4, average 4.67
- Waiting = turnaround − burst: 0, 3, 2
- **Average waiting time = 5 ÷ 3 = 1.67**

</details>

**13.** Processes P1, P2, P3, P4 arrive at 0, 3, 4, 6 and need 3, 5, 8, 2 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–8) → P3 (8–16) → P4 (16–18)
- Finish: P1 at 3, P2 at 8, P3 at 16, P4 at 18
- Turnaround = finish − arrival: 3, 5, 12, 12, average 8
- Waiting = turnaround − burst: 0, 0, 4, 10
- **Average waiting time = 14 ÷ 4 = 3.5**

</details>

**14.** Processes P1, P2, P3 arrive at 0, 4, 4 and need 4, 3, 8 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–4) → P2 (4–7) → P3 (7–15)
- Finish: P1 at 4, P2 at 7, P3 at 15
- Turnaround = finish − arrival: 4, 3, 11, average 6
- Waiting = turnaround − burst: 0, 0, 3
- **Average waiting time = 3 ÷ 3 = 1**

</details>

**15.** Processes P1, P2, P3 arrive at 0, 6, 6 and need 6, 2, 1 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–6) → P2 (6–8) → P3 (8–9)
- Finish: P1 at 6, P2 at 8, P3 at 9
- Turnaround = finish − arrival: 6, 2, 3, average 3.67
- Waiting = turnaround − burst: 0, 0, 2
- **Average waiting time = 2 ÷ 3 = 0.67**

</details>

**16.** Processes P1, P2, P3 arrive at 0, 1, 1 and need 8, 5, 2 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–8) → P2 (8–13) → P3 (13–15)
- Finish: P1 at 8, P2 at 13, P3 at 15
- Turnaround = finish − arrival: 8, 12, 14, average 11.33
- Waiting = turnaround − burst: 0, 7, 12
- **Average waiting time = 19 ÷ 3 = 6.33**

</details>

**17.** Processes P1, P2, P3 arrive at 0, 2, 6 and need 2, 1, 3 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (2–3) → P3 (6–9)
- Finish: P1 at 2, P2 at 3, P3 at 9
- Turnaround = finish − arrival: 2, 1, 3, average 2
- Waiting = turnaround − burst: 0, 0, 0
- **Average waiting time = 0 ÷ 3 = 0**

</details>

**18.** Processes P1, P2, P3 arrive at 0, 1, 4 and need 4, 3, 5 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–4) → P2 (4–7) → P3 (7–12)
- Finish: P1 at 4, P2 at 7, P3 at 12
- Turnaround = finish − arrival: 4, 6, 8, average 6
- Waiting = turnaround − burst: 0, 3, 3
- **Average waiting time = 6 ÷ 3 = 2**

</details>

**19.** Processes P1, P2, P3, P4 arrive at 0, 0, 1, 1 and need 5, 3, 2, 8 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–5) → P2 (5–8) → P3 (8–10) → P4 (10–18)
- Finish: P1 at 5, P2 at 8, P3 at 10, P4 at 18
- Turnaround = finish − arrival: 5, 8, 9, 17, average 9.75
- Waiting = turnaround − burst: 0, 5, 7, 9
- **Average waiting time = 21 ÷ 4 = 5.25**

</details>

**20.** Processes P1, P2, P3 arrive at 0, 3, 6 and need 7, 1, 8 units. Find the average waiting time under first come, first served.

<details><summary>Show the working</summary>

- Order: P1 (0–7) → P2 (7–8) → P3 (8–16)
- Finish: P1 at 7, P2 at 8, P3 at 16
- Turnaround = finish − arrival: 7, 5, 10, average 7.33
- Waiting = turnaround − burst: 0, 4, 2
- **Average waiting time = 6 ÷ 3 = 2**

</details>

### Shortest job first and shortest remaining time

SJF chooses only when the CPU is free. SRTF looks again each time a job arrives.

**1.** Processes P1, P2, P3, P4 arrive at 0, 0, 2, 2 and need 7, 8, 6, 3 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–7) → P4 (7–10) → P3 (10–16) → P2 (16–24)
- Finish: P1 at 7, P2 at 24, P3 at 16, P4 at 10
- Turnaround = finish − arrival: 7, 24, 14, 8, average 13.25
- Waiting = turnaround − burst: 0, 16, 8, 5
- **Average waiting time = 29 ÷ 4 = 7.25**

</details>

**2.** Processes P1, P2, P3 arrive at 0, 1, 5 and need 6, 1, 7 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–6) → P2 (6–7) → P3 (7–14)
- Finish: P1 at 6, P2 at 7, P3 at 14
- Turnaround = finish − arrival: 6, 6, 9, average 7
- Waiting = turnaround − burst: 0, 5, 2
- **Average waiting time = 7 ÷ 3 = 2.33**

</details>

**3.** Processes P1, P2, P3 arrive at 0, 3, 4 and need 2, 5, 1 units. Find the average waiting time under shortest remaining time first.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (3–4) → P3 (4–5) → P2 (5–9)
- Finish: P1 at 2, P2 at 9, P3 at 5
- Turnaround = finish − arrival: 2, 6, 1, average 3
- Waiting = turnaround − burst: 0, 1, 0
- **Average waiting time = 1 ÷ 3 = 0.33**

</details>

**4.** Processes P1, P2, P3 arrive at 0, 2, 3 and need 2, 7, 4 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (2–9) → P3 (9–13)
- Finish: P1 at 2, P2 at 9, P3 at 13
- Turnaround = finish − arrival: 2, 7, 10, average 6.33
- Waiting = turnaround − burst: 0, 0, 6
- **Average waiting time = 6 ÷ 3 = 2**

</details>

**5.** Processes P1, P2, P3 arrive at 0, 3, 3 and need 2, 5, 8 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (3–8) → P3 (8–16)
- Finish: P1 at 2, P2 at 8, P3 at 16
- Turnaround = finish − arrival: 2, 5, 13, average 6.67
- Waiting = turnaround − burst: 0, 0, 5
- **Average waiting time = 5 ÷ 3 = 1.67**

</details>

**6.** Processes P1, P2, P3 arrive at 0, 1, 5 and need 3, 2, 1 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–5) → P3 (5–6)
- Finish: P1 at 3, P2 at 5, P3 at 6
- Turnaround = finish − arrival: 3, 4, 1, average 2.67
- Waiting = turnaround − burst: 0, 2, 0
- **Average waiting time = 2 ÷ 3 = 0.67**

</details>

**7.** Processes P1, P2, P3 arrive at 0, 2, 6 and need 8, 7, 6 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–8) → P3 (8–14) → P2 (14–21)
- Finish: P1 at 8, P2 at 21, P3 at 14
- Turnaround = finish − arrival: 8, 19, 8, average 11.67
- Waiting = turnaround − burst: 0, 12, 2
- **Average waiting time = 14 ÷ 3 = 4.67**

</details>

**8.** Processes P1, P2, P3, P4 arrive at 0, 1, 1, 6 and need 2, 3, 7, 8 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (2–5) → P3 (5–12) → P4 (12–20)
- Finish: P1 at 2, P2 at 5, P3 at 12, P4 at 20
- Turnaround = finish − arrival: 2, 4, 11, 14, average 7.75
- Waiting = turnaround − burst: 0, 1, 4, 6
- **Average waiting time = 11 ÷ 4 = 2.75**

</details>

**9.** Processes P1, P2, P3 arrive at 0, 1, 1 and need 8, 2, 7 units. Find the average waiting time under shortest remaining time first.

<details><summary>Show the working</summary>

- Order: P1 (0–1) → P2 (1–3) → P1 (3–10) → P3 (10–17)
- Finish: P1 at 10, P2 at 3, P3 at 17
- Turnaround = finish − arrival: 10, 2, 16, average 9.33
- Waiting = turnaround − burst: 2, 0, 9
- **Average waiting time = 11 ÷ 3 = 3.67**

</details>

**10.** Processes P1, P2, P3 arrive at 0, 3, 3 and need 7, 2, 1 units. Find the average waiting time under shortest remaining time first.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P3 (3–4) → P2 (4–6) → P1 (6–10)
- Finish: P1 at 10, P2 at 6, P3 at 4
- Turnaround = finish − arrival: 10, 3, 1, average 4.67
- Waiting = turnaround − burst: 3, 1, 0
- **Average waiting time = 4 ÷ 3 = 1.33**

</details>

**11.** Processes P1, P2, P3 arrive at 0, 0, 6 and need 1, 5, 3 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–1) → P2 (1–6) → P3 (6–9)
- Finish: P1 at 1, P2 at 6, P3 at 9
- Turnaround = finish − arrival: 1, 6, 3, average 3.33
- Waiting = turnaround − burst: 0, 1, 0
- **Average waiting time = 1 ÷ 3 = 0.33**

</details>

**12.** Processes P1, P2, P3 arrive at 0, 0, 2 and need 6, 4, 8 units. Find the average waiting time under shortest remaining time first.

<details><summary>Show the working</summary>

- Order: P2 (0–4) → P1 (4–10) → P3 (10–18)
- Finish: P1 at 10, P2 at 4, P3 at 18
- Turnaround = finish − arrival: 10, 4, 16, average 10
- Waiting = turnaround − burst: 4, 0, 8
- **Average waiting time = 12 ÷ 3 = 4**

</details>

**13.** Processes P1, P2, P3, P4 arrive at 0, 3, 4, 4 and need 4, 6, 3, 1 units. Find the average waiting time under shortest remaining time first.

<details><summary>Show the working</summary>

- Order: P1 (0–4) → P4 (4–5) → P3 (5–8) → P2 (8–14)
- Finish: P1 at 4, P2 at 14, P3 at 8, P4 at 5
- Turnaround = finish − arrival: 4, 11, 4, 1, average 5
- Waiting = turnaround − burst: 0, 5, 1, 0
- **Average waiting time = 6 ÷ 4 = 1.5**

</details>

**14.** Processes P1, P2, P3 arrive at 0, 5, 6 and need 6, 1, 4 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–6) → P2 (6–7) → P3 (7–11)
- Finish: P1 at 6, P2 at 7, P3 at 11
- Turnaround = finish − arrival: 6, 2, 5, average 4.33
- Waiting = turnaround − burst: 0, 1, 1
- **Average waiting time = 2 ÷ 3 = 0.67**

</details>

**15.** Processes P1, P2, P3 arrive at 0, 5, 6 and need 3, 8, 1 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (5–13) → P3 (13–14)
- Finish: P1 at 3, P2 at 13, P3 at 14
- Turnaround = finish − arrival: 3, 8, 8, average 6.33
- Waiting = turnaround − burst: 0, 0, 7
- **Average waiting time = 7 ÷ 3 = 2.33**

</details>

**16.** Processes P1, P2, P3 arrive at 0, 0, 1 and need 5, 1, 4 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P2 (0–1) → P3 (1–5) → P1 (5–10)
- Finish: P1 at 10, P2 at 1, P3 at 5
- Turnaround = finish − arrival: 10, 1, 4, average 5
- Waiting = turnaround − burst: 5, 0, 0
- **Average waiting time = 5 ÷ 3 = 1.67**

</details>

**17.** Processes P1, P2, P3 arrive at 0, 4, 5 and need 4, 3, 1 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–4) → P2 (4–7) → P3 (7–8)
- Finish: P1 at 4, P2 at 7, P3 at 8
- Turnaround = finish − arrival: 4, 3, 3, average 3.33
- Waiting = turnaround − burst: 0, 0, 2
- **Average waiting time = 2 ÷ 3 = 0.67**

</details>

**18.** Processes P1, P2, P3 arrive at 0, 0, 1 and need 4, 6, 3 units. Find the average waiting time under shortest job first (no pre-emption).

<details><summary>Show the working</summary>

- Order: P1 (0–4) → P3 (4–7) → P2 (7–13)
- Finish: P1 at 4, P2 at 13, P3 at 7
- Turnaround = finish − arrival: 4, 13, 6, average 7.67
- Waiting = turnaround − burst: 0, 7, 3
- **Average waiting time = 10 ÷ 3 = 3.33**

</details>

**19.** Processes P1, P2, P3 arrive at 0, 0, 6 and need 3, 8, 6 units. Find the average waiting time under shortest remaining time first.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–11) → P3 (11–17)
- Finish: P1 at 3, P2 at 11, P3 at 17
- Turnaround = finish − arrival: 3, 11, 11, average 8.33
- Waiting = turnaround − burst: 0, 3, 5
- **Average waiting time = 8 ÷ 3 = 2.67**

</details>

**20.** Processes P1, P2, P3 arrive at 0, 1, 3 and need 5, 3, 7 units. Find the average waiting time under shortest remaining time first.

<details><summary>Show the working</summary>

- Order: P1 (0–1) → P2 (1–4) → P1 (4–8) → P3 (8–15)
- Finish: P1 at 8, P2 at 4, P3 at 15
- Turnaround = finish − arrival: 8, 3, 12, average 7.67
- Waiting = turnaround − burst: 3, 0, 5
- **Average waiting time = 8 ÷ 3 = 2.67**

</details>

### Round robin

If a job arrives at the same moment that a time slice ends, the new job joins the queue first. Exams normally use this rule.

**1.** Processes P1, P2, P3 arrive at 0, 0, 6 and need 4, 8, 5 units. Find the average waiting time under round robin with time quantum 3.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–6) → P1 (6–7) → P3 (7–10) → P2 (10–13) → P3 (13–15) → P2 (15–17)
- Finish: P1 at 7, P2 at 17, P3 at 15
- Turnaround = finish − arrival: 7, 17, 9, average 11
- Waiting = turnaround − burst: 3, 9, 4
- **Average waiting time = 16 ÷ 3 = 5.33**

</details>

**2.** Processes P1, P2, P3 arrive at 0, 1, 4 and need 3, 1, 5 units. Find the average waiting time under round robin with time quantum 2.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (2–3) → P1 (3–4) → P3 (4–6) → P3 (6–8) → P3 (8–9)
- Finish: P1 at 4, P2 at 3, P3 at 9
- Turnaround = finish − arrival: 4, 2, 5, average 3.67
- Waiting = turnaround − burst: 1, 1, 0
- **Average waiting time = 2 ÷ 3 = 0.67**

</details>

**3.** Processes P1, P2, P3 arrive at 0, 0, 3 and need 8, 1, 6 units. Find the average waiting time under round robin with time quantum 2.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (2–3) → P1 (3–5) → P3 (5–7) → P1 (7–9) → P3 (9–11) → P1 (11–13) → P3 (13–15)
- Finish: P1 at 13, P2 at 3, P3 at 15
- Turnaround = finish − arrival: 13, 3, 12, average 9.33
- Waiting = turnaround − burst: 5, 2, 6
- **Average waiting time = 13 ÷ 3 = 4.33**

</details>

**4.** Processes P1, P2, P3 arrive at 0, 0, 5 and need 6, 8, 1 units. Find the average waiting time under round robin with time quantum 3.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–6) → P1 (6–9) → P3 (9–10) → P2 (10–13) → P2 (13–15)
- Finish: P1 at 9, P2 at 15, P3 at 10
- Turnaround = finish − arrival: 9, 15, 5, average 9.67
- Waiting = turnaround − burst: 3, 7, 4
- **Average waiting time = 14 ÷ 3 = 4.67**

</details>

**5.** Processes P1, P2, P3 arrive at 0, 4, 5 and need 5, 4, 3 units. Find the average waiting time under round robin with time quantum 2.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P1 (2–4) → P2 (4–6) → P1 (6–7) → P3 (7–9) → P2 (9–11) → P3 (11–12)
- Finish: P1 at 7, P2 at 11, P3 at 12
- Turnaround = finish − arrival: 7, 7, 7, average 7
- Waiting = turnaround − burst: 2, 3, 4
- **Average waiting time = 9 ÷ 3 = 3**

</details>

**6.** Processes P1, P2, P3 arrive at 0, 0, 1 and need 4, 3, 2 units. Find the average waiting time under round robin with time quantum 3.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–6) → P3 (6–8) → P1 (8–9)
- Finish: P1 at 9, P2 at 6, P3 at 8
- Turnaround = finish − arrival: 9, 6, 7, average 7.33
- Waiting = turnaround − burst: 5, 3, 5
- **Average waiting time = 13 ÷ 3 = 4.33**

</details>

**7.** Processes P1, P2, P3, P4 arrive at 0, 2, 3, 6 and need 6, 1, 7, 2 units. Find the average waiting time under round robin with time quantum 3.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–4) → P3 (4–7) → P1 (7–10) → P4 (10–12) → P3 (12–15) → P3 (15–16)
- Finish: P1 at 10, P2 at 4, P3 at 16, P4 at 12
- Turnaround = finish − arrival: 10, 2, 13, 6, average 7.75
- Waiting = turnaround − burst: 4, 1, 6, 4
- **Average waiting time = 15 ÷ 4 = 3.75**

</details>

**8.** Processes P1, P2, P3, P4 arrive at 0, 2, 3, 6 and need 8, 6, 3, 1 units. Find the average waiting time under round robin with time quantum 2.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (2–4) → P1 (4–6) → P3 (6–8) → P2 (8–10) → P4 (10–11) → P1 (11–13) → P3 (13–14) → P2 (14–16) → P1 (16–18)
- Finish: P1 at 18, P2 at 16, P3 at 14, P4 at 11
- Turnaround = finish − arrival: 18, 14, 11, 5, average 12
- Waiting = turnaround − burst: 10, 8, 8, 4
- **Average waiting time = 30 ÷ 4 = 7.5**

</details>

**9.** Processes P1, P2, P3 arrive at 0, 2, 5 and need 2, 5, 4 units. Find the average waiting time under round robin with time quantum 3.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (2–5) → P3 (5–8) → P2 (8–10) → P3 (10–11)
- Finish: P1 at 2, P2 at 10, P3 at 11
- Turnaround = finish − arrival: 2, 8, 6, average 5.33
- Waiting = turnaround − burst: 0, 3, 2
- **Average waiting time = 5 ÷ 3 = 1.67**

</details>

**10.** Processes P1, P2, P3 arrive at 0, 1, 6 and need 5, 2, 8 units. Find the average waiting time under round robin with time quantum 3.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–5) → P1 (5–7) → P3 (7–10) → P3 (10–13) → P3 (13–15)
- Finish: P1 at 7, P2 at 5, P3 at 15
- Turnaround = finish − arrival: 7, 4, 9, average 6.67
- Waiting = turnaround − burst: 2, 2, 1
- **Average waiting time = 5 ÷ 3 = 1.67**

</details>

**11.** Processes P1, P2, P3, P4 arrive at 0, 1, 2, 3 and need 8, 1, 4, 6 units. Find the average waiting time under round robin with time quantum 2.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (2–3) → P3 (3–5) → P1 (5–7) → P4 (7–9) → P3 (9–11) → P1 (11–13) → P4 (13–15) → P1 (15–17) → P4 (17–19)
- Finish: P1 at 17, P2 at 3, P3 at 11, P4 at 19
- Turnaround = finish − arrival: 17, 2, 9, 16, average 11
- Waiting = turnaround − burst: 9, 1, 5, 10
- **Average waiting time = 25 ÷ 4 = 6.25**

</details>

**12.** Processes P1, P2, P3, P4 arrive at 0, 0, 2, 6 and need 3, 1, 7, 5 units. Find the average waiting time under round robin with time quantum 2.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (2–3) → P3 (3–5) → P1 (5–6) → P3 (6–8) → P4 (8–10) → P3 (10–12) → P4 (12–14) → P3 (14–15) → P4 (15–16)
- Finish: P1 at 6, P2 at 3, P3 at 15, P4 at 16
- Turnaround = finish − arrival: 6, 3, 13, 10, average 8
- Waiting = turnaround − burst: 3, 2, 6, 5
- **Average waiting time = 16 ÷ 4 = 4**

</details>

**13.** Processes P1, P2, P3 arrive at 0, 2, 6 and need 6, 1, 3 units. Find the average waiting time under round robin with time quantum 3.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–4) → P1 (4–7) → P3 (7–10)
- Finish: P1 at 7, P2 at 4, P3 at 10
- Turnaround = finish − arrival: 7, 2, 4, average 4.33
- Waiting = turnaround − burst: 1, 1, 1
- **Average waiting time = 3 ÷ 3 = 1**

</details>

**14.** Processes P1, P2, P3 arrive at 0, 5, 5 and need 6, 8, 7 units. Find the average waiting time under round robin with time quantum 2.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P1 (2–4) → P1 (4–6) → P2 (6–8) → P3 (8–10) → P2 (10–12) → P3 (12–14) → P2 (14–16) → P3 (16–18) → P2 (18–20) → P3 (20–21)
- Finish: P1 at 6, P2 at 20, P3 at 21
- Turnaround = finish − arrival: 6, 15, 16, average 12.33
- Waiting = turnaround − burst: 0, 7, 9
- **Average waiting time = 16 ÷ 3 = 5.33**

</details>

**15.** Processes P1, P2, P3 arrive at 0, 2, 4 and need 1, 5, 8 units. Find the average waiting time under round robin with time quantum 3.

<details><summary>Show the working</summary>

- Order: P1 (0–1) → P2 (2–5) → P3 (5–8) → P2 (8–10) → P3 (10–13) → P3 (13–15)
- Finish: P1 at 1, P2 at 10, P3 at 15
- Turnaround = finish − arrival: 1, 8, 11, average 6.67
- Waiting = turnaround − burst: 0, 3, 3
- **Average waiting time = 6 ÷ 3 = 2**

</details>

**16.** Processes P1, P2, P3 arrive at 0, 1, 3 and need 5, 8, 1 units. Find the average waiting time under round robin with time quantum 3.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–6) → P3 (6–7) → P1 (7–9) → P2 (9–12) → P2 (12–14)
- Finish: P1 at 9, P2 at 14, P3 at 7
- Turnaround = finish − arrival: 9, 13, 4, average 8.67
- Waiting = turnaround − burst: 4, 5, 3
- **Average waiting time = 12 ÷ 3 = 4**

</details>

**17.** Processes P1, P2, P3 arrive at 0, 1, 1 and need 1, 3, 5 units. Find the average waiting time under round robin with time quantum 2.

<details><summary>Show the working</summary>

- Order: P1 (0–1) → P2 (1–3) → P3 (3–5) → P2 (5–6) → P3 (6–8) → P3 (8–9)
- Finish: P1 at 1, P2 at 6, P3 at 9
- Turnaround = finish − arrival: 1, 5, 8, average 4.67
- Waiting = turnaround − burst: 0, 2, 3
- **Average waiting time = 5 ÷ 3 = 1.67**

</details>

**18.** Processes P1, P2, P3 arrive at 0, 3, 5 and need 6, 7, 4 units. Find the average waiting time under round robin with time quantum 2.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P1 (2–4) → P2 (4–6) → P1 (6–8) → P3 (8–10) → P2 (10–12) → P3 (12–14) → P2 (14–16) → P2 (16–17)
- Finish: P1 at 8, P2 at 17, P3 at 14
- Turnaround = finish − arrival: 8, 14, 9, average 10.33
- Waiting = turnaround − burst: 2, 7, 5
- **Average waiting time = 14 ÷ 3 = 4.67**

</details>

**19.** Processes P1, P2, P3 arrive at 0, 1, 3 and need 6, 2, 4 units. Find the average waiting time under round robin with time quantum 3.

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–5) → P3 (5–8) → P1 (8–11) → P3 (11–12)
- Finish: P1 at 11, P2 at 5, P3 at 12
- Turnaround = finish − arrival: 11, 4, 9, average 8
- Waiting = turnaround − burst: 5, 2, 5
- **Average waiting time = 12 ÷ 3 = 4**

</details>

**20.** Processes P1, P2, P3 arrive at 0, 3, 6 and need 2, 1, 7 units. Find the average waiting time under round robin with time quantum 2.

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (3–4) → P3 (6–8) → P3 (8–10) → P3 (10–12) → P3 (12–13)
- Finish: P1 at 2, P2 at 4, P3 at 13
- Turnaround = finish − arrival: 2, 1, 7, average 3.33
- Waiting = turnaround − burst: 0, 0, 0
- **Average waiting time = 0 ÷ 3 = 0**

</details>

### Priority scheduling

Among the jobs that have arrived, choose the best priority.

**1.** Processes P1, P2, P3, P4 arrive at 0, 4, 5, 6 and need 1, 4, 3, 6 units, with priorities 2, 3, 4, 1. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–1) → P2 (4–8) → P4 (8–14) → P3 (14–17)
- Finish: P1 at 1, P2 at 8, P3 at 17, P4 at 14
- Turnaround = finish − arrival: 1, 4, 12, 8, average 6.25
- Waiting = turnaround − burst: 0, 0, 9, 2
- **Average waiting time = 11 ÷ 4 = 2.75**

</details>

**2.** Processes P1, P2, P3 arrive at 0, 0, 2 and need 6, 2, 1 units, with priorities 5, 2, 3. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P2 (0–2) → P3 (2–3) → P1 (3–9)
- Finish: P1 at 9, P2 at 2, P3 at 3
- Turnaround = finish − arrival: 9, 2, 1, average 4
- Waiting = turnaround − burst: 3, 0, 0
- **Average waiting time = 3 ÷ 3 = 1**

</details>

**3.** Processes P1, P2, P3 arrive at 0, 1, 4 and need 4, 7, 8 units, with priorities 2, 1, 5. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–4) → P2 (4–11) → P3 (11–19)
- Finish: P1 at 4, P2 at 11, P3 at 19
- Turnaround = finish − arrival: 4, 10, 15, average 9.67
- Waiting = turnaround − burst: 0, 3, 7
- **Average waiting time = 10 ÷ 3 = 3.33**

</details>

**4.** Processes P1, P2, P3, P4 arrive at 0, 2, 5, 6 and need 3, 5, 8, 2 units, with priorities 4, 2, 5, 1. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–8) → P4 (8–10) → P3 (10–18)
- Finish: P1 at 3, P2 at 8, P3 at 18, P4 at 10
- Turnaround = finish − arrival: 3, 6, 13, 4, average 6.5
- Waiting = turnaround − burst: 0, 1, 5, 2
- **Average waiting time = 8 ÷ 4 = 2**

</details>

**5.** Processes P1, P2, P3, P4 arrive at 0, 0, 1, 3 and need 1, 2, 7, 3 units, with priorities 4, 3, 5, 2. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P2 (0–2) → P1 (2–3) → P4 (3–6) → P3 (6–13)
- Finish: P1 at 3, P2 at 2, P3 at 13, P4 at 6
- Turnaround = finish − arrival: 3, 2, 12, 3, average 5
- Waiting = turnaround − burst: 2, 0, 5, 0
- **Average waiting time = 7 ÷ 4 = 1.75**

</details>

**6.** Processes P1, P2, P3, P4 arrive at 0, 0, 1, 2 and need 1, 7, 8, 2 units, with priorities 1, 4, 2, 3. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–1) → P3 (1–9) → P4 (9–11) → P2 (11–18)
- Finish: P1 at 1, P2 at 18, P3 at 9, P4 at 11
- Turnaround = finish − arrival: 1, 18, 8, 9, average 9
- Waiting = turnaround − burst: 0, 11, 0, 7
- **Average waiting time = 18 ÷ 4 = 4.5**

</details>

**7.** Processes P1, P2, P3 arrive at 0, 3, 5 and need 5, 3, 6 units, with priorities 3, 1, 5. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–5) → P2 (5–8) → P3 (8–14)
- Finish: P1 at 5, P2 at 8, P3 at 14
- Turnaround = finish − arrival: 5, 5, 9, average 6.33
- Waiting = turnaround − burst: 0, 2, 3
- **Average waiting time = 5 ÷ 3 = 1.67**

</details>

**8.** Processes P1, P2, P3, P4 arrive at 0, 3, 5, 6 and need 8, 7, 2, 3 units, with priorities 4, 1, 2, 3. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–8) → P2 (8–15) → P3 (15–17) → P4 (17–20)
- Finish: P1 at 8, P2 at 15, P3 at 17, P4 at 20
- Turnaround = finish − arrival: 8, 12, 12, 14, average 11.5
- Waiting = turnaround − burst: 0, 5, 10, 11
- **Average waiting time = 26 ÷ 4 = 6.5**

</details>

**9.** Processes P1, P2, P3, P4 arrive at 0, 0, 1, 1 and need 1, 3, 8, 6 units, with priorities 4, 2, 3, 5. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P2 (0–3) → P3 (3–11) → P1 (11–12) → P4 (12–18)
- Finish: P1 at 12, P2 at 3, P3 at 11, P4 at 18
- Turnaround = finish − arrival: 12, 3, 10, 17, average 10.5
- Waiting = turnaround − burst: 11, 0, 2, 11
- **Average waiting time = 24 ÷ 4 = 6**

</details>

**10.** Processes P1, P2, P3 arrive at 0, 2, 3 and need 8, 5, 7 units, with priorities 2, 1, 3. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–8) → P2 (8–13) → P3 (13–20)
- Finish: P1 at 8, P2 at 13, P3 at 20
- Turnaround = finish − arrival: 8, 11, 17, average 12
- Waiting = turnaround − burst: 0, 6, 10
- **Average waiting time = 16 ÷ 3 = 5.33**

</details>

**11.** Processes P1, P2, P3, P4 arrive at 0, 0, 5, 5 and need 6, 7, 2, 1 units, with priorities 3, 1, 2, 4. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P2 (0–7) → P3 (7–9) → P1 (9–15) → P4 (15–16)
- Finish: P1 at 15, P2 at 7, P3 at 9, P4 at 16
- Turnaround = finish − arrival: 15, 7, 4, 11, average 9.25
- Waiting = turnaround − burst: 9, 0, 2, 10
- **Average waiting time = 21 ÷ 4 = 5.25**

</details>

**12.** Processes P1, P2, P3, P4 arrive at 0, 3, 4, 4 and need 4, 7, 8, 5 units, with priorities 1, 2, 4, 3. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–4) → P2 (4–11) → P4 (11–16) → P3 (16–24)
- Finish: P1 at 4, P2 at 11, P3 at 24, P4 at 16
- Turnaround = finish − arrival: 4, 8, 20, 12, average 11
- Waiting = turnaround − burst: 0, 1, 12, 7
- **Average waiting time = 20 ÷ 4 = 5**

</details>

**13.** Processes P1, P2, P3 arrive at 0, 0, 2 and need 5, 4, 6 units, with priorities 4, 1, 2. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P2 (0–4) → P3 (4–10) → P1 (10–15)
- Finish: P1 at 15, P2 at 4, P3 at 10
- Turnaround = finish − arrival: 15, 4, 8, average 9
- Waiting = turnaround − burst: 10, 0, 2
- **Average waiting time = 12 ÷ 3 = 4**

</details>

**14.** Processes P1, P2, P3 arrive at 0, 1, 4 and need 3, 8, 7 units, with priorities 3, 4, 1. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–3) → P2 (3–11) → P3 (11–18)
- Finish: P1 at 3, P2 at 11, P3 at 18
- Turnaround = finish − arrival: 3, 10, 14, average 9
- Waiting = turnaround − burst: 0, 2, 7
- **Average waiting time = 9 ÷ 3 = 3**

</details>

**15.** Processes P1, P2, P3 arrive at 0, 4, 5 and need 2, 5, 7 units, with priorities 1, 5, 4. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–2) → P2 (4–9) → P3 (9–16)
- Finish: P1 at 2, P2 at 9, P3 at 16
- Turnaround = finish − arrival: 2, 5, 11, average 6
- Waiting = turnaround − burst: 0, 0, 4
- **Average waiting time = 4 ÷ 3 = 1.33**

</details>

**16.** Processes P1, P2, P3 arrive at 0, 4, 5 and need 7, 1, 2 units, with priorities 3, 2, 1. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–7) → P3 (7–9) → P2 (9–10)
- Finish: P1 at 7, P2 at 10, P3 at 9
- Turnaround = finish − arrival: 7, 6, 4, average 5.67
- Waiting = turnaround − burst: 0, 5, 2
- **Average waiting time = 7 ÷ 3 = 2.33**

</details>

**17.** Processes P1, P2, P3, P4 arrive at 0, 4, 4, 6 and need 6, 3, 7, 5 units, with priorities 3, 5, 2, 1. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–6) → P4 (6–11) → P3 (11–18) → P2 (18–21)
- Finish: P1 at 6, P2 at 21, P3 at 18, P4 at 11
- Turnaround = finish − arrival: 6, 17, 14, 5, average 10.5
- Waiting = turnaround − burst: 0, 14, 7, 0
- **Average waiting time = 21 ÷ 4 = 5.25**

</details>

**18.** Processes P1, P2, P3, P4 arrive at 0, 2, 4, 5 and need 5, 6, 3, 8 units, with priorities 5, 1, 4, 2. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–5) → P2 (5–11) → P4 (11–19) → P3 (19–22)
- Finish: P1 at 5, P2 at 11, P3 at 22, P4 at 19
- Turnaround = finish − arrival: 5, 9, 18, 14, average 11.5
- Waiting = turnaround − burst: 0, 3, 15, 6
- **Average waiting time = 24 ÷ 4 = 6**

</details>

**19.** Processes P1, P2, P3, P4 arrive at 0, 0, 1, 5 and need 1, 3, 4, 5 units, with priorities 2, 4, 3, 5. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P1 (0–1) → P3 (1–5) → P2 (5–8) → P4 (8–13)
- Finish: P1 at 1, P2 at 8, P3 at 5, P4 at 13
- Turnaround = finish − arrival: 1, 8, 4, 8, average 5.25
- Waiting = turnaround − burst: 0, 5, 0, 3
- **Average waiting time = 8 ÷ 4 = 2**

</details>

**20.** Processes P1, P2, P3, P4 arrive at 0, 0, 3, 4 and need 7, 5, 2, 4 units, with priorities 4, 2, 3, 5. Find the average waiting time under priority scheduling (no pre-emption, 1 is the highest).

<details><summary>Show the working</summary>

- Order: P2 (0–5) → P3 (5–7) → P1 (7–14) → P4 (14–18)
- Finish: P1 at 14, P2 at 5, P3 at 7, P4 at 18
- Turnaround = finish − arrival: 14, 5, 4, 14, average 9.25
- Waiting = turnaround − burst: 7, 0, 2, 10
- **Average waiting time = 19 ÷ 4 = 4.75**

</details>

## Remember

### Measures

**Start here.** Think of a bank with one counter.

| Measure | Meaning | Want |
|---|---|---|
| Turnaround | Finish − arrival | Small |
| Waiting | Turnaround − burst | Small |
| Response | First service − arrival | Small |
| Throughput | Jobs finished per second | Large |
| CPU use | Busy ÷ total | Large |

### Algorithms on one example

![Gantt charts for FCFS, SJF, SRTF and round robin on the same four processes](/assets/diagrams/gantt-scheduling.svg)

| Process | Arrival | Burst |
|---|---|---|
| P1 | 0 | 7 |
| P2 | 2 | 4 |
| P3 | 4 | 1 |
| P4 | 5 | 4 |

| Algorithm | Order (finish times) | Average turnaround | Average waiting |
|---|---|---|---|
| FCFS | P1 (7), P2 (11), P3 (12), P4 (16) | 8.75 | **4.75** |
| SJF, non-preemptive | P1 (7), P3 (8), P2 (12), P4 (16) | 8 | **4** |
| SRTF, preemptive | P1 (2), P2 (4), P3 (5), P2 (7), P4 (11), P1 (16) | 7 | **3** |
| Round robin, quantum 2 | P1 (2), P2 (4), P1 (6), P3 (7), P2 (9), P4 (11), P1 (13), P4 (15), P1 (16) | 9 | **5** |

(In round robin, a process that arrives at the moment when another's time is up goes into the queue first.)

| Algorithm | Good | Bad |
|---|---|---|
| FCFS | Simple | **Convoy effect:** short jobs behind a long one |
| SJF | Least average wait if all arrive together | Long jobs may starve; bursts must be guessed |
| SRTF | Least average wait of all | More switches, starvation |
| Priority | Important jobs first | Starvation; cure: **aging** |
| Round robin | Quick response | Depends on the quantum |

**Quantum.** Very large = FCFS. Very small = the CPU mostly switches. A common rule: 80% of bursts should be shorter than it.

**Guess the next burst:** τₙ₊₁ = αtₙ + (1 − α)τₙ. With α = 0.5, a guess of 10 and a real 6, the next guess is **8**.

**HRRN** picks the largest (waiting + burst)/burst. It favours short jobs but does not starve long ones.

**Multilevel queue:** fixed classes. **Multilevel feedback queue:** a process that uses its whole quantum moves down; one that waits long moves up. It is the most general scheme.

### Threads, multiprocessors, real time

- **Contention scope:** *process scope* (threads of one process compete, chosen by the library) or *system scope* (all threads, chosen by the kernel).
- **Multiprocessor:** one queue for all, or one for each CPU. **Processor affinity** keeps a thread near its warm cache. **Load balancing** moves threads by *push* or *pull*. The two aims pull against each other.

| Real-time method | Priority | Guaranteed if |
|---|---|---|
| **Rate monotonic** (static) | Shorter period = higher | Use ≤ n(2^(1/n) − 1): 83% for 2 tasks, 69% for many |
| **Earliest deadline first** (dynamic) | Nearest deadline | Use ≤ **100%** |

*Example.* Tasks (run 25, period 50) and (run 35, period 80): 0.5 + 0.4375 = 94%. Rate monotonic does not promise it; earliest deadline first meets it. The rate monotonic test is *sufficient*, not necessary.

## Recall

**Burst times 6, 8, 7, 3 all arrive at 0. Find the average waiting time in SJF.**

**7**. Order 3, 6, 7, 8: waits 0, 3, 9, 16.

---

**Round robin with 10 processes, quantum 20 ms and switch 1 ms. What share of time is overhead when all are long?**

**1/21**, about 4.8%.
