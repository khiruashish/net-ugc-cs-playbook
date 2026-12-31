# K-maps and combinational circuits

Simplifying, then building adders, decoders and multiplexers

## Start

### The idea in one minute

A vending machine gives a drink from the buttons pressed now. It need not remember yesterday. Circuits without memory are called combinational.

### Words you need first

| Word | Meaning |
|---|---|
| **Combinational** | output depends only on the present inputs |
| **Minterm** | one row of the truth table |
| **K-map** | a table that puts similar rows side by side |
| **Don't care** | a case that never happens |

### The whole picture

```mermaid
flowchart LR
N0["Problem in words"]
N1["Truth table"]
N2["K-map"]
N3["Short expression"]
N4["Circuit"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Map simplification (K-map)

Put the 1s in a grid where neighbours differ in one variable. Circle groups of 1, 2, 4 or 8. Bigger groups give shorter terms.

**Advantages**

- Visual and quick
- Fewer mistakes than algebra

**Disadvantages and limits**

- Hard beyond 4 or 5 variables

> **Common mistake:** The edges touch each other: the left column is a neighbour of the right one.

### Half adder and full adder: the basics

A half adder adds 2 bits: sum = A ⊕ B, carry = AB. A full adder also takes a carry from the right.

**Example:** 1 + 1 = 10 in binary: sum 0, carry 1.

**Disadvantages and limits**

- In a chain of full adders the carry travels slowly; look-ahead carry is faster

**Where it is used**

- The arithmetic unit of a processor

### Decoder and encoder

A decoder turns an n-bit number into one active line of 2ⁿ. An encoder does the reverse.

**Picture it:** A lift: you press 3 and only the lamp of floor 3 lights.

**Where it is used**

- Choosing a memory chip, seven-segment display, keyboards

### Multiplexer and demultiplexer

A multiplexer (MUX) selects one of many inputs and sends it on one line. A demultiplexer sends one input to one of many lines.

**Picture it:** A television remote chooses one channel from many.

```mermaid
flowchart LR
I0[Input 0] --> M{Multiplexer}
I1[Input 1] --> M
I2[Input 2] --> M
I3[Input 3] --> M
S[2 select lines] --> M
M --> Y[One output]
```

**Advantages**

- Saves wires
- One MUX can make any Boolean function

**Disadvantages and limits**

- Adds a small delay

**Where it is used**

- Telephone lines, data buses

### Comparator

Tells whether A is greater than, equal to or less than B.

**Where it is used**

- Sorting hardware, temperature control

### Controlled inverter: the basics

A row of XOR gates with one control line. Control 0 passes the word; control 1 flips every bit.

**Example:** Word 1010 with control 1 gives 0101.

**Where it is used**

- The adder-subtractor in a processor

## Lesson

### First walk-through

A **Karnaugh map (K-map)** is a truth table folded into a grid, so that neighbouring squares differ in only one letter. It helps you save gates without long algebra.

```mermaid
flowchart TD
  N0["Truth table"] --> N1
  N1["Fill the K-map"] --> N2
  N2["Circle groups of 1, 2, 4, 8"] --> N3
  N3["Drop letters that change"] --> N4
  N4["Write the short answer"]
```

- Circle neighbouring 1s in groups of 1, 2, 4, 8 or 16.
- The letter that changes inside a group drops out.
- The edges wrap around. Bigger groups give shorter answers.
- Columns run 00, 01, 11, 10 (**Gray code**), not 00, 01, 10, 11.
- Every 1 must be in at least one group, and may be used twice.

**Worked example.** F(A, B, C) = Σ(1, 3, 5, 6, 7).

| A \\ BC | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | 0 | 1 | 1 | 0 |
| **1** | 0 | 1 | 1 | 1 |

1. The four 1s in columns 01 and 11 form one group. A changes and B changes, but C stays 1. The group gives **C**.
2. The 1 at A = 1, BC = 10 joins its neighbour at BC = 11. A and B stay 1, and C changes. The group gives **AB**.
3. F = **C + AB**.

Written out in full, F needs 9 gates (3 NOT, 5 AND, 1 OR). Now it needs 2. Try your own map in the [logic lab](/assets/logic-lab.html).

A **don't care (X)** is an input that never happens; treat it as 1 only when that makes a group bigger. A **prime implicant** is a group that cannot grow. It is **essential** if it covers a 1 that no other group covers.

**Combinational circuits** depend only on the inputs right now, like a calculator key.

| Circuit | What it does | Remember |
|---|---|---|
| Half adder | Adds 2 bits: S = A ⊕ B, C = A·B | 1 XOR and 1 AND |
| Full adder | Adds 3 bits, with a carry coming in | 2 half adders and 1 OR |
| Multiplexer (MUX) | Picks one of many inputs, like a TV channel selector | 2ⁿ inputs need n select lines |
| Demultiplexer | Sends one input to one of many outputs | The reverse of a MUX |
| Decoder | Turns a code into one active line | n inputs, up to 2ⁿ outputs |
| Encoder | Turns one active line into a code | 2ⁿ inputs, n outputs |
| Comparator | Says whether A is greater, equal or smaller | Equality uses XNOR |

**Exam tip.** On an n-variable map, a group of 2ᵏ ones gives a term with n − k letters.

**Quick check.** How many select lines does an 8-to-1 multiplexer need?

<details>
<summary>Show the answer</summary>

3, because 2³ = 8.

</details>

### What is a combinational circuit?

A **combinational circuit** is a circuit of logic gates whose output depends **only on the inputs right now**. It has no memory, no clock and no path from the output back to the input.

![Majority circuit: three AND gates for AB, BC and CA joined by one OR gate](/assets/diagrams/majority-circuit.svg)

*The three-judges circuit worked out below: AB + BC + CA.*

A calculator key is a good picture. Press 7 and it shows 7. It does not matter what you pressed yesterday.

```mermaid
flowchart TD
  I["n inputs"] --> G["Logic gates only"] --> O["m outputs"]
```

With n inputs there are 2ⁿ input rows, and each row always gives the same output. So one **truth table** describes the circuit fully.

**How to design one**

1. Count the inputs and the outputs.
2. Write the truth table.
3. Simplify each output with a K-map or algebra.
4. Draw the gates.

**Worked example.** Three judges vote. The lamp must light when at least two say yes. The rows with output 1 are 011, 101, 110 and 111. The K-map gives **AB + BC + CA**: three AND gates and one OR gate. This is the **majority circuit**, and it is also the carry of a full adder.

**Good points:** fast, simple to design and test, and no clock is needed.

**Weak points:** it cannot remember, count or do steps in order. Paths of different length can also give a short wrong output, called a **glitch** or **hazard**.

### Combinational and sequential circuits: the difference

| Point | Combinational | Sequential |
|---|---|---|
| Output depends on | Present input only | Present input and stored state |
| Memory | No | Yes: latches or flip-flops |
| Feedback | No | Yes |
| Clock | Not needed | Needed if synchronous |
| Described by | Truth table, Boolean expression | State table, state diagram |
| Same input again | Always the same output | The output can be different |
| Design | Easier | Harder, because of state and timing |
| Speed | Only gate delay | Gate delay and flip-flop delay, or the clock |
| Building blocks | Logic gates | Logic gates and flip-flops |
| Examples | Adder, decoder, multiplexer | Register, counter, shift register |
| Everyday picture | A door bell | A lift that knows its floor |

**One question to decide:** can the same input give two different outputs at two different times? If yes, the circuit is sequential.

Most real machines use both. In a CPU, registers (sequential) hold the numbers, the ALU (combinational) adds them, and another register stores the answer. Read about the other kind in [Flip-flops and sequential circuits](/content/paper-2/unit-02/03-flip-flops-and-sequential-circuits.md#what-is-a-sequential-circuit).

### Applications of combinational circuits

A combinational circuit is used wherever the answer can be worked out **at once from the present inputs**.

| Circuit | In a computer | In daily life |
|---|---|---|
| Adder, subtractor | ALU, address calculation | Calculator |
| Comparator | Testing A = B or A > B for a branch | Checking a typed code against a set code |
| Decoder | Choosing one memory chip, reading the opcode | Lighting the right parts of a 7-segment digit |
| Encoder | Turning a key or an interrupt line into a number | Keypad |
| Multiplexer | Choosing which register goes to the ALU or bus | Choosing one of many cameras or sensors |
| Demultiplexer | Sending data to one of many places | Sending one signal to a chosen speaker |
| Parity generator | Finding a single-bit error in data | Checking data on a serial line |
| Code converter | Binary to Gray, BCD to 7-segment | Digital meter |
| ROM | Fixed tables | Letter shapes in an old display |
| XOR gate | Adding bits, comparing bits | A stair light with two switches |

#### 1. Arithmetic: adder and subtractor

The ALU adds two numbers with a row of full adders. The same adder also finds an address, for example base + index.

**Worked example.** An array starts at address 1000 and each item takes 4 bytes. Item 5 is at 1000 + 5 × 4 = **1020**. An adder does the last step.

#### 2. Making a decision: comparator

`if (marks >= 40)` needs a comparison. The CPU compares the two numbers, and the result decides where the program goes next.

#### 3. Showing a digit: decoder

![A decoder changes the BCD code 0101 into the seven segment lines of a display that shows 5](/assets/diagrams/seven-segment.svg)

The number 5 is stored as 0101. The decoder turns it into seven lines, one for each part of the display. For 5, the parts a, c, d, f and g light up.

#### 4. Choosing a memory chip: decoder

**Worked example.** A memory has 4 chips of 16 KB, so 64 KB in all, and the address has 16 bits. The lower 14 bits go to every chip, because 16 KB = 2¹⁴ bytes. The top 2 bits go to a **2-to-4 decoder**, which turns on one chip.

Address C000 starts with 11 in binary, so the decoder turns on chip **3**, the last one.

#### 5. Reading keys and interrupts: encoder

A keypad has one wire for each key. An encoder turns "key 6 is pressed" into 110. A **priority encoder** is used for interrupts: if two devices ask together, the more important one is served first.

#### 6. Choosing and sending: multiplexer and demultiplexer

A multiplexer picks one register for the bus. A demultiplexer sends one line to the right place. Together they let many signals share one wire. See [Multiplexer: advantages, disadvantages and uses](/content/paper-2/unit-02/02-k-maps-and-combinational-circuits.md#multiplexer-advantages-disadvantages-and-uses).

#### 7. Finding errors: parity circuit

XOR gates count whether the number of 1s is odd or even.

**Worked example.** The data is 1011 and even parity is used. 1 ⊕ 0 ⊕ 1 ⊕ 1 = 1, so the parity bit is **1** and 10111 is sent. If one bit changes on the way, the count of 1s becomes odd and the error is seen. Two changed bits are not seen.

#### 8. Working together with sequential circuits

![Inside a CPU: registers in pink are sequential, the multiplexer and the ALU in blue are combinational, and the result returns to a register at the clock](/assets/diagrams/cpu-both-kinds.svg)

For A ← A + B, the registers give the numbers, the blue parts work out the sum, and the clock edge stores it back in A. The other kind is in [Applications of sequential circuits](/content/paper-2/unit-02/03-flip-flops-and-sequential-circuits.md#applications-of-sequential-circuits).

**Exam trap.** A **ROM** is built as a decoder followed by OR gates, so digital logic books treat it as a combinational circuit: the same address always gives the same word. A **RAM** cell stores a changing bit, so RAM is sequential.

### A four-variable map, worked

F(A, B, C, D) = Σ(0, 2, 5, 7, 8, 10, 13, 15).

![K-map with two groups: the middle four ones give BD, and the four corners give B′D′](/assets/diagrams/k-map-groups.svg)

*The corners are one group, because the edges wrap around.*

| AB \\ CD | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | 1 | 0 | 0 | 1 |
| **01** | 0 | 1 | 1 | 0 |
| **11** | 0 | 1 | 1 | 0 |
| **10** | 1 | 0 | 0 | 1 |

The middle four 1s share B = 1 and D = 1: the term **BD**. The four corners are neighbours too, because the edges wrap. They share B = 0 and D = 0: the term **B′D′**. So F = BD + B′D′, which is B XNOR D.

### Don't-care conditions

A digit 0 to 9 needs 4 bits, but 4 bits can also make 10 to 15. Those six never happen, so mark them X.

**Worked example.** F is 1 for digits 8 and 9, with don't cares 10 to 15. Without them F = AB′C′. Using the X squares we get a group of 8 and F = **A**. One wire is enough.

### Reading a map with don't cares, worked

**Worked example.** F(A, B, C, D) = Σ(0, 1, 4, 5, 10, 11) with don't cares (14, 15).

1. 0, 1, 4, 5 have A = 0 and C = 0: the term **A′C′**.
2. 10, 11 with the X squares 14, 15 have A = 1 and C = 1: the term **AC**.
3. F = A′C′ + AC = A XNOR C.

Without the don't cares the second term would be AB′C, which needs one more letter.

**Circuit from a formula:** three OR gates feeding one AND gate is a **product of sums**, (A + B)(C + D)(E + F). Three ANDs feeding an OR is a sum of products.

### Product of sums from a map

Group the **0s** instead of the 1s. A letter that is 0 across the group is written plain, and a letter that is 1 is written with a bar. In the four-variable map, F = Σ(0, 2, 5, 7, 8, 10, 13, 15), the zeros form two groups of four. Where B = 0 and D = 1 we get (B + D′). Where B = 1 and D = 0 we get (B′ + D). So F = (B + D′)(B′ + D).

### Quine-McCluskey method

Maps are hard beyond 5 letters. This **tabular method** does the same with lists and suits a computer.

```mermaid
flowchart TD
  N0["List minterms by number of 1s"] --> N1
  N1["Join pairs that differ in one bit"] --> N2
  N2["Repeat until no pair joins"] --> N3
  N3["Prime implicants"] --> N4
  N4["Choose the essential ones"]
```

1. Write the minterms in binary and group them by their number of 1s.
2. Join pairs that differ in one place, and write a dash there: 0101 and 0111 give 01-1.
3. Repeat until nothing joins. What remains are the **prime implicants**.
4. Choose the fewest that cover every minterm.

### Half adder and full adder

![Half adder: an XOR gate gives the sum, an AND gate gives the carry](/assets/diagrams/half-adder.svg)

*Half adder.*

![Full adder built from two XOR gates, two AND gates and one OR gate](/assets/diagrams/full-adder.svg)

*Full adder: two half adders and an OR gate.*

| A | B | Sum | Carry |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

The last row is 1 + 1 = 10 in binary: write 0, carry 1. Sum is XOR and Carry is AND. A **full adder** adds the incoming carry too: S = A ⊕ B ⊕ C, carry out = AB + C(A ⊕ B).

**Full adder: logic table**

| A | B | Cin | How many 1s | Sum | Cout |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 1 | 0 |
| 0 | 1 | 1 | 2 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 2 | 0 | 1 |
| 1 | 1 | 0 | 2 | 0 | 1 |
| 1 | 1 | 1 | 3 | 1 | 1 |

Read "how many 1s" in binary: 0 = 00, 1 = 01, 2 = 10, 3 = 11. The left bit is Cout and the right bit is Sum. So the sum is 1 for an **odd** number of 1s, and the carry is 1 for **two or more**.

### Binary adder: 4 bits

A half adder and a full adder work on **one column**. A **binary adder** adds two whole numbers. Put one full adder on each column, and send each carry to the next column on the left.

![4-bit binary adder: four full adders in a row, each carry goes to the next adder on the left](/assets/diagrams/binary-adder-4-bit.svg)

*FA is a full adder. The first carry is 0, so the adder on the right could also be a half adder.*

**Worked example.** 6 + 7: A = 0110 and B = 0111. Start at column 0, on the right.

| Column | A | B | Carry in | Total | S | Carry out |
|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 1 | 1 | 0 |
| 1 | 1 | 1 | 0 | 2 | 0 | 1 |
| 2 | 1 | 1 | 1 | 3 | 1 | 1 |
| 3 | 0 | 0 | 1 | 1 | 1 | 0 |

Read S from column 3 down to column 0: **1101**, which is 13. The last carry C₄ is 0. It would be 1 for a sum above 15.

- **Ripple-carry adder:** the circuit above. It is simple but slow, because each column waits for the carry of the column before.
- **Carry look-ahead adder:** works out all the carries together. It is faster, but needs more gates.

### Half adder, full adder and binary adder: the difference

| Point | Half adder | Full adder | 4-bit binary adder |
|---|---|---|---|
| Adds | 2 bits | 3 bits | Two 4-bit numbers |
| Carry from the right | No | Yes, Cin | Yes, C₀ |
| Inputs | 2: A, B | 3: A, B, Cin | 9: four A, four B, C₀ |
| Outputs | 2: Sum, Carry | 2: Sum, Cout | 5: four S, C₄ |
| Rows in the table | 2² = 4 | 2³ = 8 | 2⁹ = 512, so nobody writes it |
| Sum | A ⊕ B | A ⊕ B ⊕ Cin | One full adder for each column |
| Carry | AB | AB + Cin(A ⊕ B) | Passed to the left |
| Made of | 1 XOR, 1 AND | 2 XOR, 2 AND, 1 OR | 4 full adders |
| Same thing from | Only gates | 2 half adders and 1 OR | 3 full adders and 1 half adder, if C₀ is 0 |
| NAND gates only | 5 | 9 | 36 |

**Remember:** half = no carry comes in. Full = a carry comes in. Binary adder = many full adders in a row.

### Half subtractor and full subtractor

A **half subtractor** finds A − B for two bits. It gives a difference D and a **borrow**.

![Half subtractor: an XOR gate gives D, a NOT and an AND gate give the borrow](/assets/diagrams/half-subtractor.svg)

*Half subtractor: the half adder with one extra NOT gate.*

![4-bit adder-subtractor: four full adders, with an XOR gate on each B input and a control line M](/assets/diagrams/adder-subtractor.svg)

*M = 0 adds and M = 1 subtracts. FA is a full adder.*

| A | B | D | Borrow |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 |

- D = A ⊕ B, the same as the sum of a half adder.
- Borrow = A′B. A half adder has AB here, so the only extra part is a NOT gate.

A **full subtractor** also takes the borrow from the column before, called Z:

- D = A ⊕ B ⊕ Z
- Next borrow = A′B + A′Z + BZ

**Names.** In 9 − 4 = 5, the 9 is the **minuend**, the 4 is the **subtrahend** and the 5 is the **difference**.

![Full subtractor: two half subtractors and an OR gate that joins the two borrows](/assets/diagrams/full-subtractor.svg)

*Full subtractor: two half subtractors and an OR gate. Compare it with the full adder: only the two NOT gates are new.*

| A | B | Z | D | Next borrow |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 |
| 1 | 1 | 1 | 1 | 1 |

**Read one row.** A B Z = 0 1 1: 0 − 1 − 1 = −2. Borrow 2 from the next column: 2 − 2 = 0. So D = 0 and the next borrow is 1.

**One circuit for both jobs.** Computers rarely build a separate subtractor. They pass each bit of B through an XOR gate with a control line M, and also send M into the first carry. M = 0 gives A + B. M = 1 gives A + B′ + 1, which is A − B in 2's complement.

### Binary subtractor: 4 bits

A **binary subtractor** finds A − B for two whole numbers. There are two ways to build it.

**Way 1: a chain of full subtractors.** Each borrow goes to the next column on the left.

![4-bit binary subtractor: four full subtractors in a row, each borrow goes to the next one on the left](/assets/diagrams/binary-subtractor-4-bit.svg)

*FS is a full subtractor. Z is the borrow.*

**Worked example.** 9 − 3: A = 1001 and B = 0011. If a total is below 0, write it with a borrow: −1 gives difference 1, −2 gives 0, and both borrow 1.

| Column | A | B | Borrow in | A − B − borrow | D | Borrow out |
|---|---|---|---|---|---|---|
| 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | −1 | 1 | 1 |
| 2 | 0 | 0 | 1 | −1 | 1 | 1 |
| 3 | 1 | 0 | 1 | 0 | 0 | 0 |

D from column 3 to column 0 is **0110**, which is 6. A last borrow of 1 would mean that A is smaller than B.

**Way 2: the adder with 2's complement.** A − B = A + B′ + 1. This is what computers do, because one circuit then adds and subtracts: the adder-subtractor above.

### Half, full and binary subtractor: the difference

| Point | Half subtractor | Full subtractor | 4-bit binary subtractor |
|---|---|---|---|
| Finds | A − B | A − B − Z | One 4-bit number minus another |
| Borrow from the right | No | Yes, Z | Yes, along the chain |
| Inputs | 2 | 3 | 9 |
| Outputs | 2: D, Borrow | 2: D, Borrow | 5: four D, last borrow |
| Difference | A ⊕ B | A ⊕ B ⊕ Z | One full subtractor for each column |
| Borrow | A′B | A′B + (A ⊕ B)′Z | Passed to the left |
| Made of | 1 XOR, 1 AND, 1 NOT | 2 XOR, 2 AND, 1 OR, 2 NOT | 4 full subtractors, or 4 full adders and 4 NOT gates |

**Adder against subtractor.** The sum and the difference use the **same** XOR gates. Only the second output is different: carry = AB, but borrow = **A′B**.

### Controlled inverter

A **controlled inverter** passes a word unchanged or flips every bit, as one control line C says. It is a row of XOR gates, because A ⊕ 0 = A and A ⊕ 1 = A′.

![Controlled inverter: four XOR gates share one control line C; C = 0 passes the word and C = 1 gives its 1’s complement](/assets/diagrams/controlled-inverter.svg)

| C | Output for the word 1010 |
|---|---|
| 0 | 1010, the same word |
| 1 | 0101, its **1's complement** |

This is the part in front of the adder in the adder-subtractor above. Add 1 more, through the first carry, and you have the 2's complement.

### BCD adder

In **BCD**, each decimal digit has its own 4 bits, so only 0000 to 1001 are allowed. A normal 4-bit adder can give 1010 or more, which is not a BCD digit. The cure is to **add 6 (0110)** when the sum is more than 9.

![BCD adder: a 4-bit adder, a check for more than 9, and a second 4-bit adder that adds 6](/assets/diagrams/bcd-adder.svg)

**Worked example.** 7 + 5: 0111 + 0101 = 1100, which is 12 and too big. Add 0110: 1100 + 0110 = 1 0010. Read it as 1 and 2, so the answer is **12**.

The test for "more than 9" is C = K + Z₈Z₄ + Z₈Z₂, where K is the carry and Z₈, Z₄, Z₂ are sum bits. One BCD digit needs two 4-bit adders and a few gates.

### Decoder and multiplexer, worked

A **2-to-4 decoder** has 2 inputs and 4 outputs. For input 10 only output number 2 lights. Each output is one minterm, so a decoder with an OR gate can build any function.

![2-to-4 decoder: two NOT gates and four AND gates, one for each input pair](/assets/diagrams/decoder-2-to-4.svg)

*Exactly one output is 1 for each input pair.*

**2-to-4 decoder: logic table**

| A | B | D₀ | D₁ | D₂ | D₃ | Gate |
|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 | 0 | A′B′ |
| 0 | 1 | 0 | 1 | 0 | 0 | A′B |
| 1 | 0 | 0 | 0 | 1 | 0 | AB′ |
| 1 | 1 | 0 | 0 | 0 | 1 | AB |

**3-to-8 decoder**

![3-to-8 decoder: three NOT gates and eight 3-input AND gates, one for each input pattern](/assets/diagrams/decoder-3-to-8.svg)

| A | B | C | Output on | D₀ | D₁ | D₂ | D₃ | D₄ | D₅ | D₆ | D₇ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | **D₀** | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | **D₁** | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | **D₂** | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | **D₃** | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |
| 1 | 0 | 0 | **D₄** | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | **D₅** | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | **D₆** | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | **D₇** | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |

The 1s make a diagonal line: input number k turns on output k and nothing else. A 3-to-8 decoder is also called **binary to octal**, and the 74138 is a well-known chip. The outputs of the 74138 are active low, so its chosen line is 0.

**Enable input E.** With E = 0 every output is 0. With E = 1 the decoder works. Enable lines let you join small decoders: two 3-to-8 decoders and one NOT gate make a 4-to-16 decoder.

**Worked example.** Build F(A, B) = Σ(1, 2) with a 2-to-4 decoder: OR outputs 1 and 2. This is XOR.

**Worked example.** An 8-to-1 multiplexer from 2-to-1 ones needs 4 + 2 + 1 = **7**.

**Other blocks:** a **priority encoder** reports the most important active input. A **code converter** changes binary to Gray or BCD to seven-segment (the digits on a calculator). A **parity generator** uses XOR gates.

### Encoder: 4 lines to 2

An **encoder** is the reverse of a decoder. One of its input lines is 1, and it gives the **number** of that line in binary.

![4-to-2 encoder: one OR gate joins D2 and D3 to give Y1, another joins D1 and D3 to give Y0](/assets/diagrams/encoder-4-to-2.svg)

| Active line | Y₁ | Y₀ |
|---|---|---|
| D₀ | 0 | 0 |
| D₁ | 0 | 1 |
| D₂ | 1 | 0 |
| D₃ | 1 | 1 |

Y₁ is 1 for lines 2 and 3, so Y₁ = D₂ + D₃. Y₀ is 1 for lines 1 and 3, so Y₀ = D₁ + D₃.

**Two problems of the simple encoder**

- **Two lines are on.** D₁ and D₂ together give 11, which means line 3: wrong. A **priority encoder** looks only at the highest active line, so it gives 10.
- **No line is on.** The output is 00, the same as for D₀. A **valid** bit V = D₀ + D₁ + D₂ + D₃ tells the two cases apart.

**Priority encoder: 4 lines to 2**

D₃ is the most important line. Lower lines are not even looked at when a higher one is on.

![4-to-2 priority encoder: Y1 is D3 or D2, Y0 is D3 or D1 with D2 inverted, and V is the OR of all four lines](/assets/diagrams/priority-encoder-4-to-2.svg)

| D₃ | D₂ | D₁ | D₀ | Y₁ | Y₀ | V |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X | X | 0 |
| 0 | 0 | 0 | 1 | 0 | 0 | 1 |
| 0 | 0 | 1 | X | 0 | 1 | 1 |
| 0 | 1 | X | X | 1 | 0 | 1 |
| 1 | X | X | X | 1 | 1 | 1 |

- X on the left means "0 or 1, it does not matter".
- **Y₁ = D₃ + D₂.** **Y₀ = D₃ + D₁D₂′.** The part D₂′ stops D₁ when D₂ is on.
- **V = D₃ + D₂ + D₁ + D₀.** If V = 0, no line is on, so do not read Y.

**Encoder: 8 lines to 3**

![8-to-3 encoder: three 4-input OR gates; Y2 takes lines 4 to 7, Y1 takes 2, 3, 6, 7 and Y0 takes 1, 3, 5, 7](/assets/diagrams/encoder-8-to-3.svg)

| Active line | Y₂ | Y₁ | Y₀ |
|---|---|---|---|
| D₀ | 0 | 0 | 0 |
| D₁ | 0 | 0 | 1 |
| D₂ | 0 | 1 | 0 |
| D₃ | 0 | 1 | 1 |
| D₄ | 1 | 0 | 0 |
| D₅ | 1 | 0 | 1 |
| D₆ | 1 | 1 | 0 |
| D₇ | 1 | 1 | 1 |

- Y₂ = D₄ + D₅ + D₆ + D₇
- Y₁ = D₂ + D₃ + D₆ + D₇
- Y₀ = D₁ + D₃ + D₅ + D₇

To find each OR gate, read down one column of the table and take the lines with a 1.

**Encoder against decoder**

| Point | Encoder | Decoder |
|---|---|---|
| Inputs | 2ⁿ | n |
| Outputs | n | 2ⁿ |
| Job | Line to number | Number to line |
| Gates inside | OR | AND, and NOT |
| Example | Keyboard | Choosing a memory chip |

**Sizes to remember:** octal to binary is 8-to-3. Decimal to BCD is 10-to-4, as in a calculator keyboard.

### Comparator, worked

A **magnitude comparator** compares two numbers and turns on one of three outputs. For one bit each:

![1-bit comparator: an AND gate for A less than B, an XNOR gate for A equal to B, an AND gate for A greater than B](/assets/diagrams/comparator-1-bit.svg)

| A | B | A < B | A = B | A > B |
|---|---|---|---|---|
| 0 | 0 | 0 | 1 | 0 |
| 0 | 1 | 1 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 1 | 0 | 1 | 0 |

- A < B is A′B. A > B is AB′. A = B is XNOR.
- **Longer numbers:** start at the highest bit. The first place where the bits differ decides. This is how you compare 5,812 and 5,790 too.
- **Two-bit equal:** (A₁ ⊙ B₁)·(A₀ ⊙ B₀). All places must match.

**2-bit comparator: logic table.** The row is A, the column is B, and the cell is the output that is 1.

| A₁A₀ \\ B₁B₀ | 00 | 01 | 10 | 11 |
|---|---|---|---|---|
| **00** | A = B | A < B | A < B | A < B |
| **01** | A > B | A = B | A < B | A < B |
| **10** | A > B | A > B | A = B | A < B |
| **11** | A > B | A > B | A > B | A = B |

- **A > B** = A₁B₁′ + (A₁ ⊙ B₁)A₀B₀′. The high bits win. If they are equal, the low bits decide.
- **A < B** = A₁′B₁ + (A₁ ⊙ B₁)A₀′B₀
- **A = B** = (A₁ ⊙ B₁)(A₀ ⊙ B₀)

![The "greater than" part of a 2-bit comparator: an XNOR gate, two AND gates and an OR gate](/assets/diagrams/kmap-practice-19.svg)

*The A > B part. Here the first number is AB and the second is CD.*

**Build only two outputs.** If A > B and A = B are both 0, then A < B must be 1. So A < B is the NOR of the other two.

**Counting rows.** Two n-bit numbers have 2²ⁿ pairs. In 2ⁿ of them A = B, and the rest are shared equally. For n = 2: 16 pairs, 4 equal, 6 with A < B and 6 with A > B.

### Multiplexer: what it is and how it works

A **multiplexer (MUX)** has many data inputs and **one** output. The **selection lines** decide which input goes to the output. Another name is **data selector**.

A TV remote is a good picture: many channels come in, you press a number, and one channel is on the screen.

![A 4-to-1 multiplexer as a switch: with S1 S0 = 10 the switch joins input I2 to the output Y](/assets/diagrams/mux-as-switch.svg)

**Three kinds of lines**

| Line | How many | Job |
|---|---|---|
| Data inputs I₀, I₁, … | 2ⁿ | The signals to choose from |
| Selection lines S₀, S₁, … | n | The number of the chosen input, in binary |
| Output Y | 1 | A copy of the chosen input |

Many chips also have an **enable** (strobe) input. If it is off, the output does not follow any input.

**Rule:** a MUX with 2ⁿ inputs needs **n** selection lines. So 16 inputs need 4 lines, because 2⁴ = 16.

### Multiplexer sizes: inputs, selection lines and output

| MUX | Data inputs | Selection lines | Example chip |
|---|---|---|---|
| 2‑to‑1 | 2 | 1 | 74157 |
| 4‑to‑1 | 4 | 2 | 74153 |
| 8‑to‑1 | 8 | 3 | 74151 |
| 16‑to‑1 | 16 | 4 | 74150 |
| 32‑to‑1 | 32 | 5 | Built from smaller ones |

**Count all the lines.** A 4-to-1 MUX has 4 data inputs and 2 selection lines, so 6 inputs in all and 1 output. An 8-to-1 MUX has 8 + 3 = 11 inputs and 1 output.

Every size has **one** output. Inside, there is one AND gate for each data input, and one OR gate. The 74157 holds four multiplexers in one chip, and the 74153 holds two.

**2-to-1 multiplexer.** Y = S′·I₀ + S·I₁

![2-to-1 multiplexer: a NOT gate, two AND gates and an OR gate, giving Y = S′I0 + S I1](/assets/diagrams/mux-2-to-1.svg)

| S | Y |
|---|---|
| 0 | I₀ |
| 1 | I₁ |

**4-to-1 multiplexer.** Y = S₁′S₀′·I₀ + S₁′S₀·I₁ + S₁S₀′·I₂ + S₁S₀·I₃

| S₁ | S₀ | Y |
|---|---|---|
| 0 | 0 | I₀ |
| 0 | 1 | I₁ |
| 1 | 0 | I₂ |
| 1 | 1 | I₃ |

Its gates are drawn in [the comparison below](/content/paper-2/unit-02/02-k-maps-and-combinational-circuits.md#demultiplexer-decoder-and-multiplexer-in-one-line-each). Each AND gate is opened by one pattern of the selection lines, and the OR gate joins them.

**Worked example.** I₀ I₁ I₂ I₃ = 1 0 0 1 and S₁ S₀ = 1 1. The number is 3, so Y = I₃ = **1**. With S₁ S₀ = 0 1, Y = I₁ = **0**.

**8-to-1 multiplexer.** Three selection lines, because 2³ = 8.

| S₂ | S₁ | S₀ | Y |
|---|---|---|---|
| 0 | 0 | 0 | I₀ |
| 0 | 0 | 1 | I₁ |
| 0 | 1 | 0 | I₂ |
| 0 | 1 | 1 | I₃ |
| 1 | 0 | 0 | I₄ |
| 1 | 0 | 1 | I₅ |
| 1 | 1 | 0 | I₆ |
| 1 | 1 | 1 | I₇ |

Y = S₂′S₁′S₀′·I₀ + S₂′S₁′S₀·I₁ + … + S₂S₁S₀·I₇: eight AND terms joined by one OR gate.

**16-to-1 multiplexer.** Four selection lines, because 2⁴ = 16. S₃ picks the half, and S₂ S₁ S₀ pick one input in that half.

| S₂ S₁ S₀ | Y if S₃ = 0 | Y if S₃ = 1 |
|---|---|---|
| 0 0 0 | I₀ | I₈ |
| 0 0 1 | I₁ | I₉ |
| 0 1 0 | I₂ | I₁₀ |
| 0 1 1 | I₃ | I₁₁ |
| 1 0 0 | I₄ | I₁₂ |
| 1 0 1 | I₅ | I₁₃ |
| 1 1 0 | I₆ | I₁₄ |
| 1 1 1 | I₇ | I₁₅ |

### Building a large multiplexer from small ones

Small ones choose first, and another one chooses among the winners, like a knockout tournament.

![8-to-1 multiplexer built from two 4-to-1 multiplexers and one 2-to-1 multiplexer](/assets/diagrams/mux-8-from-4.svg)

**Worked example.** I₆ is wanted. 6 = 110, so S₂ = 1 picks the lower half, and S₁ S₀ = 10 picks its third input, which is I₆.

**16-to-1 from two 8-to-1 and one 2-to-1.** The three lower lines go to both large ones. The highest line, S₃, goes to the last one.

![16-to-1 multiplexer built from two 8-to-1 multiplexers and one 2-to-1 multiplexer; S3 chooses the half](/assets/diagrams/mux-16-from-8.svg)

**Worked example.** I₁₃ is wanted. 13 = 1101. S₃ = 1 picks the lower box, and 101 = 5 picks its pin number 5. The lower box starts at I₈, so that pin is I₈₊₅ = I₁₃.

| Build | From | How many |
|---|---|---|
| 4-to-1 | 2-to-1 | 2 + 1 = 3 |
| 8-to-1 | 2-to-1 | 4 + 2 + 1 = 7 |
| 16-to-1 | 2-to-1 | 8 + 4 + 2 + 1 = 15 |
| 16-to-1 | 4-to-1 | 4 + 1 = 5 |
| 64-to-1 | 8-to-1 | 8 + 1 = 9 |

**Rule.** A 2ⁿ-to-1 MUX needs **2ⁿ − 1** of the 2-to-1 size.

**A 2-to-1 MUX is universal,** if 0 and 1 are also available:

- NOT: I₀ = 1, I₁ = 0, S = A
- AND: I₀ = 0, I₁ = B, S = A
- OR: I₀ = B, I₁ = 1, S = A

### Multiplexer: advantages, disadvantages and uses

| Advantages | Disadvantages |
|---|---|
| Many signals share one line, so there are fewer wires | Only one input can pass at a time |
| Lower cost and less space | Adds a small delay |
| Can make any logic function, so fewer kinds of chips are needed | Needs extra selection lines and control |
| Easy to join into larger ones | If it fails, all its signals are lost |

**Uses in a computer**

- **Common bus:** chooses which register sends its data. For k registers of n bits you need **n** multiplexers of size k-to-1.
- **ALU input:** chooses between a register and a number in the instruction.
- **DRAM address pins:** row and column addresses use the same pins in turn.
- **Parallel to serial:** a counter on the selection lines sends I₀, I₁, I₂, … one after another.

- **Making a logic function:** put the output column of the truth table on the data inputs. See [Making any function with a multiplexer](/content/paper-2/unit-02/02-k-maps-and-combinational-circuits.md#making-any-function-with-a-multiplexer).
- **Making a wave:** put fixed bits on the inputs and a counter on the selection lines.

![A 3-bit counter on the selection lines of an 8-to-1 multiplexer sends the stored bits 1 1 0 1 0 0 1 0 out one after another as a wave](/assets/diagrams/mux-waveform.svg)

**Worked example.** The inputs I₀ to I₇ are 1 1 0 1 0 0 1 0, and the counter goes 0, 1, 2, … 7 and starts again. Y gives these bits in this order, again and again. With a 1 kHz counter each bit lasts 1 ms, so the wave repeats after **8 ms**. The same circuit turns a byte into serial form.

**Uses in daily life:** security cameras on one screen, telephone lines, and sensors that share one ADC.

**With a demultiplexer** at the other end, one line can carry many signals in turn. This is **time-division multiplexing**.

![A multiplexer sends four signals in turn over one line, and a demultiplexer separates them again](/assets/diagrams/mux-demux-link.svg)

| Point | Multiplexer | Demultiplexer |
|---|---|---|
| Direction | Many to one | One to many |
| Also called | Data selector | Data distributor |
| Data inputs | 2ⁿ | 1 |
| Outputs | 1 | 2ⁿ |
| Selection lines | n | n |
| Place | At the sender | At the receiver |

**Exam trap.** An **encoder** also has 2ⁿ inputs, but it has n outputs and no selection lines. It gives the **number** of the active input. A multiplexer gives the **data** on the chosen input.

### Demultiplexer: what it is and how it works

A **demultiplexer (DEMUX)** has **one** data input D and many outputs. The selection lines decide which output gets D. All the other outputs stay 0. Another name is **data distributor**.

A post office is a good picture: one bag of letters comes in, and the address decides the street.

![1-to-4 demultiplexer: the data line D goes to four 3-input AND gates, and S1 and S0 open one of them](/assets/diagrams/demux-1-to-4.svg)

**1-to-4 demultiplexer: logic table**

| S₁ | S₀ | Y₀ | Y₁ | Y₂ | Y₃ | Equation |
|---|---|---|---|---|---|---|
| 0 | 0 | **D** | 0 | 0 | 0 | Y₀ = S₁′S₀′D |
| 0 | 1 | 0 | **D** | 0 | 0 | Y₁ = S₁′S₀D |
| 1 | 0 | 0 | 0 | **D** | 0 | Y₂ = S₁S₀′D |
| 1 | 1 | 0 | 0 | 0 | **D** | Y₃ = S₁S₀D |

**Sizes**

| DEMUX | Data input | Selection lines | Outputs |
|---|---|---|---|
| 1-to-2 | 1 | 1 | 2 |
| 1-to-4 | 1 | 2 | 4 |
| 1-to-8 | 1 | 3 | 8 |
| 1-to-16 | 1 | 4 | 16 |

**Worked example.** D = 1 and S₁S₀ = 10. The number is 2, so Y₂ = 1 and Y₀ = Y₁ = Y₃ = 0. If D changes to 0, all four outputs are 0.

**DEMUX and decoder are the same gates.** Put D = 1 all the time, and the circuit is a 2-to-4 decoder. Use the enable input of a decoder as D, and it is a demultiplexer.

**Good points:** one line serves many places, and it is easy to build. **Weak points:** only one output works at a time, and it needs the same selection number as the sender.

**Uses:** the receiving end of a shared line, sending data to one of many devices, serial to parallel conversion with a register.

### Selection lines from a number

To send input number k of a multiplexer to the output, write k in binary on the select lines, highest bit first.

**Worked example.** A 32-to-1 MUX has 5 lines. For input 19: 10011.

**Steps of a K-map:** draw the map → fill in the truth table → circle the largest groups → write the expression.

**Two variables** give 4 minterms; n variables give 2ⁿ.

### Making any function with a multiplexer

A multiplexer can replace a whole group of gates. For 3 letters, use a **4-to-1** multiplexer: put A and B on the selection lines, and give each data input 0, 1, C or C′.

![F = Σ(1, 2, 6, 7) made with a 4-to-1 multiplexer: inputs C, C′, 0 and 1, selection lines A and B](/assets/diagrams/mux-function.svg)

**Worked example.** F(A, B, C) = Σ(1, 2, 6, 7)

| A B | Rows | F when C = 0, 1 | Data input |
|---|---|---|---|
| 0 0 | 0, 1 | 0, 1 | I₀ = C |
| 0 1 | 2, 3 | 1, 0 | I₁ = C′ |
| 1 0 | 4, 5 | 0, 0 | I₂ = 0 |
| 1 1 | 6, 7 | 1, 1 | I₃ = 1 |

**Rule.** A function of n letters needs a multiplexer with n − 1 selection lines, plus perhaps one NOT gate.

### Demultiplexer, decoder and multiplexer in one line each

![4-to-1 multiplexer: four 3-input AND gates, two NOT gates and one OR gate](/assets/diagrams/mux-4-to-1.svg)

*S1 and S0 open one AND gate, so only one input reaches Y.*

| Circuit | Inputs | Outputs |
|---|---|---|
| Decoder | n | 2ⁿ |
| Encoder | 2ⁿ | n |
| Multiplexer | 2ⁿ data and n select | 1 |
| Demultiplexer | 1 data and n select | 2ⁿ |

A decoder with an **enable** input works as a demultiplexer: send the data to the enable.

**Which device is it?** Look at the labels in the question.

| You see | It is |
|---|---|
| Many data inputs, some select lines, one output | Multiplexer |
| **One** data input D, select lines, many outputs | Demultiplexer |
| No data input, n inputs, 2ⁿ outputs | Decoder |
| XOR gates with one common control line | Controlled inverter |
| Two bits in, sum and carry out | Half adder |
| Three bits in, sum and carry out | Full adder |
| Two whole numbers in, a number out | Binary adder |

**Small circles on the outputs** mean **active low**: the chosen line is 0 and all the others are 1. The device keeps its name.

**ROM as logic:** a ROM with n address lines and m outputs can store any m functions of n inputs. **PLA:** AND and OR parts both programmable. **PAL:** only the AND part.

## Examples

### 20 maps and circuits with full solutions

**For a map (1 to 10)**

1. **Look at the picture.** The small number in each cell is the row of the truth table. X is a don't care.
2. **Circle the groups** of 1, 2, 4 or 8, biggest first. The edges touch.
3. **Keep the letters that stay the same** in a group. Drop the letters that change.
4. **Open the solution.** Compare your groups, your answer and your circuit.

**For a circuit (11 to 20)**

1. **Write the result beside each block**, from the inputs to the output.
2. **Write F and simplify it**, with one law beside each line.
3. **Say in words what the circuit does.** This is what the exam often asks.

**Why a letter drops out.** A pair such as A′BC + ABC is (A′ + A)BC. The complement law makes A′ + A = 1, so BC is left. A group of 4 does this twice, and a group of 8 three times.

#### K-maps: easy

**Practice 1**

![Practice 1: a two-variable K-map to solve](/assets/diagrams/kmap-practice-01.svg)

**In words:** A two-letter map with 1s in cells 1, 2 and 3.

<details><summary>Show the solution</summary>

![Answer to practice 1: the two-variable K-map with its groups](/assets/diagrams/kmap-practice-01-groups.svg)

| Group (cells) | Letters that change | Letters that stay | Term |
|---|---|---|---|
| 2, 3 | B | A = 1 | A |
| 1, 3 | A | B = 1 | B |

The lower row is one pair and the right column is another. They share cell 3, and that is allowed.

**F = A + B**

![Answer to practice 1: the simplified circuit](/assets/diagrams/kmap-practice-01-answer.svg)

**Learn from it:** Do not stop at one pair and one single cell. Always make each group as big as it can be, even when it uses a 1 again.

</details>

**Practice 2**

![Practice 2: a three-variable K-map to solve](/assets/diagrams/kmap-practice-02.svg)

**In words:** F(A, B, C) = Σ(0, 2, 4, 6).

<details><summary>Show the solution</summary>

![Answer to practice 2: the three-variable K-map with its groups](/assets/diagrams/kmap-practice-02-groups.svg)

| Group (cells) | Letters that change | Letters that stay | Term |
|---|---|---|---|
| 0, 2, 4, 6 | A, B | C = 0 | C′ |

The column 00 and the column 10 are neighbours, because the left edge touches the right edge. So all four 1s form one group.

**F = C′**

![Answer to practice 2: the simplified circuit](/assets/diagrams/kmap-practice-02-answer.svg)

**Learn from it:** The ring looks cut in two, but it is one group of 4.

</details>

**Practice 3**

![Practice 3: a three-variable K-map to solve](/assets/diagrams/kmap-practice-03.svg)

**In words:** F(A, B, C) = Σ(1, 2, 3, 6, 7).

<details><summary>Show the solution</summary>

![Answer to practice 3: the three-variable K-map with its groups](/assets/diagrams/kmap-practice-03-groups.svg)

| Group (cells) | Letters that change | Letters that stay | Term |
|---|---|---|---|
| 2, 3, 6, 7 | A, C | B = 1 | B |
| 1, 3 | B | A = 0, C = 1 | A′C |

The four 1s in the columns 11 and 10 come first. Cell 1 is left, and its only neighbour with a 1 is cell 3.

**F = B + A′C**

![Answer to practice 3: the simplified circuit](/assets/diagrams/kmap-practice-03-answer.svg)

**Learn from it:** Take the biggest group first, then look for the 1s that are still alone.

</details>

**Practice 4**

![Practice 4: three AND gates feed an OR gate](/assets/diagrams/kmap-practice-04.svg)

**In words:** Three AND gates feed an OR gate. Write F, fill a map, and draw a smaller circuit.

<details><summary>Show the solution</summary>

![Answer to practice 4: the three-variable K-map with its groups](/assets/diagrams/kmap-practice-04-groups.svg)

| Group (cells) | Letters that change | Letters that stay | Term |
|---|---|---|---|
| 0, 2 | B | A = 0, C = 0 | A′C′ |
| 6, 7 | C | A = 1, B = 1 | AB |

The three gates give A′B′C′, A′BC′ and AB, so the 1s are in the cells 0, 2, 6 and 7. Cells 2 and 6 also make a pair, BC′. Do not circle it: both of its 1s are already covered.

**F = A′C′ + AB**

![Answer to practice 4: the simplified circuit](/assets/diagrams/kmap-practice-04-answer.svg)

**Learn from it:** The old circuit has 3 AND gates, one OR gate and 5 NOT gates as drawn. The new one has 2 AND gates, one OR gate and 2 NOT gates.

</details>

#### K-maps: middle

**Practice 5**

![Practice 5: a three-variable K-map to solve](/assets/diagrams/kmap-practice-05.svg)

**In words:** F(A, B, C) = Σ(1, 3, 4, 5, 7). Give the answer as a **product of sums**.

<details><summary>Show the solution</summary>

![Answer to practice 5: the three-variable K-map with its groups](/assets/diagrams/kmap-practice-05-groups.svg)

| Group (cells) | Letters that change | Letters that stay | Term |
|---|---|---|---|
| 0, 2 | B | A = 0, C = 0 | (A + C) |
| 2, 6 | A | B = 1, C = 0 | (B′ + C) |

Group the 0s, not the 1s. In a sum, a letter that is 0 is written plain and a letter that is 1 gets a bar.

**F = (A + C)(B′ + C)**

![Answer to practice 5: the simplified circuit](/assets/diagrams/kmap-practice-05-answer.svg)

**Learn from it:** With the second distributive law, (C + A)(C + B′) = C + AB′. That is what the 1s would give. Both answers are correct; the question says which form to write.

</details>

**Practice 6**

![Practice 6: a four-variable K-map to solve](/assets/diagrams/kmap-practice-06.svg)

**In words:** F(A, B, C, D) = Σ(0, 2, 5, 7, 8, 10).

<details><summary>Show the solution</summary>

![Answer to practice 6: the four-variable K-map with its groups](/assets/diagrams/kmap-practice-06-groups.svg)

| Group (cells) | Letters that change | Letters that stay | Term |
|---|---|---|---|
| 0, 2, 8, 10 | A, C | B = 0, D = 0 | B′D′ |
| 5, 7 | C | A = 0, B = 1, D = 1 | A′BD |

The four corners are one group, because the top touches the bottom and the left touches the right. Cells 5 and 7 are the pair that is left.

**F = B′D′ + A′BD**

![Answer to practice 6: the simplified circuit](/assets/diagrams/kmap-practice-06-answer.svg)

**Learn from it:** Look at the four corners first in every four-letter map. Many exam questions hide a group there.

</details>

#### K-maps: expert

**Practice 7**

![Practice 7: a four-variable K-map to solve](/assets/diagrams/kmap-practice-07.svg)

**In words:** F(A, B, C, D) = Σ(1, 3, 5, 7, 9, 11, 12, 13).

<details><summary>Show the solution</summary>

![Answer to practice 7: the four-variable K-map with its groups](/assets/diagrams/kmap-practice-07-groups.svg)

| Group (cells) | Letters that change | Letters that stay | Term |
|---|---|---|---|
| 1, 3, 5, 7 | B, C | A = 0, D = 1 | A′D |
| 1, 3, 9, 11 | A, C | B = 0, D = 1 | B′D |
| 12, 13 | D | A = 1, B = 1, C = 0 | ABC′ |

Cell 7 can only be in the group 1, 3, 5, 7. Cell 11 can only be in 1, 3, 9, 11. Cell 12 has only one neighbour, 13. So these three groups are **essential**.

**F = A′D + B′D + ABC′**

![Answer to practice 7: the simplified circuit](/assets/diagrams/kmap-practice-07-answer.svg)

**Learn from it:** The cells 1, 5, 9, 13 are also a group of four, C′D. It is a prime implicant, but every 1 in it is already covered, so leave it out. "How many prime implicants?" gives 4 here, and "how many are essential?" gives 3.

</details>

**Practice 8**

![Practice 8: a four-variable K-map to solve](/assets/diagrams/kmap-practice-08.svg)

**In words:** The input is one decimal digit in BCD. F is 1 when the digit is **5 or more**. The cells 10 to 15 never happen, so they hold X.

<details><summary>Show the solution</summary>

![Answer to practice 8: the four-variable K-map with its groups](/assets/diagrams/kmap-practice-08-groups.svg)

| Group (cells) | Letters that change | Letters that stay | Term |
|---|---|---|---|
| 8, 9, 10, 11, 12, 13, 14, 15 | B, C, D | A = 1 | A |
| 5, 7, 13, 15 | A, C | B = 1, D = 1 | BD |
| 6, 7, 14, 15 | A, D | B = 1, C = 1 | BC |

Use an X as 1 only when it makes a group bigger. Here all six help.

**F = A + BD + BC**

![Answer to practice 8: the simplified circuit](/assets/diagrams/kmap-practice-08-answer.svg)

**Learn from it:** Without the X cells the answer would be A′BD + A′BC + AB′C′, which has 9 letters. With them it has 5.

</details>

**Practice 9**

![Practice 9: a four-variable K-map to solve](/assets/diagrams/kmap-practice-09.svg)

**In words:** F(A, B, C, D) = Π(3, 7, 8, 9, 10, 11, 15). These are the cells that hold **0**.

<details><summary>Show the solution</summary>

![Answer to practice 9: the four-variable K-map with its groups](/assets/diagrams/kmap-practice-09-groups.svg)

| Group (cells) | Letters that change | Letters that stay | Term |
|---|---|---|---|
| 3, 7, 11, 15 | A, B | C = 1, D = 1 | (C′ + D′) |
| 8, 9, 10, 11 | C, D | A = 1, B = 0 | (A′ + B) |

The column 11 is one group of 0s, and the row 10 is another.

**F = (C′ + D′)(A′ + B)**

![Answer to practice 9: the simplified circuit](/assets/diagrams/kmap-practice-09-answer.svg)

**Learn from it:** Seven 0s in two groups of four are quicker than nine 1s. Look at both before you start.

</details>

**Practice 10**

![Practice 10: a three-variable K-map to solve](/assets/diagrams/kmap-practice-10.svg)

**In words:** F(A, B, C) = Σ(0, 1, 2, 5, 6, 7). Find a shortest sum of products. How many shortest answers are there?

<details><summary>Show the solution</summary>

![Answer to practice 10: the three-variable K-map with its groups](/assets/diagrams/kmap-practice-10-groups.svg)

| Group (cells) | Letters that change | Letters that stay | Term |
|---|---|---|---|
| 0, 1 | C | A = 0, B = 0 | A′B′ |
| 5, 7 | B | A = 1, C = 1 | AC |
| 2, 6 | A | B = 1, C = 0 | BC′ |

Each 1 has exactly two neighbours, so the 1s form a ring. No pair is essential. Start with any pair and go round.

**F = A′B′ + AC + BC′**

![Answer to practice 10: the simplified circuit](/assets/diagrams/kmap-practice-10-answer.svg)

**Learn from it:** There are **two** shortest answers: A′B′ + AC + BC′, and also A′C′ + B′C + AB. In an exam, if your answer is not in the options, look for the other one. This is called a **cyclic map**.

</details>

#### Combinational circuits: easy

**Practice 11**

![Practice 11: a 2-to-1 multiplexer with B on input 0, inverted B on input 1 and A on the select line](/assets/diagrams/kmap-practice-11.svg)

**In words:** A 2-to-1 multiplexer with the select line A. I₀ = B and I₁ = B′.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | A′·B + A·B′ | Rule of a 2-to-1 multiplexer: select′·I₀ + select·I₁ |
| 2 | **A ⊕ B** | Definition of XOR |

**What it does:** It is an XOR gate. When A = 0, B passes. When A = 1, B is flipped. This is the controlled inverter again.

</details>

**Practice 12**

![Practice 12: two XOR gates in a row](/assets/diagrams/kmap-practice-12.svg)

**In words:** A and B enter an XOR gate. Its result and C enter a second XOR gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (A ⊕ B) ⊕ C | The two gates |
| 2 | (A ⊕ B)·C′ + (A ⊕ B)′·C | Definition of XOR, with P = A ⊕ B |
| 3 | (A′B + AB′)·C′ + (AB + A′B′)·C | Definition of XOR and XNOR |
| 4 | **A′BC′ + AB′C′ + ABC + A′B′C** | Distributive, twice |

**What it does:** F is 1 when the number of 1s is **odd**. It is a parity generator, and also the sum of a full adder. On a K-map the 1s look like a chessboard. No two of them touch, so nothing can be grouped.

</details>

**Practice 13**

![Practice 13: a 2-to-4 decoder; outputs 0 and 3 feed an OR gate](/assets/diagrams/kmap-practice-13.svg)

**In words:** A 2-to-4 decoder with A as the high bit. Outputs 0 and 3 feed an OR gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | A′B′ + AB | Output 0 of the decoder is A′B′, and output 3 is AB |
| 2 | **A ⊙ B** | Definition of XNOR |

**What it does:** F is 1 when A and B are equal. A decoder makes every minterm, so an OR gate can build any function from it.

</details>

#### Combinational circuits: middle

**Practice 14**

![Practice 14: two XNOR gates feed an AND gate](/assets/diagrams/kmap-practice-14.svg)

**In words:** AB is a 2-bit number, and CD is another. A and C enter one XNOR gate, B and D enter another, and an AND gate joins them.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (A ⊙ C)·(B ⊙ D) | The three gates |
| 2 | (AC + A′C′)·(BD + B′D′) | Definition of XNOR, twice |
| 3 | **ABCD + AB′CD′ + A′BC′D + A′B′C′D′** | Distributive, then commutative |

**What it does:** It is an equality comparator: F = 1 when AB = CD. Four of the 16 rows give 1: 00 with 00, 01 with 01, 10 with 10 and 11 with 11. The first line is the best form to build.

</details>

**Practice 15**

![Practice 15: a full adder whose carry input is the constant 1](/assets/diagrams/kmap-practice-15.svg)

**In words:** A full adder. Its carry input is always 1.

<details><summary>Show the solution</summary>

**S**

| Step | Expression | Law, and why |
|---|---|---|
| 1 | A ⊕ B ⊕ 1 | Sum of a full adder, with Cin = 1 |
| 2 | (A ⊕ B)′ | P ⊕ 1 = P′ |
| 3 | **A ⊙ B** | XNOR is XOR with a bar |

**Cout**

| Step | Expression | Law, and why |
|---|---|---|
| 1 | AB + 1·(A ⊕ B) | Carry of a full adder: AB + Cin(A ⊕ B) |
| 2 | AB + A′B + AB′ | Identity, then definition of XOR |
| 3 | A(B + B′) + A′B | Commutative, then distributive |
| 4 | A + A′B | Complement, then identity |
| 5 | **A + B** | Redundant literal: P + P′Q = P + Q |

**What it does:** One full adder works as an XNOR gate and an OR gate together. Check with A = B = 1: 1 + 1 + 1 = 3, which is 11, so S = 1 and Cout = 1.

</details>

**Practice 16**

![Practice 16: a 2-to-1 multiplexer feeds input 1 of a second one](/assets/diagrams/kmap-practice-16.svg)

**In words:** The first multiplexer has the select line B, with C and 1 on its inputs. Its output goes to input 1 of a second multiplexer. The second one has the select line A, and 0 on input 0.

<details><summary>Show the solution</summary>

**The first multiplexer**

| Step | Expression | Law, and why |
|---|---|---|
| 1 | B′·C + B·1 | Rule of a 2-to-1 multiplexer: select′·I₀ + select·I₁ |
| 2 | B′C + B | Identity: B·1 = B |
| 3 | **B + C** | Redundant literal: P + P′Q = P + Q |

**F**

| Step | Expression | Law, and why |
|---|---|---|
| 1 | A′·0 + A·(B + C) | The same rule for the second multiplexer |
| 2 | 0 + A(B + C) | Domination: P·0 = 0 |
| 3 | **A(B + C)** | Identity: 0 + P = P |

**What it does:** Two multiplexers built an OR gate and an AND gate, with no other gate. A 0 on an input blocks, and a 1 forces.

</details>

#### Combinational circuits: expert

**Practice 17**

![Practice 17: a 4-to-1 multiplexer with 0, C, C and 1 on its inputs and A, B on the select lines](/assets/diagrams/kmap-practice-17.svg)

**In words:** A 4-to-1 multiplexer. A is S₁ and B is S₀. The inputs I₀ to I₃ are 0, C, C and 1.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | A′B′·0 + A′B·C + AB′·C + AB·1 | Rule of a 4-to-1 multiplexer: each input has its own select pattern |
| 2 | A′BC + AB′C + AB | Domination and identity |
| 3 | A′BC + A(B′C + B) | Distributive: take A out |
| 4 | A′BC + A(B + C) | Redundant literal: P + P′Q = P + Q |
| 5 | A′BC + AB + AC | Distributive: open the bracket |
| 6 | B(A′C + A) + AC | Commutative, then distributive: take B out |
| 7 | B(A + C) + AC | Redundant literal: P + P′Q = P + Q |
| 8 | **AB + BC + AC** | Distributive, then commutative |

**What it does:** It is the **majority** circuit: F = 1 when at least two inputs are 1. It is also the carry of a full adder.

</details>

**Practice 18**

![Practice 18: a 3-to-8 decoder; outputs 0 and 7 feed a NOR gate](/assets/diagrams/kmap-practice-18.svg)

**In words:** A 3-to-8 decoder with A as the high bit. Outputs 0 and 7 feed a **NOR** gate.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | (A′B′C′ + ABC)′ | Output 0 is A′B′C′, output 7 is ABC, and the gate is NOR |
| 2 | (A′B′C′)′·(ABC)′ | De Morgan: break the bar, change the sign |
| 3 | (A + B + C)(A′ + B′ + C′) | De Morgan on both brackets, then involution |
| 4 | AA′ + AB′ + AC′ + A′B + BB′ + BC′ + A′C + B′C + CC′ | Distributive: every letter with every letter |
| 5 | AB′ + AC′ + A′B + BC′ + A′C + B′C | Complement: AA′ = BB′ = CC′ = 0 |
| 6 | **AB′ + BC′ + A′C** | Consensus, three times: AC′, A′B and B′C are not needed |

**What it does:** F is 1 when the three inputs are **not all equal**. The NOR gate removes rows, so F = Σ(1, 2, 3, 4, 5, 6). Two outputs with NOR are cheaper than six outputs with OR.

</details>

**Practice 19**

![Practice 19: an XNOR gate, two AND gates and an OR gate](/assets/diagrams/kmap-practice-19.svg)

**In words:** AB is a 2-bit number, and CD is another. One AND gate has A and C′. The other has A ⊙ C, B and D′. An OR gate joins them.

<details><summary>Show the solution</summary>

| Step | Expression | Law, and why |
|---|---|---|
| 1 | AC′ + (A ⊙ C)·B·D′ | The gates |
| 2 | AC′ + (AC + A′C′)·BD′ | Definition of XNOR |
| 3 | AC′ + ABCD′ + A′BC′D′ | Distributive, then commutative |
| 4 | A(C′ + CBD′) + A′BC′D′ | Distributive: take A out |
| 5 | A(C′ + BD′) + A′BC′D′ | Redundant literal: P + P′Q = P + Q |
| 6 | AC′ + ABD′ + A′BC′D′ | Distributive |
| 7 | C′(A + A′BD′) + ABD′ | Commutative, then distributive: take C′ out |
| 8 | C′(A + BD′) + ABD′ | Redundant literal: P + P′Q = P + Q |
| 9 | **AC′ + BC′D′ + ABD′** | Distributive, then commutative |

**What it does:** It is a comparator: F = 1 when AB is **greater than** CD. The first part looks at the high bits. The second part looks at the low bits, but only when the high bits are equal. Six of the 16 rows give 1.

</details>

**Practice 20**

![4-bit adder-subtractor: four full adders, with an XOR gate on each B input and a control line M](/assets/diagrams/adder-subtractor.svg)

**In words:** The 4-bit adder-subtractor. A₃A₂A₁A₀ = 0101, B₃B₂B₁B₀ = 0111 and M = 1. Find S₃S₂S₁S₀ and the last carry C₄. What do they mean?

<details><summary>Show the solution</summary>

M = 1 does two jobs. The XOR gates flip B, because P ⊕ 1 = P′. M is also the first carry. So the circuit finds A + B′ + 1, which is A − B in 2's complement.

Work from column 0, on the right:

| Column | A | B | B ⊕ 1 | Carry in | Total | S | Carry out |
|---|---|---|---|---|---|---|---|
| 0 | 1 | 1 | 0 | 1 | 2 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 | 1 | 1 | 0 |
| 2 | 1 | 1 | 0 | 0 | 1 | 1 | 0 |
| 3 | 0 | 0 | 1 | 0 | 1 | 1 | 0 |

**S = 1110 and C₄ = 0.**

- The circuit found 5 − 7. As a signed number, 1110 is −8 + 4 + 2 = **−2**, which is right.
- For unsigned numbers, C₄ = 0 in a subtraction means that a **borrow** was needed: A is smaller than B. C₄ = 1 means that A is equal to B or greater.

**What it does:** the same four full adders add when M = 0 and subtract when M = 1.

</details>

**To become quick:** give a three-letter map 30 seconds and a four-letter map one minute. After each one, put one 1-cell and one 0-cell into your answer. If both agree with the map, go on.

More step-by-step work with gates is in [Practise: 20 circuits with full solutions](/content/paper-2/unit-02/01-logic-gates-and-boolean-algebra.md#20-circuits-with-full-solutions).

### Three-variable K-maps

Column order is 00, 01, 11, 10. Make groups of 8, 4, 2 or 1, as large as possible. The letters that do not change stay.

**1.** Simplify F(A, B, C) = Σm(1, 3, 5, 7).

<details><summary>Show the working</summary>

- Group of 4 (1, 3, 5, 7) gives C
- **F = C**

</details>

**2.** Simplify F(A, B, C) = Σm(1, 6, 7).

<details><summary>Show the working</summary>

- Pair (6, 7) gives AB
- Single cell (1) gives A′B′C
- **F = AB + A′B′C**

</details>

**3.** Simplify F(A, B, C) = Σm(1, 3, 4, 5, 6, 7).

<details><summary>Show the working</summary>

- Group of 4 (1, 3, 5, 7) gives C
- Group of 4 (4, 5, 6, 7) gives A
- **F = C + A**

</details>

**4.** Simplify F(A, B, C) = Σm(0, 1, 7).

<details><summary>Show the working</summary>

- Pair (0, 1) gives A′B′
- Single cell (7) gives ABC
- **F = A′B′ + ABC**

</details>

**5.** Simplify F(A, B, C) = Σm(0, 2, 3, 6, 7).

<details><summary>Show the working</summary>

- Group of 4 (2, 3, 6, 7) gives B
- Pair (0, 2) gives A′C′
- **F = B + A′C′**

</details>

**6.** Simplify F(A, B, C) = Σm(1, 3, 4).

<details><summary>Show the working</summary>

- Pair (1, 3) gives A′C
- Single cell (4) gives AB′C′
- **F = A′C + AB′C′**

</details>

**7.** Simplify F(A, B, C) = Σm(0, 1, 2, 4, 5, 7).

<details><summary>Show the working</summary>

- Group of 4 (0, 1, 4, 5) gives B′
- Pair (0, 2) gives A′C′
- Pair (5, 7) gives AC
- **F = B′ + A′C′ + AC**

</details>

**8.** Simplify F(A, B, C) = Σm(4, 5, 7).

<details><summary>Show the working</summary>

- Pair (4, 5) gives AB′
- Pair (5, 7) gives AC
- **F = AB′ + AC**

</details>

**9.** Simplify F(A, B, C) = Σm(0, 2, 4, 6).

<details><summary>Show the working</summary>

- Group of 4 (0, 2, 4, 6) gives C′
- **F = C′**

</details>

**10.** Simplify F(A, B, C) = Σm(1, 5, 7).

<details><summary>Show the working</summary>

- Pair (1, 5) gives B′C
- Pair (5, 7) gives AC
- **F = B′C + AC**

</details>

**11.** Simplify F(A, B, C) = Σm(3, 4, 5, 7).

<details><summary>Show the working</summary>

- Pair (4, 5) gives AB′
- Pair (3, 7) gives BC
- **F = AB′ + BC**

</details>

**12.** Simplify F(A, B, C) = Σm(1, 3, 4, 5, 6).

<details><summary>Show the working</summary>

- Pair (1, 5) gives B′C
- Pair (1, 3) gives A′C
- Pair (4, 6) gives AC′
- **F = B′C + A′C + AC′** (another answer of the same size is also correct)

</details>

**13.** Simplify F(A, B, C) = Σm(2, 5, 7).

<details><summary>Show the working</summary>

- Pair (5, 7) gives AC
- Single cell (2) gives A′BC′
- **F = AC + A′BC′**

</details>

**14.** Simplify F(A, B, C) = Σm(1, 2, 3, 4, 6, 7).

<details><summary>Show the working</summary>

- Group of 4 (2, 3, 6, 7) gives B
- Pair (1, 3) gives A′C
- Pair (4, 6) gives AC′
- **F = B + A′C + AC′**

</details>

**15.** Simplify F(A, B, C) = Σm(1, 2, 3).

<details><summary>Show the working</summary>

- Pair (1, 3) gives A′C
- Pair (2, 3) gives A′B
- **F = A′C + A′B**

</details>

**16.** Simplify F(A, B, C) = Σm(0, 2, 3, 5, 6).

<details><summary>Show the working</summary>

- Pair (0, 2) gives A′C′
- Pair (2, 3) gives A′B
- Pair (2, 6) gives BC′
- Single cell (5) gives AB′C
- **F = A′C′ + A′B + BC′ + AB′C**

</details>

**17.** Simplify F(A, B, C) = Σm(0, 1, 2, 3, 5, 7).

<details><summary>Show the working</summary>

- Group of 4 (1, 3, 5, 7) gives C
- Group of 4 (0, 1, 2, 3) gives A′
- **F = C + A′**

</details>

**18.** Simplify F(A, B, C) = Σm(1, 3, 6).

<details><summary>Show the working</summary>

- Pair (1, 3) gives A′C
- Single cell (6) gives ABC′
- **F = A′C + ABC′**

</details>

**19.** Simplify F(A, B, C) = Σm(0, 1, 2, 3, 7).

<details><summary>Show the working</summary>

- Group of 4 (0, 1, 2, 3) gives A′
- Pair (3, 7) gives BC
- **F = A′ + BC**

</details>

**20.** Simplify F(A, B, C) = Σm(0, 1, 2, 3, 4, 5).

<details><summary>Show the working</summary>

- Group of 4 (0, 1, 2, 3) gives A′
- Group of 4 (0, 1, 4, 5) gives B′
- **F = A′ + B′**

</details>

### Four-variable K-maps

Look for groups of 8, then 4, then 2. The edges touch each other, and so do the four corners (0, 2, 8, 10).

**1.** Simplify F(A, B, C, D) = Σm(0, 2, 4, 5, 8, 10, 11, 13).

<details><summary>Show the working</summary>

- Group of 4 (0, 2, 8, 10) gives B′D′
- Pair (5, 13) gives BC′D
- Pair (0, 4) gives A′C′D′
- Pair (10, 11) gives AB′C
- **F = B′D′ + BC′D + A′C′D′ + AB′C** (another answer of the same size is also correct)

</details>

**2.** Simplify F(A, B, C, D) = Σm(0, 1, 2, 3, 4, 6, 11, 12, 14, 15).

<details><summary>Show the working</summary>

- Group of 4 (4, 6, 12, 14) gives BD′
- Group of 4 (0, 1, 2, 3) gives A′B′
- Pair (11, 15) gives ACD
- **F = BD′ + A′B′ + ACD**

</details>

**3.** Simplify F(A, B, C, D) = Σm(1, 3, 4, 5, 6, 9, 11, 12, 13, 14).

<details><summary>Show the working</summary>

- Group of 4 (4, 5, 12, 13) gives BC′
- Group of 4 (4, 6, 12, 14) gives BD′
- Group of 4 (1, 3, 9, 11) gives B′D
- **F = BC′ + BD′ + B′D** (another answer of the same size is also correct)

</details>

**4.** Simplify F(A, B, C, D) = Σm(0, 6, 11, 13, 15).

<details><summary>Show the working</summary>

- Pair (13, 15) gives ABD
- Pair (11, 15) gives ACD
- Single cell (6) gives A′BCD′
- Single cell (0) gives A′B′C′D′
- **F = ABD + ACD + A′BCD′ + A′B′C′D′**

</details>

**5.** Simplify F(A, B, C, D) = Σm(0, 1, 2, 3, 6, 9, 13, 15).

<details><summary>Show the working</summary>

- Group of 4 (0, 1, 2, 3) gives A′B′
- Pair (2, 6) gives A′CD′
- Pair (13, 15) gives ABD
- Pair (1, 9) gives B′C′D
- **F = A′B′ + A′CD′ + ABD + B′C′D** (another answer of the same size is also correct)

</details>

**6.** Simplify F(A, B, C, D) = Σm(3, 5, 6, 13, 14).

<details><summary>Show the working</summary>

- Pair (6, 14) gives BCD′
- Pair (5, 13) gives BC′D
- Single cell (3) gives A′B′CD
- **F = BCD′ + BC′D + A′B′CD**

</details>

**7.** Simplify F(A, B, C, D) = Σm(0, 2, 8, 13, 15).

<details><summary>Show the working</summary>

- Pair (13, 15) gives ABD
- Pair (0, 2) gives A′B′D′
- Pair (0, 8) gives B′C′D′
- **F = ABD + A′B′D′ + B′C′D′**

</details>

**8.** Simplify F(A, B, C, D) = Σm(1, 3, 6, 8, 15).

<details><summary>Show the working</summary>

- Pair (1, 3) gives A′B′D
- Single cell (15) gives ABCD
- Single cell (8) gives AB′C′D′
- Single cell (6) gives A′BCD′
- **F = A′B′D + ABCD + AB′C′D′ + A′BCD′**

</details>

**9.** Simplify F(A, B, C, D) = Σm(1, 2, 6, 9, 10, 11, 12, 14).

<details><summary>Show the working</summary>

- Group of 4 (2, 6, 10, 14) gives CD′
- Pair (12, 14) gives ABD′
- Pair (1, 9) gives B′C′D
- Pair (10, 11) gives AB′C
- **F = CD′ + ABD′ + B′C′D + AB′C** (another answer of the same size is also correct)

</details>

**10.** Simplify F(A, B, C, D) = Σm(2, 3, 9, 12, 14).

<details><summary>Show the working</summary>

- Pair (2, 3) gives A′B′C
- Pair (12, 14) gives ABD′
- Single cell (9) gives AB′C′D
- **F = A′B′C + ABD′ + AB′C′D**

</details>

**11.** Simplify F(A, B, C, D) = Σm(1, 5, 8, 9, 10, 11, 12, 13, 15).

<details><summary>Show the working</summary>

- Group of 4 (1, 5, 9, 13) gives C′D
- Group of 4 (8, 9, 10, 11) gives AB′
- Group of 4 (8, 9, 12, 13) gives AC′
- Group of 4 (9, 11, 13, 15) gives AD
- **F = C′D + AB′ + AC′ + AD**

</details>

**12.** Simplify F(A, B, C, D) = Σm(3, 6, 7, 11, 13).

<details><summary>Show the working</summary>

- Pair (6, 7) gives A′BC
- Pair (3, 11) gives B′CD
- Single cell (13) gives ABC′D
- **F = A′BC + B′CD + ABC′D**

</details>

**13.** Simplify F(A, B, C, D) = Σm(1, 4, 5, 10, 14, 15).

<details><summary>Show the working</summary>

- Pair (14, 15) gives ABC
- Pair (10, 14) gives ACD′
- Pair (4, 5) gives A′BC′
- Pair (1, 5) gives A′C′D
- **F = ABC + ACD′ + A′BC′ + A′C′D**

</details>

**14.** Simplify F(A, B, C, D) = Σm(0, 3, 6, 8, 12, 13, 14).

<details><summary>Show the working</summary>

- Pair (12, 13) gives ABC′
- Pair (6, 14) gives BCD′
- Pair (0, 8) gives B′C′D′
- Single cell (3) gives A′B′CD
- **F = ABC′ + BCD′ + B′C′D′ + A′B′CD**

</details>

**15.** Simplify F(A, B, C, D) = Σm(0, 1, 2, 5, 9, 10, 11).

<details><summary>Show the working</summary>

- Pair (0, 1) gives A′B′C′
- Pair (9, 11) gives AB′D
- Pair (1, 5) gives A′C′D
- Pair (2, 10) gives B′CD′
- **F = A′B′C′ + AB′D + A′C′D + B′CD′** (another answer of the same size is also correct)

</details>

**16.** Simplify F(A, B, C, D) = Σm(1, 2, 3, 6, 7, 8, 13).

<details><summary>Show the working</summary>

- Group of 4 (2, 3, 6, 7) gives A′C
- Pair (1, 3) gives A′B′D
- Single cell (13) gives ABC′D
- Single cell (8) gives AB′C′D′
- **F = A′C + A′B′D + ABC′D + AB′C′D′**

</details>

**17.** Simplify F(A, B, C, D) = Σm(1, 4, 5, 7, 9, 10, 11, 13, 15).

<details><summary>Show the working</summary>

- Group of 4 (1, 5, 9, 13) gives C′D
- Group of 4 (5, 7, 13, 15) gives BD
- Pair (4, 5) gives A′BC′
- Pair (10, 11) gives AB′C
- **F = C′D + BD + A′BC′ + AB′C**

</details>

**18.** Simplify F(A, B, C, D) = Σm(2, 8, 10, 13, 15).

<details><summary>Show the working</summary>

- Pair (13, 15) gives ABD
- Pair (8, 10) gives AB′D′
- Pair (2, 10) gives B′CD′
- **F = ABD + AB′D′ + B′CD′**

</details>

**19.** Simplify F(A, B, C, D) = Σm(0, 3, 5, 12, 14).

<details><summary>Show the working</summary>

- Pair (12, 14) gives ABD′
- Single cell (5) gives A′BC′D
- Single cell (3) gives A′B′CD
- Single cell (0) gives A′B′C′D′
- **F = ABD′ + A′BC′D + A′B′CD + A′B′C′D′**

</details>

**20.** Simplify F(A, B, C, D) = Σm(5, 7, 8, 9, 11, 14).

<details><summary>Show the working</summary>

- Pair (5, 7) gives A′BD
- Pair (8, 9) gives AB′C′
- Pair (9, 11) gives AB′D
- Single cell (14) gives ABCD′
- **F = A′BD + AB′C′ + AB′D + ABCD′**

</details>

### K-maps with don’t-cares

Use a don’t-care cell only when it makes a group bigger. You need not cover it.

**1.** Simplify F(A, B, C, D) = Σm(0, 3, 4, 9, 12, 13) with don’t-cares d(1, 6, 7).

<details><summary>Show the working</summary>

- Pair (0, 1) gives A′B′C′
- Pair (3, 7) gives A′CD
- Pair (4, 12) gives BC′D′
- Pair (9, 13) gives AC′D
- **F = A′B′C′ + A′CD + BC′D′ + AC′D** (another answer of the same size is also correct)

</details>

**2.** Simplify F(A, B, C, D) = Σm(3, 5, 15) with don’t-cares d(1, 7, 8).

<details><summary>Show the working</summary>

- Group of 4 (1, 3, 5, 7) gives A′D
- Pair (7, 15) gives BCD
- **F = A′D + BCD**

</details>

**3.** Simplify F(A, B, C, D) = Σm(2, 5, 9, 13, 14) with don’t-cares d(1, 6).

<details><summary>Show the working</summary>

- Group of 4 (1, 5, 9, 13) gives C′D
- Pair (2, 6) gives A′CD′
- Pair (6, 14) gives BCD′
- **F = C′D + A′CD′ + BCD′**

</details>

**4.** Simplify F(A, B, C, D) = Σm(2, 4, 5, 7, 10, 12) with don’t-cares d(8).

<details><summary>Show the working</summary>

- Pair (2, 10) gives B′CD′
- Pair (4, 12) gives BC′D′
- Pair (5, 7) gives A′BD
- **F = B′CD′ + BC′D′ + A′BD**

</details>

**5.** Simplify F(A, B, C, D) = Σm(0, 3, 6, 9, 11, 13, 15) with don’t-cares d(7).

<details><summary>Show the working</summary>

- Group of 4 (3, 7, 11, 15) gives CD
- Group of 4 (9, 11, 13, 15) gives AD
- Pair (6, 7) gives A′BC
- Single cell (0) gives A′B′C′D′
- **F = CD + AD + A′BC + A′B′C′D′**

</details>

**6.** Simplify F(A, B, C, D) = Σm(3, 12, 13) with don’t-cares d(5, 8, 9).

<details><summary>Show the working</summary>

- Group of 4 (8, 9, 12, 13) gives AC′
- Single cell (3) gives A′B′CD
- **F = AC′ + A′B′CD**

</details>

**7.** Simplify F(A, B, C, D) = Σm(1, 2, 5, 6, 7, 8, 9, 10) with don’t-cares d(14).

<details><summary>Show the working</summary>

- Group of 4 (2, 6, 10, 14) gives CD′
- Pair (5, 7) gives A′BD
- Pair (8, 9) gives AB′C′
- Pair (1, 9) gives B′C′D
- **F = CD′ + A′BD + AB′C′ + B′C′D** (another answer of the same size is also correct)

</details>

**8.** Simplify F(A, B, C, D) = Σm(0, 1, 4, 8, 9, 14, 15) with don’t-cares d(7).

<details><summary>Show the working</summary>

- Group of 4 (0, 1, 8, 9) gives B′C′
- Pair (14, 15) gives ABC
- Pair (0, 4) gives A′C′D′
- **F = B′C′ + ABC + A′C′D′**

</details>

**9.** Simplify F(A, B, C, D) = Σm(1, 2, 5, 9, 14) with don’t-cares d(12).

<details><summary>Show the working</summary>

- Pair (1, 9) gives B′C′D
- Pair (12, 14) gives ABD′
- Pair (1, 5) gives A′C′D
- Single cell (2) gives A′B′CD′
- **F = B′C′D + ABD′ + A′C′D + A′B′CD′**

</details>

**10.** Simplify F(A, B, C, D) = Σm(6, 7, 11, 13, 15) with don’t-cares d(3, 5, 12).

<details><summary>Show the working</summary>

- Group of 4 (3, 7, 11, 15) gives CD
- Group of 4 (5, 7, 13, 15) gives BD
- Pair (6, 7) gives A′BC
- **F = CD + BD + A′BC**

</details>

**11.** Simplify F(A, B, C, D) = Σm(1, 2, 7, 8, 15) with don’t-cares d(4, 9).

<details><summary>Show the working</summary>

- Pair (8, 9) gives AB′C′
- Pair (1, 9) gives B′C′D
- Pair (7, 15) gives BCD
- Single cell (2) gives A′B′CD′
- **F = AB′C′ + B′C′D + BCD + A′B′CD′**

</details>

**12.** Simplify F(A, B, C, D) = Σm(2, 7, 11, 15) with don’t-cares d(5, 12).

<details><summary>Show the working</summary>

- Pair (11, 15) gives ACD
- Pair (7, 15) gives BCD
- Single cell (2) gives A′B′CD′
- **F = ACD + BCD + A′B′CD′** (another answer of the same size is also correct)

</details>

**13.** Simplify F(A, B, C, D) = Σm(5, 8, 11, 13, 15) with don’t-cares d(0).

<details><summary>Show the working</summary>

- Pair (0, 8) gives B′C′D′
- Pair (11, 15) gives ACD
- Pair (5, 13) gives BC′D
- **F = B′C′D′ + ACD + BC′D**

</details>

**14.** Simplify F(A, B, C, D) = Σm(2, 6, 9) with don’t-cares d(7, 8).

<details><summary>Show the working</summary>

- Pair (2, 6) gives A′CD′
- Pair (8, 9) gives AB′C′
- **F = A′CD′ + AB′C′**

</details>

**15.** Simplify F(A, B, C, D) = Σm(4, 8, 9, 10, 11, 13, 15) with don’t-cares d(7).

<details><summary>Show the working</summary>

- Group of 4 (8, 9, 10, 11) gives AB′
- Group of 4 (9, 11, 13, 15) gives AD
- Single cell (4) gives A′BC′D′
- **F = AB′ + AD + A′BC′D′**

</details>

**16.** Simplify F(A, B, C, D) = Σm(2, 6, 12) with don’t-cares d(7, 10, 15).

<details><summary>Show the working</summary>

- Pair (2, 6) gives A′CD′
- Single cell (12) gives ABC′D′
- **F = A′CD′ + ABC′D′**

</details>

**17.** Simplify F(A, B, C, D) = Σm(1, 2, 6, 7, 12, 14, 15) with don’t-cares d(8, 11).

<details><summary>Show the working</summary>

- Group of 4 (6, 7, 14, 15) gives BC
- Pair (2, 6) gives A′CD′
- Pair (8, 12) gives AC′D′
- Single cell (1) gives A′B′C′D
- **F = BC + A′CD′ + AC′D′ + A′B′C′D** (another answer of the same size is also correct)

</details>

**18.** Simplify F(A, B, C, D) = Σm(1, 8, 15) with don’t-cares d(0, 7).

<details><summary>Show the working</summary>

- Pair (0, 1) gives A′B′C′
- Pair (0, 8) gives B′C′D′
- Pair (7, 15) gives BCD
- **F = A′B′C′ + B′C′D′ + BCD**

</details>

**19.** Simplify F(A, B, C, D) = Σm(1, 7, 9, 12) with don’t-cares d(4).

<details><summary>Show the working</summary>

- Pair (1, 9) gives B′C′D
- Pair (4, 12) gives BC′D′
- Single cell (7) gives A′BCD
- **F = B′C′D + BC′D′ + A′BCD**

</details>

**20.** Simplify F(A, B, C, D) = Σm(4, 5, 6, 7, 8, 14) with don’t-cares d(12, 13).

<details><summary>Show the working</summary>

- Group of 4 (4, 6, 12, 14) gives BD′
- Group of 4 (4, 5, 6, 7) gives A′B
- Pair (8, 12) gives AC′D′
- **F = BD′ + A′B + AC′D′**

</details>

### Multiplexer outputs and functions

The select lines are a binary number that picks one data input. The inputs tied to 1 are the minterms.

**1.** An 8×1 multiplexer has data inputs I₀ to I₇ = 1, 1, 0, 0, 1, 0, 0, 1. The select lines are A, B, C = 1, 0, 0. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 100 in binary is 4, so input I₄ is passed on.
- **Output = 1**
- The inputs tied to 1 are 0, 1, 4, 7, so **F = Σm(0, 1, 4, 7)**

</details>

**2.** A 4×1 multiplexer has data inputs I₀ to I₃ = 0, 0, 1, 1. The select lines are A, B = 0, 1. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 01 in binary is 1, so input I₁ is passed on.
- **Output = 0**
- The inputs tied to 1 are 2, 3, so **F = Σm(2, 3)**

</details>

**3.** A 4×1 multiplexer has data inputs I₀ to I₃ = 1, 1, 1, 0. The select lines are A, B = 0, 1. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 01 in binary is 1, so input I₁ is passed on.
- **Output = 1**
- The inputs tied to 1 are 0, 1, 2, so **F = Σm(0, 1, 2)**

</details>

**4.** An 8×1 multiplexer has data inputs I₀ to I₇ = 1, 0, 0, 1, 1, 1, 0, 1. The select lines are A, B, C = 1, 0, 1. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 101 in binary is 5, so input I₅ is passed on.
- **Output = 1**
- The inputs tied to 1 are 0, 3, 4, 5, 7, so **F = Σm(0, 3, 4, 5, 7)**

</details>

**5.** A 4×1 multiplexer has data inputs I₀ to I₃ = 1, 0, 0, 0. The select lines are A, B = 1, 1. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 11 in binary is 3, so input I₃ is passed on.
- **Output = 0**
- The inputs tied to 1 are 0, so **F = Σm(0)**

</details>

**6.** A 4×1 multiplexer has data inputs I₀ to I₃ = 1, 1, 0, 0. The select lines are A, B = 0, 0. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 00 in binary is 0, so input I₀ is passed on.
- **Output = 1**
- The inputs tied to 1 are 0, 1, so **F = Σm(0, 1)**

</details>

**7.** A 4×1 multiplexer has data inputs I₀ to I₃ = 0, 0, 1, 1. The select lines are A, B = 1, 1. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 11 in binary is 3, so input I₃ is passed on.
- **Output = 1**
- The inputs tied to 1 are 2, 3, so **F = Σm(2, 3)**

</details>

**8.** An 8×1 multiplexer has data inputs I₀ to I₇ = 0, 0, 1, 1, 0, 1, 1, 0. The select lines are A, B, C = 1, 1, 0. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 110 in binary is 6, so input I₆ is passed on.
- **Output = 1**
- The inputs tied to 1 are 2, 3, 5, 6, so **F = Σm(2, 3, 5, 6)**

</details>

**9.** An 8×1 multiplexer has data inputs I₀ to I₇ = 1, 0, 0, 1, 0, 0, 1, 1. The select lines are A, B, C = 0, 0, 1. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 001 in binary is 1, so input I₁ is passed on.
- **Output = 0**
- The inputs tied to 1 are 0, 3, 6, 7, so **F = Σm(0, 3, 6, 7)**

</details>

**10.** An 8×1 multiplexer has data inputs I₀ to I₇ = 1, 0, 0, 1, 1, 0, 0, 0. The select lines are A, B, C = 1, 1, 0. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 110 in binary is 6, so input I₆ is passed on.
- **Output = 0**
- The inputs tied to 1 are 0, 3, 4, so **F = Σm(0, 3, 4)**

</details>

**11.** A 4×1 multiplexer has data inputs I₀ to I₃ = 0, 0, 0, 1. The select lines are A, B = 1, 0. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 10 in binary is 2, so input I₂ is passed on.
- **Output = 0**
- The inputs tied to 1 are 3, so **F = Σm(3)**

</details>

**12.** A 4×1 multiplexer has data inputs I₀ to I₃ = 1, 1, 1, 0. The select lines are A, B = 0, 0. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 00 in binary is 0, so input I₀ is passed on.
- **Output = 1**
- The inputs tied to 1 are 0, 1, 2, so **F = Σm(0, 1, 2)**

</details>

**13.** An 8×1 multiplexer has data inputs I₀ to I₇ = 0, 1, 0, 1, 0, 0, 1, 0. The select lines are A, B, C = 0, 1, 1. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 011 in binary is 3, so input I₃ is passed on.
- **Output = 1**
- The inputs tied to 1 are 1, 3, 6, so **F = Σm(1, 3, 6)**

</details>

**14.** A 4×1 multiplexer has data inputs I₀ to I₃ = 0, 0, 1, 1. The select lines are A, B = 0, 0. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 00 in binary is 0, so input I₀ is passed on.
- **Output = 0**
- The inputs tied to 1 are 2, 3, so **F = Σm(2, 3)**

</details>

**15.** An 8×1 multiplexer has data inputs I₀ to I₇ = 0, 0, 0, 0, 1, 0, 1, 1. The select lines are A, B, C = 1, 1, 0. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 110 in binary is 6, so input I₆ is passed on.
- **Output = 1**
- The inputs tied to 1 are 4, 6, 7, so **F = Σm(4, 6, 7)**

</details>

**16.** An 8×1 multiplexer has data inputs I₀ to I₇ = 1, 0, 0, 0, 0, 1, 0, 1. The select lines are A, B, C = 0, 1, 1. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 011 in binary is 3, so input I₃ is passed on.
- **Output = 0**
- The inputs tied to 1 are 0, 5, 7, so **F = Σm(0, 5, 7)**

</details>

**17.** A 4×1 multiplexer has data inputs I₀ to I₃ = 0, 1, 0, 1. The select lines are A, B = 1, 0. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 10 in binary is 2, so input I₂ is passed on.
- **Output = 0**
- The inputs tied to 1 are 1, 3, so **F = Σm(1, 3)**

</details>

**18.** A 4×1 multiplexer has data inputs I₀ to I₃ = 0, 0, 1, 1. The select lines are A, B = 1, 0. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 10 in binary is 2, so input I₂ is passed on.
- **Output = 1**
- The inputs tied to 1 are 2, 3, so **F = Σm(2, 3)**

</details>

**19.** A 4×1 multiplexer has data inputs I₀ to I₃ = 0, 0, 1, 0. The select lines are A, B = 1, 0. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 10 in binary is 2, so input I₂ is passed on.
- **Output = 1**
- The inputs tied to 1 are 2, so **F = Σm(2)**

</details>

**20.** An 8×1 multiplexer has data inputs I₀ to I₇ = 0, 0, 0, 1, 1, 0, 0, 1. The select lines are A, B, C = 1, 0, 1. Find the output, and the function it makes.

<details><summary>Show the working</summary>

- 101 in binary is 5, so input I₅ is passed on.
- **Output = 0**
- The inputs tied to 1 are 3, 4, 7, so **F = Σm(3, 4, 7)**

</details>

### Ripple-carry adder, bit by bit

Each full adder adds two bits and the carry from the right.

**1.** A 4-bit ripple-carry adder gets A = 1111, B = 1000 and carry-in 1. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 1 + 0 + carry 1 = 2, so sum 0, carry 1
- Bit 1: 1 + 0 + carry 1 = 2, so sum 0, carry 1
- Bit 2: 1 + 0 + carry 1 = 2, so sum 0, carry 1
- Bit 3: 1 + 1 + carry 1 = 3, so sum 1, carry 1
- **Sum = 1000, carry-out = 1** (check: 15 + 8 + 1 = 24)

</details>

**2.** A 4-bit ripple-carry adder gets A = 0100, B = 1100 and carry-in 0. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 0 + 0 + carry 0 = 0, so sum 0, carry 0
- Bit 1: 0 + 0 + carry 0 = 0, so sum 0, carry 0
- Bit 2: 1 + 1 + carry 0 = 2, so sum 0, carry 1
- Bit 3: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- **Sum = 0000, carry-out = 1** (check: 4 + 12 + 0 = 16)

</details>

**3.** A 4-bit ripple-carry adder gets A = 1011, B = 1111 and carry-in 1. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 1 + 1 + carry 1 = 3, so sum 1, carry 1
- Bit 1: 1 + 1 + carry 1 = 3, so sum 1, carry 1
- Bit 2: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- Bit 3: 1 + 1 + carry 1 = 3, so sum 1, carry 1
- **Sum = 1011, carry-out = 1** (check: 11 + 15 + 1 = 27)

</details>

**4.** A 4-bit ripple-carry adder gets A = 1110, B = 0111 and carry-in 0. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- Bit 1: 1 + 1 + carry 0 = 2, so sum 0, carry 1
- Bit 2: 1 + 1 + carry 1 = 3, so sum 1, carry 1
- Bit 3: 1 + 0 + carry 1 = 2, so sum 0, carry 1
- **Sum = 0101, carry-out = 1** (check: 14 + 7 + 0 = 21)

</details>

**5.** A 4-bit ripple-carry adder gets A = 0100, B = 1110 and carry-in 1. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 0 + 0 + carry 1 = 1, so sum 1, carry 0
- Bit 1: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- Bit 2: 1 + 1 + carry 0 = 2, so sum 0, carry 1
- Bit 3: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- **Sum = 0011, carry-out = 1** (check: 4 + 14 + 1 = 19)

</details>

**6.** A 4-bit ripple-carry adder gets A = 0101, B = 1010 and carry-in 0. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- Bit 1: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- Bit 2: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- Bit 3: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- **Sum = 1111, carry-out = 0** (check: 5 + 10 + 0 = 15)

</details>

**7.** A 4-bit ripple-carry adder gets A = 0001, B = 0110 and carry-in 0. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- Bit 1: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- Bit 2: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- Bit 3: 0 + 0 + carry 0 = 0, so sum 0, carry 0
- **Sum = 0111, carry-out = 0** (check: 1 + 6 + 0 = 7)

</details>

**8.** A 4-bit ripple-carry adder gets A = 1010, B = 1100 and carry-in 0. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 0 + 0 + carry 0 = 0, so sum 0, carry 0
- Bit 1: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- Bit 2: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- Bit 3: 1 + 1 + carry 0 = 2, so sum 0, carry 1
- **Sum = 0110, carry-out = 1** (check: 10 + 12 + 0 = 22)

</details>

**9.** A 4-bit ripple-carry adder gets A = 0000, B = 0001 and carry-in 0. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- Bit 1: 0 + 0 + carry 0 = 0, so sum 0, carry 0
- Bit 2: 0 + 0 + carry 0 = 0, so sum 0, carry 0
- Bit 3: 0 + 0 + carry 0 = 0, so sum 0, carry 0
- **Sum = 0001, carry-out = 0** (check: 0 + 1 + 0 = 1)

</details>

**10.** A 4-bit ripple-carry adder gets A = 0010, B = 1101 and carry-in 1. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- Bit 1: 1 + 0 + carry 1 = 2, so sum 0, carry 1
- Bit 2: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- Bit 3: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- **Sum = 0000, carry-out = 1** (check: 2 + 13 + 1 = 16)

</details>

**11.** A 4-bit ripple-carry adder gets A = 0011, B = 1101 and carry-in 0. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 1 + 1 + carry 0 = 2, so sum 0, carry 1
- Bit 1: 1 + 0 + carry 1 = 2, so sum 0, carry 1
- Bit 2: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- Bit 3: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- **Sum = 0000, carry-out = 1** (check: 3 + 13 + 0 = 16)

</details>

**12.** A 4-bit ripple-carry adder gets A = 1010, B = 0101 and carry-in 0. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- Bit 1: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- Bit 2: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- Bit 3: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- **Sum = 1111, carry-out = 0** (check: 10 + 5 + 0 = 15)

</details>

**13.** A 4-bit ripple-carry adder gets A = 0101, B = 0010 and carry-in 1. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 1 + 0 + carry 1 = 2, so sum 0, carry 1
- Bit 1: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- Bit 2: 1 + 0 + carry 1 = 2, so sum 0, carry 1
- Bit 3: 0 + 0 + carry 1 = 1, so sum 1, carry 0
- **Sum = 1000, carry-out = 0** (check: 5 + 2 + 1 = 8)

</details>

**14.** A 4-bit ripple-carry adder gets A = 1101, B = 1111 and carry-in 1. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 1 + 1 + carry 1 = 3, so sum 1, carry 1
- Bit 1: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- Bit 2: 1 + 1 + carry 1 = 3, so sum 1, carry 1
- Bit 3: 1 + 1 + carry 1 = 3, so sum 1, carry 1
- **Sum = 1101, carry-out = 1** (check: 13 + 15 + 1 = 29)

</details>

**15.** A 4-bit ripple-carry adder gets A = 1100, B = 0000 and carry-in 0. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 0 + 0 + carry 0 = 0, so sum 0, carry 0
- Bit 1: 0 + 0 + carry 0 = 0, so sum 0, carry 0
- Bit 2: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- Bit 3: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- **Sum = 1100, carry-out = 0** (check: 12 + 0 + 0 = 12)

</details>

**16.** A 4-bit ripple-carry adder gets A = 0110, B = 1000 and carry-in 1. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 0 + 0 + carry 1 = 1, so sum 1, carry 0
- Bit 1: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- Bit 2: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- Bit 3: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- **Sum = 1111, carry-out = 0** (check: 6 + 8 + 1 = 15)

</details>

**17.** A 4-bit ripple-carry adder gets A = 1011, B = 1100 and carry-in 1. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 1 + 0 + carry 1 = 2, so sum 0, carry 1
- Bit 1: 1 + 0 + carry 1 = 2, so sum 0, carry 1
- Bit 2: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- Bit 3: 1 + 1 + carry 1 = 3, so sum 1, carry 1
- **Sum = 1000, carry-out = 1** (check: 11 + 12 + 1 = 24)

</details>

**18.** A 4-bit ripple-carry adder gets A = 0011, B = 1000 and carry-in 0. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- Bit 1: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- Bit 2: 0 + 0 + carry 0 = 0, so sum 0, carry 0
- Bit 3: 0 + 1 + carry 0 = 1, so sum 1, carry 0
- **Sum = 1011, carry-out = 0** (check: 3 + 8 + 0 = 11)

</details>

**19.** A 4-bit ripple-carry adder gets A = 1010, B = 1011 and carry-in 1. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 0 + 1 + carry 1 = 2, so sum 0, carry 1
- Bit 1: 1 + 1 + carry 1 = 3, so sum 1, carry 1
- Bit 2: 0 + 0 + carry 1 = 1, so sum 1, carry 0
- Bit 3: 1 + 1 + carry 0 = 2, so sum 0, carry 1
- **Sum = 0110, carry-out = 1** (check: 10 + 11 + 1 = 22)

</details>

**20.** A 4-bit ripple-carry adder gets A = 0101, B = 0000 and carry-in 1. Find the sum and the carry-out.

<details><summary>Show the working</summary>

- Bit 0: 1 + 0 + carry 1 = 2, so sum 0, carry 1
- Bit 1: 0 + 0 + carry 1 = 1, so sum 1, carry 0
- Bit 2: 1 + 0 + carry 0 = 1, so sum 1, carry 0
- Bit 3: 0 + 0 + carry 0 = 0, so sum 0, carry 0
- **Sum = 0110, carry-out = 0** (check: 5 + 0 + 1 = 6)

</details>

## Remember

### Two kinds of circuit

| | Combinational | Sequential |
|---|---|---|
| Output depends on | Present input only | Present input **and** stored state |
| Memory | No | Yes |
| Example | Adder, multiplexer | Counter, register |

### Combinational blocks

#### Adders

A **half adder** adds two bits: S = A ⊕ B, C = AB. A **full adder** also takes the carry from the right: S = A ⊕ B ⊕ Cᵢₙ, Cₒᵤₜ = AB + Cᵢₙ(A ⊕ B).

```mermaid
flowchart LR
  A0["A₀ B₀"] --> F0[FA] -->|C₁| F1[FA] -->|C₂| F2[FA] -->|C₃| F3[FA] --> C4[C₄]
  A1["A₁ B₁"] --> F1
  A2["A₂ B₂"] --> F2
  A3["A₃ B₃"] --> F3
```

In this **ripple-carry** adder the last stage waits for all the others: delay O(n). **Carry look-ahead** computes all carries together from *generate* Gᵢ = AᵢBᵢ and *propagate* Pᵢ = Aᵢ ⊕ Bᵢ:

> C₁ = G₀ + P₀C₀ and C₂ = G₁ + P₁G₀ + P₁P₀C₀

**Subtract with an adder:** A − B = A + B′ + 1. An XOR gate on each B bit, controlled by M, gives both: M = 0 adds and M = 1 subtracts.

#### Decoder, encoder, multiplexer

| Block | Lines | Think of |
|---|---|---|
| Decoder | n → 2ⁿ | A room number lights one lamp |
| Encoder | 2ⁿ → n | Which button was pressed? |
| Multiplexer (MUX) | 2ⁿ data + n select → 1 | A railway switch |
| Demultiplexer | 1 + n select → 2ⁿ | The switch in reverse |

- Each decoder output is a **minterm**. So a decoder and OR gates give any function.
- A 2ⁿ⁻¹-to-1 MUX with one inverter gives any function of **n** variables.
- A 4 × 16 decoder from 2 × 4 decoders needs **5**: 4 outputs + 1 to choose.
- A 16-to-1 MUX from 4-to-1 needs **5**: 4 + 1.

**Worked example.** F(A, B, C) = Σ(1, 2, 6, 7) with a 4-to-1 MUX, A and B as select lines:

| AB | Minterms | Value for C = 0, 1 | Input |
|---|---|---|---|
| 00 | 0, 1 | 0, 1 | C |
| 01 | 2, 3 | 1, 0 | C′ |
| 10 | 4, 5 | 0, 0 | 0 |
| 11 | 6, 7 | 1, 1 | 1 |

## Recall

**How many full adders and half adders are needed at least to add two 4-bit numbers with no carry-in?**

**3 full adders and 1 half adder**.
