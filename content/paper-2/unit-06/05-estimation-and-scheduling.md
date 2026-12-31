# Estimation and scheduling

How big, how long, how much: LOC, function points, COCOMO, risk, project timeline

## Start

### The idea in one minute

"How long will it take to paint the house?" You count rooms, remember the last job and add some days for rain. Software estimation does the same.

### Words you need first

| Word | Meaning |
|---|---|
| **LOC** | lines of code |
| **Function point** | a measure of what the user gets |
| **Effort** | person-months |
| **Milestone** | an important date |
| **Critical path** | the chain that fixes the end date |

### The whole picture

```mermaid
flowchart LR
N0["Size"]
N1["Effort"]
N2["Time"]
N3["People"]
N4["Cost"]
N5["Schedule"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
```

### Software sizing

First find how big it is; everything else depends on it.

**Disadvantages and limits**

- Wrong size, wrong everything

### LOC-based estimation

Count expected lines, divide by productivity.

**Example:** 12,000 lines at 400 a month: 30 person-months.

**Advantages**

- Easy to count afterwards

**Disadvantages and limits**

- Depends on the language
- Hard to know before writing

### Function-point estimation

Count inputs, outputs, inquiries, files and interfaces with weights: FP = count × (0.65 + 0.01 × ΣF).

**Example:** Count 200, ΣF 35: 200 × 1.00 = 200 FP.

**Advantages**

- Possible early, independent of the language

**Disadvantages and limits**

- Weights are partly opinion

### Estimating cost and effort

Expert opinion, comparison with old projects, breaking into parts, or formulas.

**Where it is used**

- Offers to customers, budgets

> **Common mistake:** Use at least two methods and compare.

### COCOMO

A formula from size: effort = a × KLOC^b. Kinds: organic (small, known), semi-detached, embedded (strict limits).

```mermaid
flowchart LR
N0["Size in KLOC"]
N1["Effort"]
N2["Time"]
N3["People"]
N0 --> N1
N1 --> N2
N2 --> N3
```

**Example:** Organic, 10 KLOC: 2.4 × 10^1.05 ≈ 27 person-months.

**Advantages**

- Quick

**Disadvantages and limits**

- Only as good as the size estimate

### Project scheduling

Divide into tasks, find the order, give people and dates.

**Advantages**

- Delays are seen early

**Disadvantages and limits**

- Must be updated all the time

### Staffing

People needed change over time: few, many, few.

**Disadvantages and limits**

- New people need teaching, which takes time from the others

> **Common mistake:** Brooks: adding people to a late project makes it later.

### Time-line charts

A Gantt chart shows tasks as bars on a calendar.

**Advantages**

- Everyone understands it

**Disadvantages and limits**

- Links between tasks are not easy to see

## Lesson

### First walk-through

Before starting we must guess **size, effort, time and cost**.

- **LOC:** lines of code. Easy to count, but depends on the language and is known only later.
- **Function points (FP):** count what the user gets: inputs, outputs, inquiries, internal files and external interfaces. Does not depend on the language. FP = UFP × (0.65 + 0.01 × ΣFi), where UFP is the weighted count and ΣFi adds 14 scores from 0 to 5.

**Worked example.** UFP = 200, ΣFi = 35: FP = 200 × (0.65 + 0.35) = 200.

**COCOMO (Boehm)** finds effort from size in thousands of lines (KLOC): **Effort = a × (KLOC)^b** person-months, **Time = 2.5 × (Effort)^c** months.

- **Organic** (small, familiar team): a = 2.4, b = 1.05, c = 0.38
- **Semi-detached** (medium): a = 3.0, b = 1.12, c = 0.35
- **Embedded** (tight limits): a = 3.6, b = 1.20, c = 0.32

**Worked example.** Organic, 10 KLOC: 2.4 × 10^1.05 = 2.4 × 11.22 ≈ 26.9 person-months. Time = 2.5 × 26.9^0.38 ≈ 8.7 months. Average team ≈ 3 people.

**Scheduling:** a **Gantt chart** shows tasks as bars on a calendar. **PERT/CPM** shows which tasks depend on others, and the critical path.

**Risk:** something that may go wrong. Steps: identify, estimate, plan, watch. **Risk exposure = probability × loss.** The plan is called **RMMM**: mitigation, monitoring, management.

**Worked example.** A 30% chance of losing ₹2,00,000: exposure = ₹60,000.

**Brooks's law:** adding people to a late project makes it later.

**Exam tip.** Basic COCOMO uses only size. Intermediate adds 15 cost drivers. Detailed applies them to each phase.

**Quick check.** Which size measure does not depend on the programming language?

<details>
<summary>Show the answer</summary>

Function points.

</details>

### Size-oriented metrics

Divide a measure by the size of the software (in KLOC), so that projects can be compared.

**Worked example.** Project A: 20 KLOC, 40 errors, 10 person-months, ₹8 lakh.

- Errors per KLOC: 40/20 = **2**
- KLOC per person-month: 20/10 = **2**
- Cost per KLOC: 8/20 = **₹0.4 lakh**

**Weak point:** they depend on the programming language, because one line of Python may do the work of five lines of C. **Function-oriented metrics** divide by function points instead, which do not depend on the language.

### Function points, worked

| Item | Count | Average weight | Total |
|---|---|---|---|
| External inputs | 10 | 4 | 40 |
| External outputs | 5 | 5 | 25 |
| Inquiries | 4 | 4 | 16 |
| Internal files | 3 | 10 | 30 |
| External interfaces | 2 | 7 | 14 |

UFP = 125. If the 14 scores add up to 40: FP = 125 × (0.65 + 0.40) = **131.25**.

If one person finishes 10 FP a month, the effort is about 13 person-months.

### LOC-based estimation, worked

Guess three sizes for each part: optimistic a, likely m, pessimistic b. **Expected = (a + 4m + b)/6.**

**Worked example.** a = 4600, m = 6900, b = 8600: (4600 + 27,600 + 8600)/6 = **6800 lines**.

With 620 lines per person-month it needs about 11 person-months. At ₹80,000 a month, that is about ₹8.8 lakh.

### COCOMO in detail

**Three modes:** organic (2 to 50 KLOC, small and familiar), semi-detached (50 to 300, mixed), embedded (tight hardware and rules).

```mermaid
flowchart LR
  R["COCOMO modes"] --> N0["Organic: small, known work"]
  R --> N1["Semi-detached: mixed"]
  R --> N2["Embedded: tight limits"]
```

**Worked example.** Semi-detached, 100 KLOC: effort = 3.0 × 100^1.12 = 3.0 × 173.8 ≈ 521 person-months. Time = 2.5 × 521^0.35 ≈ 22.3 months. Team ≈ 23 people.

**Intermediate:** multiply by the **effort adjustment factor (EAF)** from 15 cost drivers, such as reliability needed and staff skill. **COCOMO II** is the newer version, with application composition, early design and post-architecture stages.

### COCOMO with a schedule limit, worked

**Worked example.** Size 40 KLOC. Simplified numbers: effort = 3 × KLOC, time = 2.5 × √effort.

1. Effort = 120 person-months.
2. With 10% spare: 132.
3. Time from 120: 2.5 × 10.95 ≈ **27.4 months**.
4. Average team = 120/27.4 ≈ 4.4 people.
5. If only 3 people may work: 132/3 = **44 months**.
6. Cost at ₹80,000 a person-month: 132 × 80,000 = ₹1.056 crore.

**Hours:** = 1200 person-hours with 5 people at 8 hours a day: 1200/40 = 30 days.

### Other estimation models

**Putnam (software equation)** links size, effort and time. Shortening the time raises the effort very steeply. **Halstead** counts operators and operands: with n₁, n₂ different ones and N₁, N₂ in total, **length** N = N₁ + N₂, **vocabulary** n = n₁ + n₂, **volume** V = N log₂ n.

**Worked example.** N = 50, n = 16: V = 50 × 4 = 200.

**Expert judgement (Delphi):** experts guess alone, compare and guess again. **Decomposition:** split and add up.

### Cost and team-size questions, worked

**Worked example.** 24,000 LOC at 600 LOC per person-month = 40 person-months. With 5 developers: 8 months. At ₹60,000 each per month: 40 × 60,000 = **₹24 lakh**.

**Worked example.** 240 FP at 6 FP per person-month = 40 person-months. A team of 4 needs **10 months**.

**Worked example.** FP to LOC: 200 FP × 50 LOC per FP = 10,000 LOC = 10 KLOC. Put 10 in COCOMO.

**Always:** effort = size ÷ productivity; time = effort ÷ people; cost = effort × monthly rate.

### Scheduling, staffing and timeline charts

| Task | W1 | W2 | W3 | W4 | W5 |
|---|---|---|---|---|---|
| Needs | ■ | ■ | | | |
| Design | | ■ | ■ | | |
| Code | | | ■ | ■ | |
| Test | | | | ■ | ■ |

This is a **timeline (Gantt) chart**: easy to read, but it does not clearly show which task waits for which. **PERT** shows that.

**40-20-40 rule:** about 40% of the effort for analysis and design, 20% for code and 40% for testing. Staff numbers rise, peak near delivery and fall (**Rayleigh curve**).

### Earned value

- **PV** planned value: work that should be done by now.
- **EV** earned value: work actually done.
- **AC** actual cost.

**SPI = EV/PV** and **CPI = EV/AC**. Below 1 is bad.

**Worked example.** PV ₹100, EV ₹80, AC ₹90 (thousands): SPI = 0.8 (late), CPI = 0.89 (over the budget).

## Examples

### Function points

Multiply the counts by the weights, add them, then multiply by the adjustment.

**1.** A project has 13 inputs, 13 outputs, 22 inquiries, 7 internal files and 2 external interfaces, all of average weight. The 14 factors add up to 30. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 13×4 + 13×5 + 22×4 + 7×10 + 2×7 = 289
- Adjustment = 0.65 + 0.01 × 30 = 0.95
- 289 × 0.95 = **274.55**

</details>

**2.** A project has 23 inputs, 10 outputs, 14 inquiries, 2 internal files and 4 external interfaces, all of average weight. The 14 factors add up to 46. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 23×4 + 10×5 + 14×4 + 2×10 + 4×7 = 246
- Adjustment = 0.65 + 0.01 × 46 = 1.11
- 246 × 1.11 = **273.06**

</details>

**3.** A project has 24 inputs, 39 outputs, 25 inquiries, 8 internal files and 3 external interfaces, all of average weight. The 14 factors add up to 38. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 24×4 + 39×5 + 25×4 + 8×10 + 3×7 = 492
- Adjustment = 0.65 + 0.01 × 38 = 1.03
- 492 × 1.03 = **506.76**

</details>

**4.** A project has 26 inputs, 9 outputs, 4 inquiries, 2 internal files and 8 external interfaces, all of average weight. The 14 factors add up to 22. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 26×4 + 9×5 + 4×4 + 2×10 + 8×7 = 241
- Adjustment = 0.65 + 0.01 × 22 = 0.87
- 241 × 0.87 = **209.67**

</details>

**5.** A project has 30 inputs, 13 outputs, 17 inquiries, 11 internal files and 4 external interfaces, all of average weight. The 14 factors add up to 49. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 30×4 + 13×5 + 17×4 + 11×10 + 4×7 = 391
- Adjustment = 0.65 + 0.01 × 49 = 1.14
- 391 × 1.14 = **445.74**

</details>

**6.** A project has 19 inputs, 29 outputs, 15 inquiries, 12 internal files and 6 external interfaces, all of average weight. The 14 factors add up to 48. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 19×4 + 29×5 + 15×4 + 12×10 + 6×7 = 443
- Adjustment = 0.65 + 0.01 × 48 = 1.13
- 443 × 1.13 = **500.59**

</details>

**7.** A project has 33 inputs, 35 outputs, 14 inquiries, 9 internal files and 3 external interfaces, all of average weight. The 14 factors add up to 41. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 33×4 + 35×5 + 14×4 + 9×10 + 3×7 = 474
- Adjustment = 0.65 + 0.01 × 41 = 1.06
- 474 × 1.06 = **502.44**

</details>

**8.** A project has 11 inputs, 20 outputs, 8 inquiries, 2 internal files and 3 external interfaces, all of average weight. The 14 factors add up to 41. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 11×4 + 20×5 + 8×4 + 2×10 + 3×7 = 217
- Adjustment = 0.65 + 0.01 × 41 = 1.06
- 217 × 1.06 = **230.02**

</details>

**9.** A project has 33 inputs, 28 outputs, 18 inquiries, 4 internal files and 7 external interfaces, all of average weight. The 14 factors add up to 40. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 33×4 + 28×5 + 18×4 + 4×10 + 7×7 = 433
- Adjustment = 0.65 + 0.01 × 40 = 1.05
- 433 × 1.05 = **454.65**

</details>

**10.** A project has 6 inputs, 13 outputs, 14 inquiries, 8 internal files and 5 external interfaces, all of average weight. The 14 factors add up to 24. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 6×4 + 13×5 + 14×4 + 8×10 + 5×7 = 260
- Adjustment = 0.65 + 0.01 × 24 = 0.89
- 260 × 0.89 = **231.4**

</details>

**11.** A project has 9 inputs, 13 outputs, 17 inquiries, 12 internal files and 5 external interfaces, all of average weight. The 14 factors add up to 49. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 9×4 + 13×5 + 17×4 + 12×10 + 5×7 = 324
- Adjustment = 0.65 + 0.01 × 49 = 1.14
- 324 × 1.14 = **369.36**

</details>

**12.** A project has 26 inputs, 39 outputs, 18 inquiries, 3 internal files and 2 external interfaces, all of average weight. The 14 factors add up to 39. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 26×4 + 39×5 + 18×4 + 3×10 + 2×7 = 415
- Adjustment = 0.65 + 0.01 × 39 = 1.04
- 415 × 1.04 = **431.6**

</details>

**13.** A project has 10 inputs, 36 outputs, 16 inquiries, 9 internal files and 3 external interfaces, all of average weight. The 14 factors add up to 51. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 10×4 + 36×5 + 16×4 + 9×10 + 3×7 = 395
- Adjustment = 0.65 + 0.01 × 51 = 1.16
- 395 × 1.16 = **458.2**

</details>

**14.** A project has 37 inputs, 38 outputs, 17 inquiries, 2 internal files and 5 external interfaces, all of average weight. The 14 factors add up to 35. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 37×4 + 38×5 + 17×4 + 2×10 + 5×7 = 461
- Adjustment = 0.65 + 0.01 × 35 = 1
- 461 × 1 = **461**

</details>

**15.** A project has 13 inputs, 32 outputs, 6 inquiries, 7 internal files and 5 external interfaces, all of average weight. The 14 factors add up to 58. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 13×4 + 32×5 + 6×4 + 7×10 + 5×7 = 341
- Adjustment = 0.65 + 0.01 × 58 = 1.23
- 341 × 1.23 = **419.43**

</details>

**16.** A project has 40 inputs, 17 outputs, 19 inquiries, 5 internal files and 8 external interfaces, all of average weight. The 14 factors add up to 43. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 40×4 + 17×5 + 19×4 + 5×10 + 8×7 = 427
- Adjustment = 0.65 + 0.01 × 43 = 1.08
- 427 × 1.08 = **461.16**

</details>

**17.** A project has 37 inputs, 20 outputs, 16 inquiries, 11 internal files and 5 external interfaces, all of average weight. The 14 factors add up to 22. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 37×4 + 20×5 + 16×4 + 11×10 + 5×7 = 457
- Adjustment = 0.65 + 0.01 × 22 = 0.87
- 457 × 0.87 = **397.59**

</details>

**18.** A project has 18 inputs, 36 outputs, 15 inquiries, 8 internal files and 4 external interfaces, all of average weight. The 14 factors add up to 27. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 18×4 + 36×5 + 15×4 + 8×10 + 4×7 = 420
- Adjustment = 0.65 + 0.01 × 27 = 0.92
- 420 × 0.92 = **386.4**

</details>

**19.** A project has 14 inputs, 13 outputs, 4 inquiries, 2 internal files and 1 external interfaces, all of average weight. The 14 factors add up to 20. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 14×4 + 13×5 + 4×4 + 2×10 + 1×7 = 164
- Adjustment = 0.65 + 0.01 × 20 = 0.85
- 164 × 0.85 = **139.4**

</details>

**20.** A project has 37 inputs, 36 outputs, 17 inquiries, 2 internal files and 3 external interfaces, all of average weight. The 14 factors add up to 53. Find the function points.

<details><summary>Show the working</summary>

- Average weights: 4, 5, 4, 10, 7
- 37×4 + 36×5 + 17×4 + 2×10 + 3×7 = 437
- Adjustment = 0.65 + 0.01 × 53 = 1.18
- 437 × 1.18 = **515.66**

</details>

### Basic COCOMO

Constants (a, b, d): organic 2.4, 1.05, 0.38; semi-detached 3.0, 1.12, 0.35; embedded 3.6, 1.20, 0.32.

**1.** Use basic COCOMO for a semi-detached project of 25 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.0 × 25 to the power 1.12 = **110.4 person-months**
- Time = 2.5 × 110.4 to the power 0.35 = **13 months**
- People = 110.4 ÷ 13 = about 8.5

</details>

**2.** Use basic COCOMO for an embedded project of 250 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.6 × 250 to the power 1.2 = **2,715.4 person-months**
- Time = 2.5 × 2,715.4 to the power 0.32 = **31.4 months**
- People = 2,715.4 ÷ 31.4 = about 86.5

</details>

**3.** Use basic COCOMO for an organic project of 250 KLOC.

<details><summary>Show the working</summary>

- Effort = 2.4 × 250 to the power 1.05 = **790.8 person-months**
- Time = 2.5 × 790.8 to the power 0.38 = **31.6 months**
- People = 790.8 ÷ 31.6 = about 25.1

</details>

**4.** Use basic COCOMO for a semi-detached project of 80 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.0 × 80 to the power 1.12 = **406.1 person-months**
- Time = 2.5 × 406.1 to the power 0.35 = **20.5 months**
- People = 406.1 ÷ 20.5 = about 19.8

</details>

**5.** Use basic COCOMO for a semi-detached project of 20 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.0 × 20 to the power 1.12 = **86 person-months**
- Time = 2.5 × 86 to the power 0.35 = **11.9 months**
- People = 86 ÷ 11.9 = about 7.2

</details>

**6.** Use basic COCOMO for an organic project of 120 KLOC.

<details><summary>Show the working</summary>

- Effort = 2.4 × 120 to the power 1.05 = **365.9 person-months**
- Time = 2.5 × 365.9 to the power 0.38 = **23.6 months**
- People = 365.9 ÷ 23.6 = about 15.5

</details>

**7.** Use basic COCOMO for a semi-detached project of 200 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.0 × 200 to the power 1.12 = **1,133.1 person-months**
- Time = 2.5 × 1,133.1 to the power 0.35 = **29.3 months**
- People = 1,133.1 ÷ 29.3 = about 38.7

</details>

**8.** Use basic COCOMO for a semi-detached project of 120 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.0 × 120 to the power 1.12 = **639.4 person-months**
- Time = 2.5 × 639.4 to the power 0.35 = **24 months**
- People = 639.4 ÷ 24 = about 26.7

</details>

**9.** Use basic COCOMO for an organic project of 40 KLOC.

<details><summary>Show the working</summary>

- Effort = 2.4 × 40 to the power 1.05 = **115.4 person-months**
- Time = 2.5 × 115.4 to the power 0.38 = **15.2 months**
- People = 115.4 ÷ 15.2 = about 7.6

</details>

**10.** Use basic COCOMO for an organic project of 400 KLOC.

<details><summary>Show the working</summary>

- Effort = 2.4 × 400 to the power 1.05 = **1,295.3 person-months**
- Time = 2.5 × 1,295.3 to the power 0.38 = **38.1 months**
- People = 1,295.3 ÷ 38.1 = about 34

</details>

**11.** Use basic COCOMO for an embedded project of 80 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.6 × 80 to the power 1.2 = **691.8 person-months**
- Time = 2.5 × 691.8 to the power 0.32 = **20.3 months**
- People = 691.8 ÷ 20.3 = about 34.1

</details>

**12.** Use basic COCOMO for an organic project of 50 KLOC.

<details><summary>Show the working</summary>

- Effort = 2.4 × 50 to the power 1.05 = **145.9 person-months**
- Time = 2.5 × 145.9 to the power 0.38 = **16.6 months**
- People = 145.9 ÷ 16.6 = about 8.8

</details>

**13.** Use basic COCOMO for an organic project of 5 KLOC.

<details><summary>Show the working</summary>

- Effort = 2.4 × 5 to the power 1.05 = **13 person-months**
- Time = 2.5 × 13 to the power 0.38 = **6.6 months**
- People = 13 ÷ 6.6 = about 2

</details>

**14.** Use basic COCOMO for a semi-detached project of 150 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.0 × 150 to the power 1.12 = **821 person-months**
- Time = 2.5 × 821 to the power 0.35 = **26.2 months**
- People = 821 ÷ 26.2 = about 31.4

</details>

**15.** Use basic COCOMO for an embedded project of 40 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.6 × 40 to the power 1.2 = **301.1 person-months**
- Time = 2.5 × 301.1 to the power 0.32 = **15.5 months**
- People = 301.1 ÷ 15.5 = about 19.4

</details>

**16.** Use basic COCOMO for an organic project of 10 KLOC.

<details><summary>Show the working</summary>

- Effort = 2.4 × 10 to the power 1.05 = **26.9 person-months**
- Time = 2.5 × 26.9 to the power 0.38 = **8.7 months**
- People = 26.9 ÷ 8.7 = about 3.1

</details>

**17.** Use basic COCOMO for an embedded project of 200 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.6 × 200 to the power 1.2 = **2,077.5 person-months**
- Time = 2.5 × 2,077.5 to the power 0.32 = **28.8 months**
- People = 2,077.5 ÷ 28.8 = about 72.1

</details>

**18.** Use basic COCOMO for an organic project of 80 KLOC.

<details><summary>Show the working</summary>

- Effort = 2.4 × 80 to the power 1.05 = **239 person-months**
- Time = 2.5 × 239 to the power 0.38 = **20 months**
- People = 239 ÷ 20 = about 11.9

</details>

**19.** Use basic COCOMO for an embedded project of 150 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.6 × 150 to the power 1.2 = **1,471 person-months**
- Time = 2.5 × 1,471 to the power 0.32 = **25.8 months**
- People = 1,471 ÷ 25.8 = about 57

</details>

**20.** Use basic COCOMO for a semi-detached project of 40 KLOC.

<details><summary>Show the working</summary>

- Effort = 3.0 × 40 to the power 1.12 = **186.8 person-months**
- Time = 2.5 × 186.8 to the power 0.35 = **15.6 months**
- People = 186.8 ÷ 15.6 = about 12

</details>

### Critical path

Forward: take the largest finish before you. Backward: take the smallest start after you. Slack 0 means critical.

**1.** Tasks and days: A 5; B 1; C 5 (after B); D 1 (after B); E 6 (after B); F 3 (after E); G 9 (after E). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 5, B 1, C 6, D 2, E 7, F 10, G 16
- Latest finish: A 16, B 1, C 16, D 16, E 7, F 16, G 16
- Slack: A 11, B 0, C 10, D 14, E 0, F 6, G 0
- **B → E → G, 16 days**

</details>

**2.** Tasks and days: A 8; B 5 (after A); C 8 (after A and B); D 4 (after A and B); E 7 (after A and D); F 5 (after B and C). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 8, B 13, C 21, D 17, E 24, F 26
- Latest finish: A 8, B 13, C 21, D 19, E 26, F 26
- Slack: A 0, B 0, C 0, D 2, E 2, F 0
- **A → B → C → F, 26 days**

</details>

**3.** Tasks and days: A 1; B 6 (after A); C 1 (after A); D 6 (after A); E 7 (after D); F 8 (after D); G 9 (after D). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 1, B 7, C 2, D 7, E 14, F 15, G 16
- Latest finish: A 1, B 16, C 16, D 7, E 16, F 16, G 16
- Slack: A 0, B 9, C 14, D 0, E 2, F 1, G 0
- **A → D → G, 16 days**

</details>

**4.** Tasks and days: A 9; B 8 (after A); C 8 (after B); D 2 (after A); E 7 (after B and C); F 8 (after D); G 8 (after C and D). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 9, B 17, C 25, D 11, E 32, F 19, G 33
- Latest finish: A 9, B 17, C 25, D 25, E 33, F 33, G 33
- Slack: A 0, B 0, C 0, D 14, E 1, F 14, G 0
- **A → B → C → G, 33 days**

</details>

**5.** Tasks and days: A 7; B 1 (after A); C 8 (after A and B); D 9 (after A); E 5 (after B); F 7 (after C). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 7, B 8, C 16, D 16, E 13, F 23
- Latest finish: A 7, B 8, C 16, D 23, E 23, F 23
- Slack: A 0, B 0, C 0, D 7, E 10, F 0
- **A → B → C → F, 23 days**

</details>

**6.** Tasks and days: A 9; B 8 (after A); C 8 (after A and B); D 3 (after A and C); E 2 (after A); F 9 (after C and E). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 9, B 17, C 25, D 28, E 11, F 34
- Latest finish: A 9, B 17, C 25, D 34, E 25, F 34
- Slack: A 0, B 0, C 0, D 6, E 14, F 0
- **A → B → C → F, 34 days**

</details>

**7.** Tasks and days: A 6; B 4; C 4 (after A); D 6 (after B and C); E 3 (after B and C); F 2 (after D). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 6, B 4, C 10, D 16, E 13, F 18
- Latest finish: A 6, B 10, C 10, D 16, E 18, F 18
- Slack: A 0, B 6, C 0, D 0, E 5, F 0
- **A → C → D → F, 18 days**

</details>

**8.** Tasks and days: A 1; B 5 (after A); C 5 (after B); D 4 (after A); E 3 (after D); F 1 (after D and E). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 1, B 6, C 11, D 5, E 8, F 9
- Latest finish: A 1, B 6, C 11, D 7, E 10, F 11
- Slack: A 0, B 0, C 0, D 2, E 2, F 2
- **A → B → C, 11 days**

</details>

**9.** Tasks and days: A 6; B 7 (after A); C 7 (after A and B); D 5 (after C); E 3 (after A and C); F 3 (after C and D). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 6, B 13, C 20, D 25, E 23, F 28
- Latest finish: A 6, B 13, C 20, D 25, E 28, F 28
- Slack: A 0, B 0, C 0, D 0, E 5, F 0
- **A → B → C → D → F, 28 days**

</details>

**10.** Tasks and days: A 2; B 2 (after A); C 2 (after B); D 3 (after B and C); E 2 (after D); F 9 (after E); G 1 (after C and D). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 2, B 4, C 6, D 9, E 11, F 20, G 10
- Latest finish: A 2, B 4, C 6, D 9, E 11, F 20, G 20
- Slack: A 0, B 0, C 0, D 0, E 0, F 0, G 10
- **A → B → C → D → E → F, 20 days**

</details>

**11.** Tasks and days: A 7; B 7; C 4 (after A); D 9 (after C); E 7 (after B and C); F 3 (after D). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 7, B 7, C 11, D 20, E 18, F 23
- Latest finish: A 7, B 16, C 11, D 20, E 23, F 23
- Slack: A 0, B 9, C 0, D 0, E 5, F 0
- **A → C → D → F, 23 days**

</details>

**12.** Tasks and days: A 2; B 3 (after A); C 7 (after B); D 7 (after B); E 8 (after B); F 3 (after E); G 7 (after E). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 2, B 5, C 12, D 12, E 13, F 16, G 20
- Latest finish: A 2, B 5, C 20, D 20, E 13, F 20, G 20
- Slack: A 0, B 0, C 8, D 8, E 0, F 4, G 0
- **A → B → E → G, 20 days**

</details>

**13.** Tasks and days: A 1; B 4 (after A); C 9 (after A and B); D 2 (after A and B); E 2 (after C); F 4 (after D); G 2 (after D and E). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 1, B 5, C 14, D 7, E 16, F 11, G 18
- Latest finish: A 1, B 5, C 14, D 14, E 16, F 18, G 18
- Slack: A 0, B 0, C 0, D 7, E 0, F 7, G 0
- **A → B → C → E → G, 18 days**

</details>

**14.** Tasks and days: A 1; B 7; C 2 (after A); D 8 (after A and C); E 7 (after C); F 8 (after D and E). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 1, B 7, C 3, D 11, E 10, F 19
- Latest finish: A 1, B 19, C 3, D 11, E 11, F 19
- Slack: A 0, B 12, C 0, D 0, E 1, F 0
- **A → C → D → F, 19 days**

</details>

**15.** Tasks and days: A 5; B 6 (after A); C 3 (after A); D 7 (after A and B); E 7 (after B and D); F 9 (after D and E); G 2 (after D). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 5, B 11, C 8, D 18, E 25, F 34, G 20
- Latest finish: A 5, B 11, C 34, D 18, E 25, F 34, G 34
- Slack: A 0, B 0, C 26, D 0, E 0, F 0, G 14
- **A → B → D → E → F, 34 days**

</details>

**16.** Tasks and days: A 8; B 9 (after A); C 1 (after A and B); D 5 (after B and C); E 4 (after D); F 8 (after D). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 8, B 17, C 18, D 23, E 27, F 31
- Latest finish: A 8, B 17, C 18, D 23, E 31, F 31
- Slack: A 0, B 0, C 0, D 0, E 4, F 0
- **A → B → C → D → F, 31 days**

</details>

**17.** Tasks and days: A 1; B 6 (after A); C 9 (after A and B); D 4 (after A and C); E 9 (after A and B); F 8 (after D); G 3 (after C). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 1, B 7, C 16, D 20, E 16, F 28, G 19
- Latest finish: A 1, B 7, C 16, D 20, E 28, F 28, G 28
- Slack: A 0, B 0, C 0, D 0, E 12, F 0, G 9
- **A → B → C → D → F, 28 days**

</details>

**18.** Tasks and days: A 8; B 8; C 2 (after B); D 1 (after A and C); E 7 (after C and D); F 8 (after C and D); G 1 (after F). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 8, B 8, C 10, D 11, E 18, F 19, G 20
- Latest finish: A 10, B 8, C 10, D 11, E 20, F 19, G 20
- Slack: A 2, B 0, C 0, D 0, E 2, F 0, G 0
- **B → C → D → F → G, 20 days**

</details>

**19.** Tasks and days: A 6; B 2; C 9 (after A); D 5 (after B); E 1 (after A and C); F 3 (after E). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 6, B 2, C 15, D 7, E 16, F 19
- Latest finish: A 6, B 14, C 15, D 19, E 16, F 19
- Slack: A 0, B 12, C 0, D 12, E 0, F 0
- **A → C → E → F, 19 days**

</details>

**20.** Tasks and days: A 5; B 1; C 4 (after A); D 3 (after B); E 4 (after C); F 4 (after D). Find the critical path and the project time.

<details><summary>Show the working</summary>

- Earliest finish: A 5, B 1, C 9, D 4, E 13, F 8
- Latest finish: A 5, B 6, C 9, D 9, E 13, F 13
- Slack: A 0, B 5, C 0, D 5, E 0, F 5
- **A → C → E, 13 days**

</details>

## Remember

### Size

| | LOC | Function points |
|---|---|---|
| Counts | Lines | What the user gets |
| Language | Depends on it | **Independent** |
| Known | After coding | From requirements |

#### Function points

| | Simple | Average | Complex |
|---|---|---|---|
| External inputs | 3 | 4 | 6 |
| External outputs | 4 | 5 | 7 |
| Enquiries | 3 | 4 | 6 |
| Internal files | 7 | 10 | 15 |
| Interfaces | 5 | 7 | 10 |

> FP = total count × (0.65 + 0.01 × ΣFᵢ), with 14 factors of 0 to 5

The adjustment runs from 0.65 to 1.35.

**Worked example.** All average: 20 inputs, 10 outputs, 5 enquiries, 4 files, 2 interfaces; ΣF = 42. Count = 80 + 50 + 20 + 40 + 14 = 204. FP = 204 × 1.07 = **218.28**.

### Effort and cost

**Three-point estimate:** (optimistic + 4 × likely + pessimistic)/6. For 4,600, 6,900 and 8,600 lines: 6,800.

**Methods:** expert judgement, *Delphi* (experts answer alone, in rounds), analogy, decomposition, formulas.

#### COCOMO (Boehm, 1981)

> Effort E = a × KLOC^b person-months. Time D = 2.5 × E^d months. People = E/D.

| Mode | a | b | d | Project |
|---|---|---|---|---|
| Organic | 2.4 | 1.05 | 0.38 | Small team, familiar work |
| Semi-detached | 3.0 | 1.12 | 0.35 | Mixed |
| Embedded | 3.6 | 1.20 | 0.32 | Tight limits, hardware |

**Worked example.** Organic, 32 KLOC: E = 2.4 × 32^1.05 = **91** person-months; D = 2.5 × 91^0.38 = **14** months; people ≈ **6.5**.

| Form | Uses |
|---|---|
| Basic | Size only |
| Intermediate | Size and **15 cost drivers** |
| Detailed | Drivers for each phase and module |

**COCOMO II** (2000) fits modern work: application composition, early design, post-architecture stages; object points, FP or LOC.

**Putnam's model:** effort falls steeply if more time is allowed, as 1/t⁴. **Halstead:** with n₁, n₂ distinct and N₁, N₂ total operators and operands: vocabulary n = n₁ + n₂, length N = N₁ + N₂, **volume V = N log₂ n**.

### Scheduling

**Start here.** Split the work into tasks, find which must wait, give each a person and a date.

```mermaid
gantt
  dateFormat YYYY-MM-DD
  axisFormat %d %b
  section Plan
  Requirements :a, 2026-01-05, 10d
  section Build
  Design       :b, after a, 8d
  Code         :c, after b, 15d
  section Check
  Write tests  :d, after a, 12d
  Run tests    :e, after c, 7d
```

- A **timeline (Gantt) chart** shows time and overlap well, dependencies poorly. PERT and CPM show dependencies: see [Optimization](/content/paper-2/unit-01/08-optimization.md).
- **40-20-40 rule:** about 40% analysis and design, 20% code, 40% testing.
- **Staffing** follows the Rayleigh curve: few people at first, most in the middle, few at the end.

#### Earned value

| | Meaning | Example |
|---|---|---|
| PV (BCWS) | Planned value by today | 100 |
| EV (BCWP) | Value of the work done | 80 |
| AC (ACWP) | Money spent | 90 |

SPI = EV/PV = **0.8**: behind schedule. CPI = EV/AC = **0.89**: over budget. Below 1 is bad for both.

## Recall

**Unadjusted count 300, ΣF = 35. Find FP.**

**300**. The factor is 1.00.

---

**SPI = 1.1 and CPI = 0.9. What is the state of the project?**

**Ahead of schedule, over budget**.
