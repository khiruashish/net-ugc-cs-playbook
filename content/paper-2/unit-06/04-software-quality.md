# Software quality

Is it good? McCall’s factors, ISO 9126, reviews, CMM levels, reliability

## Start

### The idea in one minute

A pen of good quality writes smoothly, does not leak and lasts. Each is a separate quality. Software quality must also be divided into parts before it can be measured.

### Words you need first

| Word | Meaning |
|---|---|
| **Quality** | fits the need and has few faults |
| **Quality control** | find faults in the product |
| **Quality assurance** | make the process good |
| **Risk** | a possible trouble |
| **Reliability** | works without failing |

### The whole picture

```mermaid
flowchart LR
A[Quality assurance: good process] --> B[Product]
B --> C[Quality control: find defects]
C --> A
```

### McCall's quality factors

Eleven factors in three groups: using it (correct, reliable, efficient, safe, usable), changing it (maintainable, flexible, testable) and moving it (portable, reusable, interoperable).

**Advantages**

- Turns "good" into parts that can be discussed

**Disadvantages and limits**

- Several are judged by opinion

### ISO 9126 quality factors

Six: functionality, reliability, usability, efficiency, maintainability, portability.

**Where it is used**

- Comparing products before buying

> **Common mistake:** ISO 25010 has replaced it, but the syllabus still names ISO 9126.

### Quality control and quality assurance

Control checks the product, assurance checks the way of working.

**Picture it:** Tasting the cake, and keeping a clean kitchen with a good recipe.

**Advantages**

- Assurance prevents faults; control finds the rest

**Disadvantages and limits**

- Control alone is late and costly

### Risk management: the basics

Find, judge, plan. Risk exposure = probability × cost.

```mermaid
flowchart TD
N0["Find"]
N1["Judge chance and cost"]
N2["Plan"]
N3["Watch"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N0
```

**Example:** A 20% chance of losing ₹50,000: exposure ₹10,000.

**Advantages**

- Fewer surprises

**Disadvantages and limits**

- Probabilities are guesses

### RMMM

Mitigation: lower the chance. Monitoring: watch for signs. Management: what to do if it happens.

**Example:** Risk: people leave. Mitigate: good conditions, shared knowledge. Monitor: mood in the team. Manage: a substitute is ready.

**Where it is used**

- A table of the most serious risks, looked at every week

### Software reliability: the basics

The chance to work without failure for a given time. MTBF = MTTF + MTTR. Availability = MTTF/MTBF.

**Example:** Works 95 hours, repair 5 hours: 95%.

**Where it is used**

- Hospitals, aircraft, banking

> **Common mistake:** Software does not wear out. It fails because of mistakes that were always there.

## Lesson

### First walk-through

**Quality** means the software does what is needed, reliably, and is pleasant to use and change.

```mermaid
flowchart TD
  N0["SQA: plan and check the process"] --> N1
  N1["Reviews: find errors early"] --> N2
  N2["Testing: find errors in the product"] --> N3
  N3["Quality product"]
```

**McCall's factors** come in three groups:

- **Using it (operation):** correctness, reliability, efficiency, integrity, usability.
- **Changing it (revision):** maintainability, flexibility, testability.
- **Moving it (transition):** portability, reusability, interoperability.

**ISO 9126** has six: functionality, reliability, usability, efficiency, maintainability, portability. **ISO 25010** is its newer replacement.

**Quality assurance (QA)** improves the process, to prevent faults. **Quality control (QC)** checks the product, to find faults.

**Reviews:** a **walkthrough** is informal, led by the author. An **inspection** is formal, with trained roles and a checklist. Reviews find faults early, when they are cheap.

**CMM levels:** 1 **Initial** (chaotic), 2 **Repeatable**, 3 **Defined** (written standard process), 4 **Managed** (measured), 5 **Optimizing** (always improving).

**Reliability:** **MTTF** = average time until it fails. **MTTR** = average time to repair. **MTBF** = MTTF + MTTR. **Availability** = MTTF / (MTTF + MTTR).

**Worked example.** MTTF 98 hours, MTTR 2 hours: availability = 98 / 100 = 98%.

**Six Sigma** aims at no more than 3.4 defects per million chances, using **DMAIC**: define, measure, analyse, improve, control.

**Exam tip.** Error (a person's mistake) → fault or bug (in the code) → failure (seen by the user).

**Quick check.** At which CMM level is the process first standardised for the whole organisation?

<details>
<summary>Show the answer</summary>

Level 3, Defined.

</details>

### McCall and ISO 9126 side by side

| McCall group | Factors | Question |
|---|---|---|
| Operation | Correctness, reliability, efficiency, integrity, usability | Does it work well now? |
| Revision | Maintainability, flexibility, testability | Can I fix and change it? |
| Transition | Portability, reusability, interoperability | Can I use it elsewhere? |

**ISO 9126 (six):** functionality, reliability, usability, efficiency, maintainability, portability.

### Static and dynamic metrics; reliability from failures

**Static metrics** are measured without running: length, complexity, depth of inheritance. **Dynamic metrics** are measured while running: time taken, number of failures.

**Worked example.** Times between failures: 4, 6, 5, 5 hours. MTBF = 5 hours, λ = 0.2. The chance of one hour without failure = e^(−0.2) ≈ **0.82**.

**Security risk = chance × loss.** Common web risks: injection, broken login, wrong settings, scripts put in by others (XSS).

### Quality control, assurance and cost of quality

| | Assurance (QA) | Control (QC) |
|---|---|---|
| Looks at | The process | The product |
| Aim | Prevent faults | Find faults |
| Example | Coding standards, training | Testing, inspection |

**Cost of quality:** **prevention** (training), **appraisal** (testing), **internal failure** (fixing before delivery), **external failure** (complaints, lost trust). A fault found after delivery costs many times more than one found in the needs stage.

### Reviews and defect removal

**DRE (defect removal efficiency)** = E ÷ (E + D), where E = faults found before delivery and D = after.

**Worked example.** 90 found before and 10 after: DRE = 90%.

A **formal technical review** has 3 to 5 people, lasts under 2 hours, needs preparation, and judges the product, not the person.

### Risk management

| Kind | Example |
|---|---|
| Project | Two people leave |
| Technical | A new tool does not work |
| Business | Nobody wants the product |
| Known / predictable / unpredictable | Late plan / staff turnover / flood |

**Risk table:** list each risk with its probability and impact, sort, and manage those above a cut-off line.

**Worked example.** 60 parts are to be reused, but 30% will have to be built new: 18 parts × 100 lines × ₹1,000 per line = ₹18,00,000. If the chance is 80%, exposure = **₹14,40,000**.

### RMMM with an example

Risk: key staff may leave (70%).

- **Mitigation** (before): find out why people leave, share knowledge, write documents.
- **Monitoring** (during): watch morale, pay and other offers.
- **Management** (if it happens): a trained backup takes over.

**Reactive** strategy waits for trouble. **Proactive** strategy plans for it.

### Naming risks; when must it be repaired?

| Risk | Example |
|---|---|
| Project | Staff leave, money runs out |
| Technical | The design cannot be built |
| Business | Nobody wants the product |
| Known / predictable | Seen in past projects |
| Unpredictable | Comes as a surprise |

**Availability** = MTBF/(MTBF + MTTR). Example: Failure every 1000 minutes, wanted 99.9%: MTTR ≈ 1000 × 0.001/0.999 ≈ **1 minute**.

**Quality control:** checks the **product** (reviews, tests). **Quality assurance:** checks and reports on the **process**.

### Software reliability

Hardware wears out, giving a **bathtub curve**: many early failures, few in the middle, many at the end. Software does not wear out, but each change can add new faults.

**Worked example.** Failure rate λ = 0.01 per hour. MTTF = 1/λ = 100 hours. The chance of running 10 hours without failure is e^(−0.1) ≈ **0.905**.

**Reliability** is no failure for a time. **Availability** is being up when needed. **Safety** is that a failure harms nobody.

### CMM levels and availability, worked

```mermaid
flowchart TD
  N0["1 Initial: no order"] --> N1
  N1["2 Repeatable"] --> N2
  N2["3 Defined"] --> N3
  N3["4 Managed: measured"] --> N4
  N4["5 Optimising: keeps improving"]
```

| Level | Key word | Typical practice |
|---|---|---|
| 1 Initial | Chaos | Success depends on heroes |
| 2 Repeatable | Project management | Plans, tracking, configuration management |
| 3 Defined | Standard process | Training, peer reviews |
| 4 Managed | Numbers | Quality measured |
| 5 Optimising | Improvement | Preventing faults |

**Worked example.** 10 crashes a year with 3 minutes each: 30 minutes down out of 525,600. Availability = 1 − 30/525,600 = **99.994%**.

**Risks by kind:** business risks include building something nobody wants (market), something that does not fit the plan (**strategic**), losing support (management) or money (budget). Lack of people is a **staffing** (project) risk.

## Examples

### Quality numbers

MTBF = MTTF + MTTR. Availability = MTTF ÷ MTBF.

**1.** A program of 2 KLOC has 287 defects. What is its defect density?

<details><summary>Show the working</summary>

- 287 ÷ 2 = **143.5 defects for each KLOC**

</details>

**2.** A program of 20 KLOC has 32 defects. What is its defect density?

<details><summary>Show the working</summary>

- 32 ÷ 20 = **1.6 defects for each KLOC**

</details>

**3.** A program of 12 KLOC has 281 defects. What is its defect density?

<details><summary>Show the working</summary>

- 281 ÷ 12 = **23.42 defects for each KLOC**

</details>

**4.** The mean time to failure is 120 hours and the mean time to repair is 2 hours. Find the MTBF and the availability.

<details><summary>Show the working</summary>

- MTBF = 120 + 2 = **122 hours**
- Availability = 120 ÷ 122 = **98.36%**

</details>

**5.** The mean time to failure is 190 hours and the mean time to repair is 20 hours. Find the MTBF and the availability.

<details><summary>Show the working</summary>

- MTBF = 190 + 20 = **210 hours**
- Availability = 190 ÷ 210 = **90.48%**

</details>

**6.** A program of 12 KLOC has 43 defects. What is its defect density?

<details><summary>Show the working</summary>

- 43 ÷ 12 = **3.58 defects for each KLOC**

</details>

**7.** A program has 9 different operators, 10 different operands, 28 operators in all and 37 operands in all. Find Halstead’s vocabulary, length and volume.

<details><summary>Show the working</summary>

- Vocabulary n = 9 + 10 = **19**
- Length N = 28 + 37 = **65**
- Volume = N × log₂ n = 65 × 4.248 = **276.1 bits**

</details>

**8.** The mean time to failure is 500 hours and the mean time to repair is 5 hours. Find the MTBF and the availability.

<details><summary>Show the working</summary>

- MTBF = 500 + 5 = **505 hours**
- Availability = 500 ÷ 505 = **99.01%**

</details>

**9.** The mean time to failure is 95 hours and the mean time to repair is 1 hours. Find the MTBF and the availability.

<details><summary>Show the working</summary>

- MTBF = 95 + 1 = **96 hours**
- Availability = 95 ÷ 96 = **98.96%**

</details>

**10.** 31 errors were found before delivery and 15 defects after it. Find the defect removal efficiency.

<details><summary>Show the working</summary>

- E ÷ (E + D) = 31 ÷ 46
- **0.674**, or 67.4%

</details>

**11.** A program of 12 KLOC has 254 defects. What is its defect density?

<details><summary>Show the working</summary>

- 254 ÷ 12 = **21.17 defects for each KLOC**

</details>

**12.** A program of 25 KLOC has 196 defects. What is its defect density?

<details><summary>Show the working</summary>

- 196 ÷ 25 = **7.84 defects for each KLOC**

</details>

**13.** The mean time to failure is 95 hours and the mean time to repair is 5 hours. Find the MTBF and the availability.

<details><summary>Show the working</summary>

- MTBF = 95 + 5 = **100 hours**
- Availability = 95 ÷ 100 = **95%**

</details>

**14.** A program has 11 different operators, 7 different operands, 36 operators in all and 31 operands in all. Find Halstead’s vocabulary, length and volume.

<details><summary>Show the working</summary>

- Vocabulary n = 11 + 7 = **18**
- Length N = 36 + 31 = **67**
- Volume = N × log₂ n = 67 × 4.170 = **279.4 bits**

</details>

**15.** A program has 14 different operators, 13 different operands, 50 operators in all and 19 operands in all. Find Halstead’s vocabulary, length and volume.

<details><summary>Show the working</summary>

- Vocabulary n = 14 + 13 = **27**
- Length N = 50 + 19 = **69**
- Volume = N × log₂ n = 69 × 4.755 = **328.1 bits**

</details>

**16.** A program of 10 KLOC has 222 defects. What is its defect density?

<details><summary>Show the working</summary>

- 222 ÷ 10 = **22.2 defects for each KLOC**

</details>

**17.** The mean time to failure is 100 hours and the mean time to repair is 10 hours. Find the MTBF and the availability.

<details><summary>Show the working</summary>

- MTBF = 100 + 10 = **110 hours**
- Availability = 100 ÷ 110 = **90.91%**

</details>

**18.** A program of 25 KLOC has 252 defects. What is its defect density?

<details><summary>Show the working</summary>

- 252 ÷ 25 = **10.08 defects for each KLOC**

</details>

**19.** A program has 15 different operators, 4 different operands, 28 operators in all and 47 operands in all. Find Halstead’s vocabulary, length and volume.

<details><summary>Show the working</summary>

- Vocabulary n = 15 + 4 = **19**
- Length N = 28 + 47 = **75**
- Volume = N × log₂ n = 75 × 4.248 = **318.6 bits**

</details>

**20.** 183 errors were found before delivery and 11 defects after it. Find the defect removal efficiency.

<details><summary>Show the working</summary>

- E ÷ (E + D) = 183 ÷ 194
- **0.943**, or 94.3%

</details>

## Remember

### Quality

**Start here.** Quality has two sides: the product *follows its specification*, and the *user is satisfied*.

| | Quality control | Quality assurance |
|---|---|---|
| About | The **product** | The **process** |
| Work | Test, inspect | Standards, audits, training |
| Aim | Find defects | Prevent defects |

**McCall's 11 factors**

| Product operation | Product revision | Product transition |
|---|---|---|
| Correctness, reliability, efficiency, integrity, usability | Maintainability, flexibility, testability | Portability, reusability, interoperability |

**ISO 9126: six factors:** functionality, reliability, usability, efficiency, maintainability, portability. (Its successor ISO 25010 of 2011 has eight, with security and compatibility added.)

**Cost of quality:** prevention, appraisal, internal failure (found before delivery), external failure (found by the customer; the dearest).

**Defect removal efficiency** = E/(E + D), where E is found before delivery and D after. 90 and 10 give **0.9**.

**Formal technical review:** 3 to 5 people, prepared, under 2 hours, a small part of the product. *Review the product, not the producer.* Find problems; do not solve them there.

### Reliability

- **MTBF = MTTF + MTTR** (time to failure + time to repair).
- **Availability** = MTTF/(MTTF + MTTR). With 98 hours and 2 hours: **98%**.
- Constant failure rate λ: R(t) = e^(−λt).
- **Series:** reliabilities multiply. 0.9 × 0.9 = 0.81. **Parallel:** 1 − 0.1 × 0.1 = 0.99.

Hardware failures follow a *bathtub* curve. Software has no wear-out phase, but changes make it jump up.

### Risk

**Start here.** A risk is something that *may* happen and would hurt. *Reactive* teams fight fires. *Proactive* teams plan first.

| Kind | Threatens |
|---|---|
| Project | Schedule, budget, staff |
| Technical | Quality, feasibility |
| Business | The need for the product |

```mermaid
flowchart LR
  I[Identify] --> P[Estimate chance and loss] --> R[Rank] --> M["RMMM: mitigate, monitor, manage"]
```

> Risk exposure = probability × cost

*Example.* A 60% chance to lose 10 ready components, which cost ₹50,000 each to build: 0.6 × 5,00,000 = **₹3,00,000**.

**RMMM for "a key person may leave":** *mitigate* (share knowledge, good conditions), *monitor* (watch morale), *manage* (the backup person takes over).

**Risk leverage** = (exposure before − exposure after) ÷ cost of the action.

## Recall

**Which are the three product revision factors of McCall?**

**Maintainability, flexibility, testability**.

---

**A system fails once in 200 hours on average and needs 5 hours to repair (MTTF 200). Find the availability.**

**97.6%**. 200/205.
