# Pipelining and vector processing

Starting the next instruction before the last ends, like a factory line; hazards and array processors

## Start

### The idea in one minute

One person washes, dries and packs a plate before touching the next. Three people in a line do more: while one dries, another already washes the next. That is a pipeline.

### Words you need first

| Word | Meaning |
|---|---|
| **Stage** | one part of the work |
| **Latency** | time for one item |
| **Throughput** | items finished per second |
| **Hazard** | a problem that stops the line |
| **Vector** | a row of numbers |

### The whole picture

```mermaid
flowchart LR
F[Fetch] --> D[Decode] --> E[Execute] --> W[Write back]
```

### Parallel processing: the basics

Doing several things at the same time.

**Main points**

- **SISD:** one instruction, one data
- **SIMD:** one instruction, many data
- **MISD:** rare
- **MIMD:** many processors, each with its own work

**Advantages**

- More work in the same time

**Disadvantages and limits**

- Not every job can be split (Amdahl's law)

### Pipelining: the basics

Divide the work into stages that work together on different items. Time for n items in k stages is (k + n − 1) beats.

**Example:** 4 stages and 100 items: 103 beats, against 400 without a pipeline.

**Advantages**

- Higher throughput with little extra hardware

**Disadvantages and limits**

- One item is not quicker
- Hazards cause stops

### Arithmetic pipeline: the basics

One long calculation is cut into stages, such as adding floating-point numbers: compare exponents, align, add, normalise.

**Where it is used**

- Scientific calculation

### Instruction pipeline

The steps of an instruction cycle overlap.

**Main points**

- **Structural hazard:** two need the same part
- **Data hazard:** a result is not ready
- **Control hazard:** a jump changes the way

```mermaid
flowchart LR
N0["Fetch"]
N1["Decode"]
N2["Execute"]
N3["Write back"]
N0 --> N1
N1 --> N2
N2 --> N3
```

**Where it is used**

- **Cures:** forwarding, stalls, branch prediction

### Vector processing

One instruction works on whole rows of numbers.

**Advantages**

- Few instructions, less loop work

**Disadvantages and limits**

- Useful only for regular data

**Where it is used**

- Weather, images, neural networks

### Array processors

Many equal calculating units do the same step on different data under one control unit.

**Where it is used**

- Graphics cards use a related idea

## Lesson

### First walk-through

**Pipelining** starts the next instruction before the last one ends. Think of laundry: while the first load dries, the second one washes.

```mermaid
flowchart LR
  R["Hazards"] --> N0["Structural: two need the same part"]
  R --> N1["Data: result not ready yet"]
  R --> N2["Control: a jump changes the path"]
```

With k stages and n instructions, time = (k + n − 1) clock ticks. Without a pipeline it is n × k ticks.

**Worked example.** 5 stages, 100 instructions: 5 + 100 − 1 = 104 ticks instead of 500. Speed-up = 500 / 104 ≈ 4.8. The best possible is 5, the number of stages.

**Hazards** are things that make the pipeline wait:

- **Structural:** two instructions need the same hardware at once.
- **Data:** one needs a result that is not ready. Fixes: **forwarding**, or a pause called a **stall**.
- **Control:** a jump changes which instruction comes next. Fixes: **branch prediction**, delayed branch.

Data hazards have three names: **RAW** (read after write, a true dependency), **WAR** and **WAW**.

**Flynn's classification** counts instruction and data streams: **SISD** (ordinary single processor), **SIMD** (one order, many data items), **MISD** (rare), **MIMD** (many processors).

**Vector processing** applies one operation to a whole list of numbers at once. **Array processors** use many calculating units together, which is SIMD.

**Exam tip.** The clock tick must fit the slowest stage plus the latch delay. Stages of 10, 12 and 8 ns with a 1 ns latch need a 13 ns tick.

**Quick check.** 4 stages and 10 instructions: how many ticks?

<details>
<summary>Show the answer</summary>

4 + 10 − 1 = 13.

</details>

### Parallel processing and Flynn's classes

**Parallel processing** does several things at once.

```mermaid
flowchart LR
  R["Flynn's classes"] --> N0["SISD: one instruction, one data"]
  R --> N1["SIMD: one instruction, many data"]
  R --> N2["MISD: rare"]
  R --> N3["MIMD: multiprocessors"]
```

| Class | Orders | Data | Example |
|---|---|---|---|
| SISD | One | One | Old single-core PC |
| SIMD | One | Many | Graphics card, array processor |
| MISD | Many | One | Very rare |
| MIMD | Many | Many | Multicore, clusters |

### The instruction pipeline picture

Four stages: fetch (F), decode (D), execute (E), write (W).

![Four-stage pipeline: three instructions overlap and finish in 6 clock ticks](/assets/diagrams/pipeline-timing.svg)

| Instruction | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| I1 | F | D | E | W | | |
| I2 | | F | D | E | W | |
| I3 | | | F | D | E | W |

Three instructions finish in 4 + 3 − 1 = 6 ticks, not 12.

### Hazards and stalls, worked

```text
I1: ADD R1, R2, R3    (writes R1)
I2: SUB R4, R1, R5    (needs R1)
```

I2 wants R1 before I1 has written it: a **RAW** hazard. **Forwarding** sends the result straight from the ALU to the next instruction. A load followed at once by its use still needs one stall in the usual 5-stage pipeline.

**Worked example.** 20% of instructions are branches and each costs 2 extra ticks. Average ticks per instruction = 1 + 0.2 × 2 = **1.4**. A 5-stage pipeline then gives a speed-up of about 5/1.4 = 3.57.

**Branch handling:** stall, predict not taken, predict from history, **delayed branch** (do a useful instruction in the gap), **branch target buffer** (remember where the last jump went).

### Speed-up, efficiency and throughput

- **Speed-up** = time without pipeline ÷ time with it
- **Efficiency** = speed-up ÷ number of stages
- **Throughput** = instructions finished per second

**Worked example.** Stages of 60, 50, 90 and 80 ns with a 10 ns latch. Tick = 90 + 10 = 100 ns. Without a pipeline: 280 ns each. For very many instructions the speed-up is 280/100 = **2.8**, not 4, because the stages are unequal.

### Latency, delay and throughput

- **Latency:** time to finish one task.
- **Throughput:** tasks finished in a given time.
- **Delay:** waiting before the next activity starts.

A pipeline raises **throughput**. It does **not** make a single instruction quicker; the latch time even makes each one a little slower.

### Arithmetic pipeline

Long calculations can be split too. Floating-point addition has four stages: compare exponents, line up the fractions, add, normalise. While one pair is being added, the next pair is being lined up.

### A pipeline for multiplication

A **carry-save adder (CSA)** turns three numbers into two without waiting for carries. A **carry-propagate adder (CPA)** makes the final sum.

**8-bit multiply, stage by stage:** make 8 partial products → CSAs bring 8 numbers to 4 → CSAs bring 4 to 2 → a CPA adds the last two.

A **reservation table** shows which stage is busy in which step. It matters most when data goes back to an earlier stage (non-linear pipeline).

### Pipelined multiplication: carry-save adders

To multiply, make partial products and add them. An ordinary adder waits for carries. A **carry-save adder (CSA)** adds three numbers and gives two: a sum row and a carry row, with no waiting. A tree of CSAs reduces many rows to two (**Wallace tree**). Only the last step uses a normal **carry-propagate adder**.

**Worked example.** Add 5, 3 and 6 with a CSA. 101, 011, 110: sum bits (XOR) 000, carry bits (majority) 111 shifted left = 1110 = 14. 0 + 14 = **14**.

**Worked example.** 8 partial products: each level turns 3 rows into 2: 8 → 6 → 4 → 3 → 2: four levels.

### Reservation table and collisions

A **reservation table** shows which stage is busy at which time. Rows are stages, columns are times.

| Stage | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| S1 | X | | | | X |
| S2 | | X | | X | |
| S3 | | | X | | |

**Forbidden latency:** a gap between two X marks in one row. S1: 5 − 1 = 4. S2: 4 − 2 = 2. If a new job starts after 2 or 4 ticks, two jobs want the same stage.

**Collision vector** C₄C₃C₂C₁ (1 = forbidden): **1010**. **Allowed** gaps: 1, 3, and 5 or more.

**Linear** pipelines use each stage once. **Non-linear** ones reuse stages, so they need this table. The **minimum average latency (MAL)** is the best steady gap; it is at least the largest number of X marks in one row (here 2).

### Vector and array processors

Weather, pictures and AI work on long lists of numbers. A **vector instruction** says "add these two lists" once, instead of fetching ADD a thousand times.

- **Memory interleaving** puts neighbouring numbers in different memory modules, so several can be read together.
- **Array processor (SIMD):** many processing elements obey one control unit. An **attached array processor** is a helper joined to an ordinary computer.

### Vector lanes, worked

A vector processor with several **lanes** works on several items at the same time, one in each lane.

**Worked example.** 512 items, 8 lanes, and each round takes 4 cycles. 512/8 = 64 rounds, so 64 × 4 = **256 cycles**.

Twice as many lanes halve the number of rounds. If the number of items does not divide evenly, round **up**: the last round is only partly filled.

## Examples

### Pipeline time and speed-up

The first task needs k clocks. After that one task finishes in every clock.

**1.** A pipeline has 3 stages of 25, 30, 60 ns. Find the clock time, the time for 20 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage = **60 ns**
- Pipeline time = (k + n − 1) × clock = (3 + 20 − 1) × 60 = **1,320 ns**
- Without a pipeline: 20 × 115 = 2,300 ns
- Speed-up = 2,300 ÷ 1,320 = **1.74**

</details>

**2.** A pipeline has 6 stages of 60, 20, 20, 30, 50, 30 ns. Find the clock time, the time for 10 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage = **60 ns**
- Pipeline time = (k + n − 1) × clock = (6 + 10 − 1) × 60 = **900 ns**
- Without a pipeline: 10 × 210 = 2,100 ns
- Speed-up = 2,100 ÷ 900 = **2.33**

</details>

**3.** A pipeline has 7 stages of 40, 30, 50, 20, 50, 25, 50 ns. Find the clock time, the time for 500 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage = **50 ns**
- Pipeline time = (k + n − 1) × clock = (7 + 500 − 1) × 50 = **25,300 ns**
- Without a pipeline: 500 × 265 = 132,500 ns
- Speed-up = 132,500 ÷ 25,300 = **5.24**

</details>

**4.** A pipeline has 6 stages of 25, 30, 25, 40, 20, 30 ns. Find the clock time, the time for 500 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage = **40 ns**
- Pipeline time = (k + n − 1) × clock = (6 + 500 − 1) × 40 = **20,200 ns**
- Without a pipeline: 500 × 170 = 85,000 ns
- Speed-up = 85,000 ÷ 20,200 = **4.21**

</details>

**5.** A pipeline has 3 stages of 20, 60, 25 ns and a latch delay of 2 ns. Find the clock time, the time for 200 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **62 ns**
- Pipeline time = (k + n − 1) × clock = (3 + 200 − 1) × 62 = **12,524 ns**
- Without a pipeline: 200 × 105 = 21,000 ns
- Speed-up = 21,000 ÷ 12,524 = **1.68**

</details>

**6.** A pipeline has 3 stages of 20, 20, 50 ns and a latch delay of 2 ns. Find the clock time, the time for 100 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **52 ns**
- Pipeline time = (k + n − 1) × clock = (3 + 100 − 1) × 52 = **5,304 ns**
- Without a pipeline: 100 × 90 = 9,000 ns
- Speed-up = 9,000 ÷ 5,304 = **1.7**

</details>

**7.** A pipeline has 4 stages of 40, 30, 60, 40 ns. Find the clock time, the time for 20 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage = **60 ns**
- Pipeline time = (k + n − 1) × clock = (4 + 20 − 1) × 60 = **1,380 ns**
- Without a pipeline: 20 × 170 = 3,400 ns
- Speed-up = 3,400 ÷ 1,380 = **2.46**

</details>

**8.** A pipeline has 7 stages of 60, 30, 50, 50, 50, 20, 20 ns and a latch delay of 5 ns. Find the clock time, the time for 1000 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **65 ns**
- Pipeline time = (k + n − 1) × clock = (7 + 1000 − 1) × 65 = **65,390 ns**
- Without a pipeline: 1000 × 280 = 280,000 ns
- Speed-up = 280,000 ÷ 65,390 = **4.28**

</details>

**9.** A pipeline has 5 stages of 30, 30, 20, 25, 60 ns and a latch delay of 2 ns. Find the clock time, the time for 20 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **62 ns**
- Pipeline time = (k + n − 1) × clock = (5 + 20 − 1) × 62 = **1,488 ns**
- Without a pipeline: 20 × 165 = 3,300 ns
- Speed-up = 3,300 ÷ 1,488 = **2.22**

</details>

**10.** A pipeline has 5 stages of 60, 20, 40, 20, 25 ns and a latch delay of 2 ns. Find the clock time, the time for 100 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **62 ns**
- Pipeline time = (k + n − 1) × clock = (5 + 100 − 1) × 62 = **6,448 ns**
- Without a pipeline: 100 × 165 = 16,500 ns
- Speed-up = 16,500 ÷ 6,448 = **2.56**

</details>

**11.** A pipeline has 4 stages of 20, 20, 25, 60 ns and a latch delay of 2 ns. Find the clock time, the time for 500 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **62 ns**
- Pipeline time = (k + n − 1) × clock = (4 + 500 − 1) × 62 = **31,186 ns**
- Without a pipeline: 500 × 125 = 62,500 ns
- Speed-up = 62,500 ÷ 31,186 = **2**

</details>

**12.** A pipeline has 3 stages of 30, 25, 40 ns. Find the clock time, the time for 200 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage = **40 ns**
- Pipeline time = (k + n − 1) × clock = (3 + 200 − 1) × 40 = **8,080 ns**
- Without a pipeline: 200 × 95 = 19,000 ns
- Speed-up = 19,000 ÷ 8,080 = **2.35**

</details>

**13.** A pipeline has 4 stages of 20, 40, 20, 50 ns and a latch delay of 5 ns. Find the clock time, the time for 200 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **55 ns**
- Pipeline time = (k + n − 1) × clock = (4 + 200 − 1) × 55 = **11,165 ns**
- Without a pipeline: 200 × 130 = 26,000 ns
- Speed-up = 26,000 ÷ 11,165 = **2.33**

</details>

**14.** A pipeline has 8 stages of 30, 40, 40, 25, 50, 30, 50, 50 ns and a latch delay of 5 ns. Find the clock time, the time for 50 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **55 ns**
- Pipeline time = (k + n − 1) × clock = (8 + 50 − 1) × 55 = **3,135 ns**
- Without a pipeline: 50 × 315 = 15,750 ns
- Speed-up = 15,750 ÷ 3,135 = **5.02**

</details>

**15.** A pipeline has 4 stages of 40, 40, 50, 60 ns and a latch delay of 2 ns. Find the clock time, the time for 20 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **62 ns**
- Pipeline time = (k + n − 1) × clock = (4 + 20 − 1) × 62 = **1,426 ns**
- Without a pipeline: 20 × 190 = 3,800 ns
- Speed-up = 3,800 ÷ 1,426 = **2.66**

</details>

**16.** A pipeline has 4 stages of 50, 25, 50, 60 ns and a latch delay of 2 ns. Find the clock time, the time for 1000 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **62 ns**
- Pipeline time = (k + n − 1) × clock = (4 + 1000 − 1) × 62 = **62,186 ns**
- Without a pipeline: 1000 × 185 = 185,000 ns
- Speed-up = 185,000 ÷ 62,186 = **2.97**

</details>

**17.** A pipeline has 8 stages of 25, 50, 25, 20, 40, 20, 20, 20 ns and a latch delay of 5 ns. Find the clock time, the time for 50 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **55 ns**
- Pipeline time = (k + n − 1) × clock = (8 + 50 − 1) × 55 = **3,135 ns**
- Without a pipeline: 50 × 220 = 11,000 ns
- Speed-up = 11,000 ÷ 3,135 = **3.51**

</details>

**18.** A pipeline has 4 stages of 30, 40, 25, 40 ns and a latch delay of 2 ns. Find the clock time, the time for 1000 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **42 ns**
- Pipeline time = (k + n − 1) × clock = (4 + 1000 − 1) × 42 = **42,126 ns**
- Without a pipeline: 1000 × 135 = 135,000 ns
- Speed-up = 135,000 ÷ 42,126 = **3.2**

</details>

**19.** A pipeline has 3 stages of 40, 25, 30 ns and a latch delay of 2 ns. Find the clock time, the time for 50 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **42 ns**
- Pipeline time = (k + n − 1) × clock = (3 + 50 − 1) × 42 = **2,184 ns**
- Without a pipeline: 50 × 95 = 4,750 ns
- Speed-up = 4,750 ÷ 2,184 = **2.17**

</details>

**20.** A pipeline has 3 stages of 50, 25, 25 ns and a latch delay of 5 ns. Find the clock time, the time for 500 tasks, and the speed-up.

<details><summary>Show the working</summary>

- Clock = slowest stage + latch = **55 ns**
- Pipeline time = (k + n − 1) × clock = (3 + 500 − 1) × 55 = **27,610 ns**
- Without a pipeline: 500 × 100 = 50,000 ns
- Speed-up = 50,000 ÷ 27,610 = **1.81**

</details>

### Branch stalls

Extra clocks per instruction = branch share × taken share × penalty.

**1.** A 6-stage pipeline has an ideal CPI of 1. 30% of instructions are branches, 40% of the branches are taken, and each taken branch costs 2 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.3 × 0.4 × 2 = 0.24
- CPI = 1 + 0.24 = **1.24**
- Speed-up = stages ÷ CPI = 6 ÷ 1.24 = **4.84**

</details>

**2.** An 8-stage pipeline has an ideal CPI of 1. 25% of instructions are branches, 50% of the branches are taken, and each taken branch costs 2 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.25 × 0.5 × 2 = 0.25
- CPI = 1 + 0.25 = **1.25**
- Speed-up = stages ÷ CPI = 8 ÷ 1.25 = **6.4**

</details>

**3.** A 6-stage pipeline has an ideal CPI of 1. 25% of instructions are branches, 20% of the branches are taken, and each taken branch costs 3 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.25 × 0.2 × 3 = 0.15
- CPI = 1 + 0.15 = **1.15**
- Speed-up = stages ÷ CPI = 6 ÷ 1.15 = **5.22**

</details>

**4.** A 4-stage pipeline has an ideal CPI of 1. 25% of instructions are branches, 60% of the branches are taken, and each taken branch costs 3 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.25 × 0.6 × 3 = 0.45
- CPI = 1 + 0.45 = **1.45**
- Speed-up = stages ÷ CPI = 4 ÷ 1.45 = **2.76**

</details>

**5.** A 6-stage pipeline has an ideal CPI of 1. 30% of instructions are branches, 50% of the branches are taken, and each taken branch costs 4 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.3 × 0.5 × 4 = 0.6
- CPI = 1 + 0.6 = **1.6**
- Speed-up = stages ÷ CPI = 6 ÷ 1.6 = **3.75**

</details>

**6.** A 4-stage pipeline has an ideal CPI of 1. 30% of instructions are branches, 20% of the branches are taken, and each taken branch costs 2 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.3 × 0.2 × 2 = 0.12
- CPI = 1 + 0.12 = **1.12**
- Speed-up = stages ÷ CPI = 4 ÷ 1.12 = **3.57**

</details>

**7.** A 4-stage pipeline has an ideal CPI of 1. 20% of instructions are branches, 40% of the branches are taken, and each taken branch costs 3 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.2 × 0.4 × 3 = 0.24
- CPI = 1 + 0.24 = **1.24**
- Speed-up = stages ÷ CPI = 4 ÷ 1.24 = **3.23**

</details>

**8.** A 5-stage pipeline has an ideal CPI of 1. 20% of instructions are branches, 50% of the branches are taken, and each taken branch costs 1 clock. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.2 × 0.5 × 1 = 0.1
- CPI = 1 + 0.1 = **1.1**
- Speed-up = stages ÷ CPI = 5 ÷ 1.1 = **4.55**

</details>

**9.** A 4-stage pipeline has an ideal CPI of 1. 30% of instructions are branches, 50% of the branches are taken, and each taken branch costs 3 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.3 × 0.5 × 3 = 0.45
- CPI = 1 + 0.45 = **1.45**
- Speed-up = stages ÷ CPI = 4 ÷ 1.45 = **2.76**

</details>

**10.** An 8-stage pipeline has an ideal CPI of 1. 20% of instructions are branches, 60% of the branches are taken, and each taken branch costs 3 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.2 × 0.6 × 3 = 0.36
- CPI = 1 + 0.36 = **1.36**
- Speed-up = stages ÷ CPI = 8 ÷ 1.36 = **5.88**

</details>

**11.** A 6-stage pipeline has an ideal CPI of 1. 15% of instructions are branches, 20% of the branches are taken, and each taken branch costs 1 clock. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.15 × 0.2 × 1 = 0.03
- CPI = 1 + 0.03 = **1.03**
- Speed-up = stages ÷ CPI = 6 ÷ 1.03 = **5.83**

</details>

**12.** A 5-stage pipeline has an ideal CPI of 1. 30% of instructions are branches, 20% of the branches are taken, and each taken branch costs 1 clock. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.3 × 0.2 × 1 = 0.06
- CPI = 1 + 0.06 = **1.06**
- Speed-up = stages ÷ CPI = 5 ÷ 1.06 = **4.72**

</details>

**13.** A 4-stage pipeline has an ideal CPI of 1. 10% of instructions are branches, 50% of the branches are taken, and each taken branch costs 1 clock. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.1 × 0.5 × 1 = 0.05
- CPI = 1 + 0.05 = **1.05**
- Speed-up = stages ÷ CPI = 4 ÷ 1.05 = **3.81**

</details>

**14.** A 6-stage pipeline has an ideal CPI of 1. 10% of instructions are branches, 50% of the branches are taken, and each taken branch costs 4 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.1 × 0.5 × 4 = 0.2
- CPI = 1 + 0.2 = **1.2**
- Speed-up = stages ÷ CPI = 6 ÷ 1.2 = **5**

</details>

**15.** An 8-stage pipeline has an ideal CPI of 1. 15% of instructions are branches, 60% of the branches are taken, and each taken branch costs 2 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.15 × 0.6 × 2 = 0.18
- CPI = 1 + 0.18 = **1.18**
- Speed-up = stages ÷ CPI = 8 ÷ 1.18 = **6.78**

</details>

**16.** An 8-stage pipeline has an ideal CPI of 1. 30% of instructions are branches, 50% of the branches are taken, and each taken branch costs 4 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.3 × 0.5 × 4 = 0.6
- CPI = 1 + 0.6 = **1.6**
- Speed-up = stages ÷ CPI = 8 ÷ 1.6 = **5**

</details>

**17.** A 4-stage pipeline has an ideal CPI of 1. 20% of instructions are branches, 20% of the branches are taken, and each taken branch costs 4 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.2 × 0.2 × 4 = 0.16
- CPI = 1 + 0.16 = **1.16**
- Speed-up = stages ÷ CPI = 4 ÷ 1.16 = **3.45**

</details>

**18.** A 6-stage pipeline has an ideal CPI of 1. 25% of instructions are branches, 60% of the branches are taken, and each taken branch costs 4 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.25 × 0.6 × 4 = 0.6
- CPI = 1 + 0.6 = **1.6**
- Speed-up = stages ÷ CPI = 6 ÷ 1.6 = **3.75**

</details>

**19.** An 8-stage pipeline has an ideal CPI of 1. 10% of instructions are branches, 20% of the branches are taken, and each taken branch costs 2 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.1 × 0.2 × 2 = 0.04
- CPI = 1 + 0.04 = **1.04**
- Speed-up = stages ÷ CPI = 8 ÷ 1.04 = **7.69**

</details>

**20.** An 8-stage pipeline has an ideal CPI of 1. 20% of instructions are branches, 60% of the branches are taken, and each taken branch costs 2 clocks. Find the real CPI and the speed-up over a machine without a pipeline.

<details><summary>Show the working</summary>

- Stalls per instruction = 0.2 × 0.6 × 2 = 0.24
- CPI = 1 + 0.24 = **1.24**
- Speed-up = stages ÷ CPI = 8 ÷ 1.24 = **6.45**

</details>

## Remember

### Parallel processing

**Flynn's classes**

| | One data stream | Many data streams |
|---|---|---|
| **One instruction stream** | SISD: classic computer | SIMD: vector and array processors, GPU style |
| **Many instruction streams** | MISD: rare | MIMD: multicore, clusters |

**Amdahl's law:** speedup = 1/((1 − f) + f/s). If 80% of the work is made 4 times faster: 1/(0.2 + 0.2) = **2.5**.

### Pipelining

**Start here.** In a laundry, start the second wash while the first load dries. Each load takes the same time, but loads *finish* more often. Pipelining raises throughput, not the speed of one instruction.

| Clock | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| I1 | IF | ID | EX | MEM | WB | | |
| I2 | | IF | ID | EX | MEM | WB | |
| I3 | | | IF | ID | EX | MEM | WB |

> Time for n tasks in k stages = (k + n − 1) × t, where t = slowest stage + latch delay

The speedup nears **k** for large n if the stages are equal.

**Worked example.** Stages of 60, 50, 90 and 80 ns, latch 10 ns, 1,000 tasks. The clock is 100 ns. Pipelined: 1003 × 100 = 100,300 ns. Not pipelined: 1000 × 280 = 280,000 ns. Speedup = **2.79**.

**Arithmetic pipeline** for floating-point addition: compare exponents → align → add → normalise.

#### Hazards

| Hazard | Example | Cure |
|---|---|---|
| Structural | Two stages need memory at once | Separate instruction and data caches |
| Data, RAW | ADD R1…; then SUB uses R1 | Forwarding, stall |
| Data, WAR and WAW | Only when order can change | Register renaming |
| Control | A branch | Prediction, delayed branch |

**Load-use trap.** Even with forwarding, an instruction that uses a value loaded just before it must wait **one** cycle in the 5-stage pipeline.

**CPI with stalls** = 1 + stalls per instruction. With 20% branches, 30% of them wrongly predicted and a penalty of 3: 1 + 0.2 × 0.3 × 3 = **1.18**.

**Expert note.** *Superscalar* issues several instructions in one clock, chosen by hardware. *VLIW* leaves the choice to the compiler. *Superpipelining* uses more and shorter stages.

### Vector and array processors

**Start here.** To add two lists of 100 numbers, a normal CPU fetches and decodes the loop 100 times. A **vector** instruction says it once: C(1:100) = A(1:100) + B(1:100).

- The vector operands stream through a pipeline. **Memory interleaving** supplies one word per clock.
- **Attached array processor:** a helper unit for a host computer.
- **SIMD array processor:** many processing elements do the same step on different data under one control unit. *Masking* switches some of them off.

| | Vector processor | SIMD array |
|---|---|---|
| Parallel in | Time (pipeline) | Space (many units) |

**Speed units:** MIPS (million instructions per second), FLOPS (floating-point operations per second).

## Recall

**A 5-stage pipeline runs 100 instructions with no stalls. How many clocks are needed?**

**104**.

---

**60% of a program is made 3 times faster. Find the speedup.**

**1.67**. 1/(0.4 + 0.2).

---

Which hazard does register renaming **not** remove?

**RAW**, the true dependency.
