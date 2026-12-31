# Deadlocks

Everyone waits for everyone else: four conditions, prevention, Banker’s algorithm, detection, recovery

## Start

### The idea in one minute

Two cars meet on a narrow bridge. Neither can go on and neither wants to go back. Both wait for ever: this is a deadlock.

### Words you need first

| Word | Meaning |
|---|---|
| **Resource** | a thing a process needs, such as a printer |
| **Hold** | have it now |
| **Safe state** | everybody can still finish in some order |
| **Victim** | the process chosen to stop |
| **Starvation** | waiting endlessly though others go on |

### The whole picture

```mermaid
flowchart LR
P1((Process 1)) -->|wants| R2[Scanner]
R2 -->|held by| P2((Process 2))
P2 -->|wants| R1[Printer]
R1 -->|held by| P1
```

### Deadlock characterisation

Four conditions must be true together.

**Main points**

- **Mutual exclusion:** only one can use it
- **Hold and wait:** keeps one, asks for another
- **No preemption:** cannot be taken away
- **Circular wait:** a ring of waiting

**Where it is used**

- If you break one condition, deadlock cannot happen

> **Common mistake:** In a resource graph, a cycle means deadlock if each resource has one unit. With several units it is only possible.

### Methods for handling deadlocks

Prevent, avoid, detect and recover, or ignore.

**Where it is used**

- Most desktop systems ignore it, because it is rare and care is costly

### Deadlock prevention

Break one of the four conditions.

**Example:** Give all resources numbers and ask only in rising order: no ring can form.

**Advantages**

- Deadlock is impossible

**Disadvantages and limits**

- Resources are poorly used

### Deadlock avoidance

Before giving a resource, check that the state stays safe. Banker's algorithm does so.

**Picture it:** A banker lends only if enough is left to satisfy somebody completely.

**Advantages**

- Better use than prevention

**Disadvantages and limits**

- Needs the maximum need in advance

> **Common mistake:** Unsafe does not mean deadlock. It means deadlock is possible.

### Deadlock detection

Let it happen and look for it now and then with a wait-for graph.

**Disadvantages and limits**

- Takes time to check

### Recovery: the basics

Stop processes one by one, or take resources away and go back to an earlier point.

**Disadvantages and limits**

- Work is lost
- The same victim may suffer again and again

## Lesson

### First walk-through

**Deadlock** is when everyone waits for someone else and nobody moves. Picture four cars at a crossing, each blocking the next.

```mermaid
flowchart LR
  R["Four conditions, all needed"] --> N0["Mutual exclusion"]
  R --> N1["Hold and wait"]
  R --> N2["No preemption"]
  R --> N3["Circular wait"]
```

**All four conditions must hold:**

- **Mutual exclusion:** a resource is used by one at a time.
- **Hold and wait:** holding one while asking for another.
- **No preemption:** it cannot be taken away.
- **Circular wait:** P1 waits for P2, P2 for P3, P3 for P1.

**Ways to handle it:**

- **Prevention:** break one condition. For example, number the resources and always ask in increasing order.
- **Avoidance:** check before giving. The **Banker's algorithm** gives only if the system stays **safe**, meaning some order lets everyone finish.
- **Detection and recovery:** let it happen, find it, then stop a process or take a resource back.
- **Ignore it:** common in ordinary computers, because it is rare.

**Worked example.** Banker's: free = 3. P1 needs 2 more and holds 1. P2 needs 4 more and holds 2. P3 needs 6 more and holds 3. P1 can finish: free = 4. P2 can finish: free = 6. P3 can finish. Safe order: P1, P2, P3.

**Resource allocation graph:** no loop means no deadlock. A loop means deadlock for sure only when each resource has one copy.

**Worked example.** 3 processes each need 2 tapes. Fewest tapes to be sure of no deadlock: each may hold 1, plus one extra: 3 × (2 − 1) + 1 = 4.

**Exam tip.** Formula: resources ≥ n(m − 1) + 1, for n processes each needing m.

**Quick check.** Is an unsafe state always a deadlock?

<details>
<summary>Show the answer</summary>

No. It means a deadlock is possible.

</details>

### Resource allocation graph

```mermaid
flowchart LR
  P1((P1)) -->|wants| R1[R1]
  R1 -->|held by| P2((P2))
  P2 -->|wants| R2[R2]
  R2 -->|held by| P1
```

P1 waits for R1, held by P2. P2 waits for R2, held by P1. A loop with single copies: deadlock.

### Breaking each condition

| Condition | How to break it | Problem |
|---|---|---|
| Mutual exclusion | Share it (read-only files) | Not possible for a printer |
| Hold and wait | Ask for all at once | Wasteful; starvation |
| No preemption | Take resources away | Only if the state can be saved |
| Circular wait | Number the resources; ask in order | The most practical |

### Banker's algorithm, worked in full

One resource type is easy; here are three: A, B, C. Free: (3, 3, 2).

```mermaid
flowchart TD
  N0["Need = Max − Allocation"] --> N1
  N1["Find a process with Need ≤ Available"] --> N2
  N2["Let it finish, take back its resources"] --> N3
  N3["Repeat"] --> N4
  N4["All finish? Safe"]
```

| | Has | Maximum | Still needs |
|---|---|---|---|
| P0 | 0 1 0 | 7 5 3 | 7 4 3 |
| P1 | 2 0 0 | 3 2 2 | 1 2 2 |
| P2 | 3 0 2 | 9 0 2 | 6 0 0 |
| P3 | 2 1 1 | 2 2 2 | 0 1 1 |
| P4 | 0 0 2 | 4 3 3 | 4 3 1 |

1. P1 needs (1,2,2) ≤ (3,3,2). It finishes and returns (2,0,0): free (5,3,2).
2. P3: free (7,4,3).
3. P4: free (7,4,5).
4. P0: free (7,5,5).
5. P2: free (10,5,7).

Safe order: **P1, P3, P4, P0, P2**. There may be others. Needs = maximum − has.

**When a request comes:** pretend to give it, run this check, and really give it only if the state stays safe.

### Questions about the Banker's algorithm

- **It needs to know:** what is free, what each has, and the **maximum** each may want.
- **Data structures:** vectors and matrices: Available, Max, Allocation, Need.
- **A request is granted if:** it is within the declared maximum, it is available, **and** the state stays safe.
- **Its aim:** to avoid deadlock, not to find it afterwards.

**How many processes are safe?** With R copies and each needing m: n(m − 1) + 1 ≤ R. Example: 9 drives, each process needs 3: 2n + 1 ≤ 9, so n ≤ 4.

### Detection

With one copy of each resource, draw a **wait-for graph** (only processes) and look for a loop. With many copies, run a check like the Banker's, using the actual requests instead of the maximum needs. Run it often to find deadlock early, or seldom to save time.

### Recovery

- **Stop processes:** all of them, or one at a time until the loop breaks. Choose by priority, time already spent and resources held.
- **Take resources:** choose a victim, return it to a safe earlier point (**rollback**), and do not choose the same victim for ever (**starvation**).

## Examples

### How many units avoid a deadlock?

Imagine the worst case: everyone holds one unit less than needed.

**1.** 3 processes each need at most 5 units of one resource. What is the smallest number of units that makes deadlock impossible?

<details><summary>Show the working</summary>

- Worst case: each holds 4 and waits for one more: 3 × 4 = 12
- One extra unit lets somebody finish: **13**

</details>

**2.** There are 17 units of one resource, and each process needs at most 4. What is the largest number of processes that can never deadlock?

<details><summary>Show the working</summary>

- We need n × (4 − 1) + 1 ≤ 17
- n ≤ 16 ÷ 3, so **n = 5**

</details>

**3.** 4 processes need at most 4, 5, 3, 2 units of one resource. There are 5 units. Can a deadlock happen?

<details><summary>Show the working</summary>

- Units that can be held while everyone still waits: 3 + 4 + 2 + 1 = 10
- There are 5 units.
- **Yes**, all units can be held while everyone waits

</details>

**4.** 3 processes need at most 3, 1, 2 units of one resource. There are 6 units. Can a deadlock happen?

<details><summary>Show the working</summary>

- Units that can be held while everyone still waits: 2 + 0 + 1 = 3
- There are 6 units.
- **No**, at least one unit is left, so somebody can finish

</details>

**5.** 3 processes each need at most 2 units of one resource. What is the smallest number of units that makes deadlock impossible?

<details><summary>Show the working</summary>

- Worst case: each holds 1 and waits for one more: 3 × 1 = 3
- One extra unit lets somebody finish: **4**

</details>

**6.** There are 13 units of one resource, and each process needs at most 3. What is the largest number of processes that can never deadlock?

<details><summary>Show the working</summary>

- We need n × (3 − 1) + 1 ≤ 13
- n ≤ 12 ÷ 2, so **n = 6**

</details>

**7.** There are 4 units of one resource, and each process needs at most 5. What is the largest number of processes that can never deadlock?

<details><summary>Show the working</summary>

- We need n × (5 − 1) + 1 ≤ 4
- n ≤ 3 ÷ 4, so **n = 0**

</details>

**8.** 3 processes need at most 2, 3, 5 units of one resource. There are 5 units. Can a deadlock happen?

<details><summary>Show the working</summary>

- Units that can be held while everyone still waits: 1 + 2 + 4 = 7
- There are 5 units.
- **Yes**, all units can be held while everyone waits

</details>

**9.** 4 processes need at most 6, 2, 6, 6 units of one resource. There are 16 units. Can a deadlock happen?

<details><summary>Show the working</summary>

- Units that can be held while everyone still waits: 5 + 1 + 5 + 5 = 16
- There are 16 units.
- **Yes**, all units can be held while everyone waits

</details>

**10.** There are 5 units of one resource, and each process needs at most 4. What is the largest number of processes that can never deadlock?

<details><summary>Show the working</summary>

- We need n × (4 − 1) + 1 ≤ 5
- n ≤ 4 ÷ 3, so **n = 1**

</details>

**11.** 8 processes each need at most 6 units of one resource. What is the smallest number of units that makes deadlock impossible?

<details><summary>Show the working</summary>

- Worst case: each holds 5 and waits for one more: 8 × 5 = 40
- One extra unit lets somebody finish: **41**

</details>

**12.** 9 processes each need at most 4 units of one resource. What is the smallest number of units that makes deadlock impossible?

<details><summary>Show the working</summary>

- Worst case: each holds 3 and waits for one more: 9 × 3 = 27
- One extra unit lets somebody finish: **28**

</details>

**13.** 2 processes each need at most 3 units of one resource. What is the smallest number of units that makes deadlock impossible?

<details><summary>Show the working</summary>

- Worst case: each holds 2 and waits for one more: 2 × 2 = 4
- One extra unit lets somebody finish: **5**

</details>

**14.** 3 processes need at most 2, 5, 2 units of one resource. There are 8 units. Can a deadlock happen?

<details><summary>Show the working</summary>

- Units that can be held while everyone still waits: 1 + 4 + 1 = 6
- There are 8 units.
- **No**, at least one unit is left, so somebody can finish

</details>

**15.** 8 processes each need at most 2 units of one resource. What is the smallest number of units that makes deadlock impossible?

<details><summary>Show the working</summary>

- Worst case: each holds 1 and waits for one more: 8 × 1 = 8
- One extra unit lets somebody finish: **9**

</details>

**16.** There are 19 units of one resource, and each process needs at most 3. What is the largest number of processes that can never deadlock?

<details><summary>Show the working</summary>

- We need n × (3 − 1) + 1 ≤ 19
- n ≤ 18 ÷ 2, so **n = 9**

</details>

**17.** 3 processes need at most 5, 5, 1 units of one resource. There are 10 units. Can a deadlock happen?

<details><summary>Show the working</summary>

- Units that can be held while everyone still waits: 4 + 4 + 0 = 8
- There are 10 units.
- **No**, at least one unit is left, so somebody can finish

</details>

**18.** 4 processes need at most 3, 5, 1, 6 units of one resource. There are 12 units. Can a deadlock happen?

<details><summary>Show the working</summary>

- Units that can be held while everyone still waits: 2 + 4 + 0 + 5 = 11
- There are 12 units.
- **No**, at least one unit is left, so somebody can finish

</details>

**19.** 6 processes each need at most 5 units of one resource. What is the smallest number of units that makes deadlock impossible?

<details><summary>Show the working</summary>

- Worst case: each holds 4 and waits for one more: 6 × 4 = 24
- One extra unit lets somebody finish: **25**

</details>

**20.** There are 11 units of one resource, and each process needs at most 2. What is the largest number of processes that can never deadlock?

<details><summary>Show the working</summary>

- We need n × (2 − 1) + 1 ≤ 11
- n ≤ 10 ÷ 1, so **n = 10**

</details>

### Banker’s algorithm

Find the need. Then finish any process whose need fits, and take its units back. We check P0 to P3 in turn. Another safe order may also be correct.

**1.** Allocation: P0 = 3, 0, 1; P1 = 3, 3, 2; P2 = 2, 3, 2; P3 = 1, 0, 0. Maximum: P0 = 7, 5, 4; P1 = 3, 5, 2; P2 = 2, 7, 3; P3 = 2, 1, 0. Available = 3, 3, 3. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 4, 5, 3; P1 = 0, 2, 0; P2 = 0, 4, 1; P3 = 1, 1, 0
- P1 can finish. Free is now 6, 6, 5
- P2 can finish. Free is now 8, 9, 7
- P3 can finish. Free is now 9, 9, 7
- P0 can finish. Free is now 12, 9, 8
- **Safe**, order P1 → P2 → P3 → P0

</details>

**2.** Allocation: P0 = 1, 0, 1; P1 = 2, 1, 0; P2 = 0, 3, 3; P3 = 2, 0, 1. Maximum: P0 = 4, 3, 4; P1 = 5, 1, 5; P2 = 2, 6, 4; P3 = 7, 0, 1. Available = 3, 3, 1. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 3, 3, 3; P1 = 3, 0, 5; P2 = 2, 3, 1; P3 = 5, 0, 0
- P2 can finish. Free is now 3, 6, 4
- P0 can finish. Free is now 4, 6, 5
- P1 can finish. Free is now 6, 7, 5
- P3 can finish. Free is now 8, 7, 6
- **Safe**, order P2 → P0 → P1 → P3

</details>

**3.** Allocation: P0 = 0, 0, 3; P1 = 2, 2, 2; P2 = 2, 0, 1; P3 = 1, 3, 3. Maximum: P0 = 2, 0, 4; P1 = 2, 2, 6; P2 = 3, 1, 1; P3 = 3, 5, 8. Available = 2, 1, 0. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 2, 0, 1; P1 = 0, 0, 4; P2 = 1, 1, 0; P3 = 2, 2, 5
- P2 can finish. Free is now 4, 1, 1
- P0 can finish. Free is now 4, 1, 4
- P1 can finish. Free is now 6, 3, 6
- P3 can finish. Free is now 7, 6, 9
- **Safe**, order P2 → P0 → P1 → P3

</details>

**4.** Allocation: P0 = 0, 0, 2; P1 = 0, 0, 1; P2 = 3, 1, 3; P3 = 3, 2, 1. Maximum: P0 = 1, 0, 2; P1 = 3, 2, 1; P2 = 4, 1, 7; P3 = 7, 4, 1. Available = 3, 2, 3. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 1, 0, 0; P1 = 3, 2, 0; P2 = 1, 0, 4; P3 = 4, 2, 0
- P0 can finish. Free is now 3, 2, 5
- P1 can finish. Free is now 3, 2, 6
- P2 can finish. Free is now 6, 3, 9
- P3 can finish. Free is now 9, 5, 10
- **Safe**, order P0 → P1 → P2 → P3

</details>

**5.** Allocation: P0 = 1, 0, 0; P1 = 1, 2, 1; P2 = 0, 1, 1; P3 = 0, 1, 3. Maximum: P0 = 1, 1, 2; P1 = 3, 6, 3; P2 = 2, 2, 2; P3 = 1, 3, 3. Available = 3, 1, 3. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 0, 1, 2; P1 = 2, 4, 2; P2 = 2, 1, 1; P3 = 1, 2, 0
- P0 can finish. Free is now 4, 1, 3
- P2 can finish. Free is now 4, 2, 4
- P3 can finish. Free is now 4, 3, 7
- Now P1 cannot get what it needs.
- **Not safe**

</details>

**6.** Allocation: P0 = 1, 1, 3; P1 = 2, 1, 3; P2 = 3, 1, 2; P3 = 3, 0, 3. Maximum: P0 = 2, 2, 3; P1 = 7, 4, 8; P2 = 4, 1, 4; P3 = 5, 3, 8. Available = 3, 1, 0. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 1, 1, 0; P1 = 5, 3, 5; P2 = 1, 0, 2; P3 = 2, 3, 5
- P0 can finish. Free is now 4, 2, 3
- P2 can finish. Free is now 7, 3, 5
- P3 can finish. Free is now 10, 3, 8
- P1 can finish. Free is now 12, 4, 11
- **Safe**, order P0 → P2 → P3 → P1

</details>

**7.** Allocation: P0 = 3, 3, 2; P1 = 3, 2, 3; P2 = 1, 1, 0; P3 = 3, 3, 2. Maximum: P0 = 3, 7, 3; P1 = 3, 4, 4; P2 = 5, 6, 0; P3 = 3, 7, 2. Available = 3, 3, 1. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 0, 4, 1; P1 = 0, 2, 1; P2 = 4, 5, 0; P3 = 0, 4, 0
- P1 can finish. Free is now 6, 5, 4
- P2 can finish. Free is now 7, 6, 4
- P3 can finish. Free is now 10, 9, 6
- P0 can finish. Free is now 13, 12, 8
- **Safe**, order P1 → P2 → P3 → P0

</details>

**8.** Allocation: P0 = 0, 1, 3; P1 = 2, 1, 0; P2 = 2, 1, 0; P3 = 0, 3, 0. Maximum: P0 = 2, 3, 3; P1 = 6, 1, 1; P2 = 3, 1, 1; P3 = 2, 6, 1. Available = 3, 3, 3. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 2, 2, 0; P1 = 4, 0, 1; P2 = 1, 0, 1; P3 = 2, 3, 1
- P0 can finish. Free is now 3, 4, 6
- P2 can finish. Free is now 5, 5, 6
- P3 can finish. Free is now 5, 8, 6
- P1 can finish. Free is now 7, 9, 6
- **Safe**, order P0 → P2 → P3 → P1

</details>

**9.** Allocation: P0 = 0, 1, 2; P1 = 0, 2, 1; P2 = 3, 1, 1; P3 = 2, 1, 0. Maximum: P0 = 5, 4, 4; P1 = 2, 2, 1; P2 = 7, 6, 5; P3 = 3, 2, 5. Available = 3, 1, 1. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 5, 3, 2; P1 = 2, 0, 0; P2 = 4, 5, 4; P3 = 1, 1, 5
- P1 can finish. Free is now 3, 3, 2
- Now P0 and P2 and P3 cannot get what they need.
- **Not safe**

</details>

**10.** Allocation: P0 = 2, 2, 3; P1 = 1, 3, 2; P2 = 3, 3, 1; P3 = 0, 1, 3. Maximum: P0 = 5, 4, 8; P1 = 1, 4, 4; P2 = 7, 6, 6; P3 = 1, 4, 8. Available = 1, 3, 2. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 3, 2, 5; P1 = 0, 1, 2; P2 = 4, 3, 5; P3 = 1, 3, 5
- P1 can finish. Free is now 2, 6, 4
- Now P0 and P2 and P3 cannot get what they need.
- **Not safe**

</details>

**11.** Allocation: P0 = 0, 0, 3; P1 = 2, 0, 2; P2 = 2, 2, 0; P3 = 2, 2, 3. Maximum: P0 = 3, 2, 8; P1 = 2, 0, 3; P2 = 6, 6, 4; P3 = 2, 2, 3. Available = 3, 1, 0. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 3, 2, 5; P1 = 0, 0, 1; P2 = 4, 4, 4; P3 = 0, 0, 0
- P3 can finish. Free is now 5, 3, 3
- P1 can finish. Free is now 7, 3, 5
- P0 can finish. Free is now 7, 3, 8
- Now P2 cannot get what it needs.
- **Not safe**

</details>

**12.** Allocation: P0 = 3, 0, 0; P1 = 2, 2, 3; P2 = 0, 1, 1; P3 = 3, 3, 0. Maximum: P0 = 4, 0, 1; P1 = 7, 2, 4; P2 = 2, 3, 5; P3 = 6, 4, 4. Available = 3, 0, 1. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 1, 0, 1; P1 = 5, 0, 1; P2 = 2, 2, 4; P3 = 3, 1, 4
- P0 can finish. Free is now 6, 0, 1
- P1 can finish. Free is now 8, 2, 4
- P2 can finish. Free is now 8, 3, 5
- P3 can finish. Free is now 11, 6, 5
- **Safe**, order P0 → P1 → P2 → P3

</details>

**13.** Allocation: P0 = 0, 0, 1; P1 = 3, 0, 2; P2 = 3, 3, 3; P3 = 2, 2, 1. Maximum: P0 = 5, 5, 1; P1 = 5, 1, 4; P2 = 8, 5, 8; P3 = 6, 4, 1. Available = 3, 3, 2. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 5, 5, 0; P1 = 2, 1, 2; P2 = 5, 2, 5; P3 = 4, 2, 0
- P1 can finish. Free is now 6, 3, 4
- P3 can finish. Free is now 8, 5, 5
- P0 can finish. Free is now 8, 5, 6
- P2 can finish. Free is now 11, 8, 9
- **Safe**, order P1 → P3 → P0 → P2

</details>

**14.** Allocation: P0 = 1, 1, 2; P1 = 1, 2, 3; P2 = 3, 0, 3; P3 = 3, 1, 1. Maximum: P0 = 3, 3, 5; P1 = 3, 7, 4; P2 = 5, 0, 3; P3 = 5, 5, 3. Available = 3, 3, 3. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 2, 2, 3; P1 = 2, 5, 1; P2 = 2, 0, 0; P3 = 2, 4, 2
- P0 can finish. Free is now 4, 4, 5
- P2 can finish. Free is now 7, 4, 8
- P3 can finish. Free is now 10, 5, 9
- P1 can finish. Free is now 11, 7, 12
- **Safe**, order P0 → P2 → P3 → P1

</details>

**15.** Allocation: P0 = 3, 2, 0; P1 = 1, 3, 3; P2 = 0, 3, 1; P3 = 0, 1, 3. Maximum: P0 = 4, 5, 4; P1 = 1, 3, 3; P2 = 2, 5, 5; P3 = 0, 3, 4. Available = 0, 0, 2. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 1, 3, 4; P1 = 0, 0, 0; P2 = 2, 2, 4; P3 = 0, 2, 1
- P1 can finish. Free is now 1, 3, 5
- P3 can finish. Free is now 1, 4, 8
- P0 can finish. Free is now 4, 6, 8
- P2 can finish. Free is now 4, 9, 9
- **Safe**, order P1 → P3 → P0 → P2

</details>

**16.** Allocation: P0 = 2, 0, 2; P1 = 3, 0, 0; P2 = 3, 3, 0; P3 = 1, 3, 2. Maximum: P0 = 2, 1, 3; P1 = 6, 0, 2; P2 = 7, 3, 5; P3 = 6, 3, 6. Available = 2, 3, 2. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 0, 1, 1; P1 = 3, 0, 2; P2 = 4, 0, 5; P3 = 5, 0, 4
- P0 can finish. Free is now 4, 3, 4
- P1 can finish. Free is now 7, 3, 4
- P3 can finish. Free is now 8, 6, 6
- P2 can finish. Free is now 11, 9, 6
- **Safe**, order P0 → P1 → P3 → P2

</details>

**17.** Allocation: P0 = 0, 3, 1; P1 = 3, 1, 1; P2 = 3, 2, 2; P3 = 3, 2, 2. Maximum: P0 = 1, 7, 4; P1 = 7, 4, 5; P2 = 5, 6, 5; P3 = 5, 2, 3. Available = 2, 2, 2. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 1, 4, 3; P1 = 4, 3, 4; P2 = 2, 4, 3; P3 = 2, 0, 1
- P3 can finish. Free is now 5, 4, 4
- P0 can finish. Free is now 5, 7, 5
- P1 can finish. Free is now 8, 8, 6
- P2 can finish. Free is now 11, 10, 8
- **Safe**, order P3 → P0 → P1 → P2

</details>

**18.** Allocation: P0 = 1, 1, 3; P1 = 3, 0, 3; P2 = 1, 3, 1; P3 = 3, 3, 3. Maximum: P0 = 2, 6, 7; P1 = 4, 0, 5; P2 = 5, 8, 3; P3 = 5, 5, 6. Available = 1, 3, 2. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 1, 5, 4; P1 = 1, 0, 2; P2 = 4, 5, 2; P3 = 2, 2, 3
- P1 can finish. Free is now 4, 3, 5
- P3 can finish. Free is now 7, 6, 8
- P0 can finish. Free is now 8, 7, 11
- P2 can finish. Free is now 9, 10, 12
- **Safe**, order P1 → P3 → P0 → P2

</details>

**19.** Allocation: P0 = 2, 2, 3; P1 = 1, 1, 1; P2 = 1, 3, 0; P3 = 0, 2, 0. Maximum: P0 = 4, 6, 3; P1 = 3, 2, 1; P2 = 5, 5, 3; P3 = 5, 7, 1. Available = 3, 3, 0. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 2, 4, 0; P1 = 2, 1, 0; P2 = 4, 2, 3; P3 = 5, 5, 1
- P1 can finish. Free is now 4, 4, 1
- P0 can finish. Free is now 6, 6, 4
- P2 can finish. Free is now 7, 9, 4
- P3 can finish. Free is now 7, 11, 4
- **Safe**, order P1 → P0 → P2 → P3

</details>

**20.** Allocation: P0 = 1, 1, 3; P1 = 0, 1, 3; P2 = 3, 2, 3; P3 = 2, 3, 0. Maximum: P0 = 1, 1, 3; P1 = 0, 6, 4; P2 = 6, 3, 7; P3 = 5, 5, 2. Available = 2, 2, 0. Is the state safe?

<details><summary>Show the working</summary>

- Need = maximum − allocation: P0 = 0, 0, 0; P1 = 0, 5, 1; P2 = 3, 1, 4; P3 = 3, 2, 2
- P0 can finish. Free is now 3, 3, 3
- P3 can finish. Free is now 5, 6, 3
- P1 can finish. Free is now 5, 7, 6
- P2 can finish. Free is now 8, 9, 9
- **Safe**, order P0 → P3 → P1 → P2

</details>

## Remember

### Deadlock

**Start here.** Four cars at a crossing, each waits for the next. Nobody can move.

**All four conditions are needed at the same time (Coffman):** mutual exclusion, hold and wait, no preemption, circular wait.

```mermaid
flowchart LR
  R1[R1] -->|held by| P1((P1))
  P1 -->|wants| R2[R2]
  R2 -->|held by| P2((P2))
  P2 -->|wants| R1
```

In a resource graph: no cycle = no deadlock. A cycle = deadlock **if each resource has one copy**; with several copies it is only *possible*.

| Strategy | How |
|---|---|
| Prevention | Break one condition, such as numbering resources and asking in rising order |
| Avoidance | Grant only if the state stays *safe* (banker) |
| Detection and recovery | Let it happen, find it, end or roll back a process |
| Ignore (ostrich) | Restart if needed; most general systems do this |

**Least resources that rule out deadlock.** n processes, each needs up to k of the same resource: **n(k − 1) + 1**. For 3 processes that need 4 each: **10**.

#### Banker's algorithm

**Start here.** A banker lends only if there is some order in which every customer can still finish and pay back.

> Need = Max − Allocation

Available = (3, 3, 2):

| | Allocation | Max | Need |
|---|---|---|---|
| P0 | 0 1 0 | 7 5 3 | 7 4 3 |
| P1 | 2 0 0 | 3 2 2 | 1 2 2 |
| P2 | 3 0 2 | 9 0 2 | 6 0 0 |
| P3 | 2 1 1 | 2 2 2 | 0 1 1 |
| P4 | 0 0 2 | 4 3 3 | 4 3 1 |

(This is the standard textbook data set.) Find a process whose need ≤ available, let it finish, and add its allocation.

| Runs | Available after |
|---|---|
| P1 | 5 3 2 |
| P3 | 7 4 3 |
| P4 | 7 4 5 |
| P0 | 7 5 5 |
| P2 | 10 5 7 |

All finish, so the state is **safe**. There can be several safe orders.

**Trap.** *Unsafe* does not mean deadlocked. It means that deadlock cannot be ruled out.

**Recovery:** end processes one by one, or take resources away. Choose the cheapest victim, roll it back, and count the times it was chosen so that it does not starve.

**Livelock:** processes keep changing state but make no progress, like two people who step aside to the same side in a corridor.

## Recall

**5 processes each need 2 tape drives. What is the least number that rules out deadlock?**

**6**.

---

**Which condition is broken by asking for all resources at the start?**

**Hold and wait**.
