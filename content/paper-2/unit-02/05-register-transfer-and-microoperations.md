# Register transfer and microoperations

Tiny steps that move and change data inside the processor: bus transfers, arithmetic, logic and shift steps

## Start

### The idea in one minute

A clerk takes a number from box 1, adds the number in box 2 and puts the result in box 3. Written shortly: R3 ← R1 + R2. That short line is register transfer language.

### Words you need first

| Word | Meaning |
|---|---|
| **Register** | a small fast store inside the CPU |
| **Micro-operation** | one tiny step in one clock beat |
| **Bus** | shared wires |
| **←** | "gets the value of" |
| **Three-state** | can be 0, 1 or disconnected |

### The whole picture

```mermaid
flowchart LR
N0["R1"]
N1["Common bus"]
N2["R2"]
N0 --> N1
N1 --> N2
```

### Register transfer language: the basics

A shorthand that says what moves where, and when. "P: R2 ← R1" means that if P = 1, R1 is copied to R2.

**Advantages**

- Short and exact
- Shows hardware needs

**Disadvantages and limits**

- Not a program that you can run directly

**Where it is used**

- Design of processors

> **Common mistake:** R1 keeps its value. It is a copy, not a move.

### Bus and memory transfers

One set of shared wires joins all registers. Multiplexers or three-state buffers choose who speaks.

**Main points**

- **Memory read:** DR ← M[AR]
- **Memory write:** M[AR] ← R1

**Example:** 8 registers of 16 bits: 16 multiplexers of size 8 × 1.

**Advantages**

- Far fewer wires

**Disadvantages and limits**

- Only one sender at a time

### Arithmetic micro-operations: the basics

Add, subtract, increase by 1, decrease by 1. Subtraction is R1 + R2′ + 1.

**Where it is used**

- Adding, counting, address calculation

### Logic micro-operations

Work on each bit alone.

**Main points**

- **OR:** set chosen bits
- **AND:** clear chosen bits (mask)
- **XOR:** flip chosen bits

**Example:** Keep the right half of 1011 0110: AND with 0000 1111 gives 0000 0110.

**Where it is used**

- Setting flags, reading parts of a word, simple encryption

### Shift micro-operations

Move all bits one place.

**Main points**

- **Logical:** 0 enters
- **Circular:** the lost bit returns at the other end
- **Arithmetic:** keeps the sign

**Example:** Left shift of 0011 (3) gives 0110 (6): multiply by 2.

**Where it is used**

- Quick × 2 and ÷ 2, serial transfer

## Lesson

### First walk-through

A **register** is a tiny, very fast box inside the processor that holds one number. A **microoperation** is one small step done on registers in one clock tick.

```mermaid
flowchart LR
  R["Micro-operations"] --> N0["Register transfer: copy"]
  R --> N1["Arithmetic: add, subtract"]
  R --> N2["Logic: AND, OR, XOR"]
  R --> N3["Shift: move bits"]
```

We write R2 ← R1, which means "copy R1 into R2". R1 keeps its value. A condition is written before a colon: P: R2 ← R1 means "do this only when P is 1".

- **Bus:** a shared set of wires, like a common road. Only one register may send at a time. A bus can be built from multiplexers or from **three-state buffers**.
- **Memory read:** DR ← M[AR]. AR holds the address (which box) and DR receives the data (what is inside).
- **Memory write:** M[AR] ← R1.
- **Arithmetic steps:** add, subtract (R1 + R2′ + 1), increment, decrement.
- **Logic steps:** work bit by bit. AND with 0 clears a bit (mask), OR with 1 sets it, XOR with 1 flips it.
- **Shift steps:** a **logical shift** fills with 0. A **circular shift** brings the lost bit back to the other end. An **arithmetic shift** keeps the sign.

**Worked example.** Shift 0110 (6) left by one: 1100 = 12. A left shift doubles. Shift 0110 right by one: 0011 = 3. A right shift halves.

**Worked example.** Bus for 8 registers of 16 bits each: you need 16 multiplexers (one per bit), each 8-to-1 (one input per register).

**Exam tip.** An arithmetic left shift overflows if the sign bit changes.

**Quick check.** R1 = 1010. What is R1 after XOR with 1111?

<details>
<summary>Show the answer</summary>

0101. Every bit flips.

</details>

### Register transfer language

This is a short way to write what the hardware does in one clock tick.

| Written | Means |
|---|---|
| R2 ← R1 | Copy R1 into R2 |
| P: R2 ← R1 | Copy only if P = 1 |
| R1 ← R2, R3 ← R4 | Both in the same tick |
| DR ← M[AR] | Read memory at the address in AR |
| R1(0-7) | The lower 8 bits of R1 |

**Worked example.** Swap R1 and R2: write R1 ← R2, R2 ← R1 in one tick. Both read the old values at the start of the tick, so no third register is needed.

### Common bus with multiplexers and three-state buffers

If each of 8 registers had wires to every other, there would be far too many. A **common bus** shares one set.

![Common bus for four 4-bit registers: one 4-to-1 multiplexer for each bus line, all with the same selection lines](/assets/diagrams/common-bus.svg)

*S₁ and S₀, not drawn, go to every multiplexer and choose one register.*

- **With multiplexers:** for k registers of n bits, use n multiplexers of size k-to-1.
- **With three-state buffers:** an output can be 0, 1 or **high impedance**, which means "disconnected". A decoder allows only one register to speak.

**Worked example.** 16 registers of 32 bits: 32 multiplexers, each 16-to-1, with 4 select lines.

### Arithmetic micro-operations

One **adder-subtractor** circuit does several jobs, depending on what is sent to its second input.

| Second input | Carry in | Result |
|---|---|---|
| B | 0 | A + B |
| B′ | 1 | A − B |
| 0 | 1 | A + 1 (increment) |
| all 1s | 0 | A − 1 (decrement) |
| 0 | 0 | A (copy) |

### Logic micro-operations and their uses

With two bits there are 16 possible logic operations. The useful ones, with A = 1010:

| Use | Operation | B | Result |
|---|---|---|---|
| Set some bits | A ∨ B | 1100 | 1110 |
| Flip some bits | A ⊕ B | 1100 | 0110 |
| Clear where B is 1 | A ∧ B′ | 1100 | 0010 |
| Mask: keep where B is 1 | A ∧ B | 1100 | 1000 |
| Clear all | A ⊕ A | | 0000 |

### Shift micro-operations, worked

Take R = 1001 0110.

![Shift operations on 1001 0110: logical left, logical right, circular left and arithmetic right](/assets/diagrams/shift-operations.svg)

| Shift | Result | What comes in |
|---|---|---|
| Logical left | 0010 1100 | 0 |
| Logical right | 0100 1011 | 0 |
| Circular left | 0010 1101 | The bit that fell off |
| Arithmetic right | 1100 1011 | A copy of the sign bit |

An arithmetic right shift divides by 2 and keeps the sign.

## Examples

### Shift micro-operations

Ask one question: which bit enters the empty place?

**1.** R1 = 00111001. Do one arithmetic left shift.

<details><summary>Show the working</summary>

- 0 enters on the right. The number doubles, unless the sign changes.
- **R1 = 01110010**
- The sign bit did not change, so there is no overflow.

</details>

**2.** R1 = 01000010. Do one arithmetic right shift.

<details><summary>Show the working</summary>

- The sign bit is copied, so the number is halved (rounded down).
- **R1 = 00100001**

</details>

**3.** R1 = 01011011. Do one logical right shift.

<details><summary>Show the working</summary>

- 0 enters on the left.
- **R1 = 00101101**

</details>

**4.** R1 = 01000011. Do one arithmetic left shift.

<details><summary>Show the working</summary>

- 0 enters on the right. The number doubles, unless the sign changes.
- **R1 = 10000110**
- The sign bit changed, so there is an **overflow**.

</details>

**5.** R1 = 11101101. Do one circular right shift.

<details><summary>Show the working</summary>

- The bit that falls off the right comes back on the left.
- **R1 = 11110110**

</details>

**6.** R1 = 01101011. Do one logical right shift.

<details><summary>Show the working</summary>

- 0 enters on the left.
- **R1 = 00110101**

</details>

**7.** R1 = 01001001. Do one circular right shift.

<details><summary>Show the working</summary>

- The bit that falls off the right comes back on the left.
- **R1 = 10100100**

</details>

**8.** R1 = 01010011. Do one logical right shift.

<details><summary>Show the working</summary>

- 0 enters on the left.
- **R1 = 00101001**

</details>

**9.** R1 = 01100000. Do one logical right shift.

<details><summary>Show the working</summary>

- 0 enters on the left.
- **R1 = 00110000**

</details>

**10.** R1 = 00001110. Do one circular right shift.

<details><summary>Show the working</summary>

- The bit that falls off the right comes back on the left.
- **R1 = 00000111**

</details>

**11.** R1 = 01111010. Do one logical left shift.

<details><summary>Show the working</summary>

- 0 enters on the right.
- **R1 = 11110100**

</details>

**12.** R1 = 00110000. Do one circular right shift.

<details><summary>Show the working</summary>

- The bit that falls off the right comes back on the left.
- **R1 = 00011000**

</details>

**13.** R1 = 10100001. Do one arithmetic left shift.

<details><summary>Show the working</summary>

- 0 enters on the right. The number doubles, unless the sign changes.
- **R1 = 01000010**
- The sign bit changed, so there is an **overflow**.

</details>

**14.** R1 = 01000010. Do one logical right shift.

<details><summary>Show the working</summary>

- 0 enters on the left.
- **R1 = 00100001**

</details>

**15.** R1 = 10001010. Do one arithmetic right shift.

<details><summary>Show the working</summary>

- The sign bit is copied, so the number is halved (rounded down).
- **R1 = 11000101**

</details>

**16.** R1 = 01110111. Do one arithmetic left shift.

<details><summary>Show the working</summary>

- 0 enters on the right. The number doubles, unless the sign changes.
- **R1 = 11101110**
- The sign bit changed, so there is an **overflow**.

</details>

**17.** R1 = 11100101. Do one logical right shift.

<details><summary>Show the working</summary>

- 0 enters on the left.
- **R1 = 01110010**

</details>

**18.** R1 = 01100110. Do one logical left shift.

<details><summary>Show the working</summary>

- 0 enters on the right.
- **R1 = 11001100**

</details>

**19.** R1 = 10010001. Do one arithmetic left shift.

<details><summary>Show the working</summary>

- 0 enters on the right. The number doubles, unless the sign changes.
- **R1 = 00100010**
- The sign bit changed, so there is an **overflow**.

</details>

**20.** R1 = 10000101. Do one logical left shift.

<details><summary>Show the working</summary>

- 0 enters on the right.
- **R1 = 00001010**

</details>

### Logic micro-operations

B says which bits to work on.

**1.** A = 00100110 and B = 10110001. Do the selective clear operation on A.

<details><summary>Show the working</summary>

- Selective clear is A ← A ∧ B′. Bits where B is 1 become 0.
- **A = 00000110**

</details>

**2.** A = 00101100 and B = 10110000. Do the mask operation on A.

<details><summary>Show the working</summary>

- Mask is A ← A ∧ B. Bits where B is 0 become 0.
- **A = 00100000**

</details>

**3.** A = 11010100 and B = 00001001. Do the selective set operation on A.

<details><summary>Show the working</summary>

- Selective set is A ← A ∨ B. OR sets the bits where B is 1.
- **A = 11011101**

</details>

**4.** A = 00110101 and B = 11100011. Do the selective complement operation on A.

<details><summary>Show the working</summary>

- Selective complement is A ← A ⊕ B. XOR turns over the bits where B is 1.
- **A = 11010110**

</details>

**5.** A = 10110010 and B = 00101011. Do the mask operation on A.

<details><summary>Show the working</summary>

- Mask is A ← A ∧ B. Bits where B is 0 become 0.
- **A = 00100010**

</details>

**6.** A = 10101000 and B = 11010110. Do the selective complement operation on A.

<details><summary>Show the working</summary>

- Selective complement is A ← A ⊕ B. XOR turns over the bits where B is 1.
- **A = 01111110**

</details>

**7.** A = 11100100 and B = 01010111. Do the selective complement operation on A.

<details><summary>Show the working</summary>

- Selective complement is A ← A ⊕ B. XOR turns over the bits where B is 1.
- **A = 10110011**

</details>

**8.** A = 11011110 and B = 11010000. Do the selective complement operation on A.

<details><summary>Show the working</summary>

- Selective complement is A ← A ⊕ B. XOR turns over the bits where B is 1.
- **A = 00001110**

</details>

**9.** A = 11011000 and B = 10011000. Do the selective clear operation on A.

<details><summary>Show the working</summary>

- Selective clear is A ← A ∧ B′. Bits where B is 1 become 0.
- **A = 01000000**

</details>

**10.** A = 01110000 and B = 11010010. Do the mask operation on A.

<details><summary>Show the working</summary>

- Mask is A ← A ∧ B. Bits where B is 0 become 0.
- **A = 01010000**

</details>

**11.** A = 01001001 and B = 10011101. Do the selective clear operation on A.

<details><summary>Show the working</summary>

- Selective clear is A ← A ∧ B′. Bits where B is 1 become 0.
- **A = 01000000**

</details>

**12.** A = 11110001 and B = 11001011. Do the selective set operation on A.

<details><summary>Show the working</summary>

- Selective set is A ← A ∨ B. OR sets the bits where B is 1.
- **A = 11111011**

</details>

**13.** A = 10111100 and B = 01000111. Do the selective clear operation on A.

<details><summary>Show the working</summary>

- Selective clear is A ← A ∧ B′. Bits where B is 1 become 0.
- **A = 10111000**

</details>

**14.** A = 01001100 and B = 10101110. Do the selective set operation on A.

<details><summary>Show the working</summary>

- Selective set is A ← A ∨ B. OR sets the bits where B is 1.
- **A = 11101110**

</details>

**15.** A = 11001011 and B = 01010011. Do the mask operation on A.

<details><summary>Show the working</summary>

- Mask is A ← A ∧ B. Bits where B is 0 become 0.
- **A = 01000011**

</details>

**16.** A = 11011010 and B = 11101110. Do the selective clear operation on A.

<details><summary>Show the working</summary>

- Selective clear is A ← A ∧ B′. Bits where B is 1 become 0.
- **A = 00010000**

</details>

**17.** A = 01001111 and B = 10100100. Do the selective complement operation on A.

<details><summary>Show the working</summary>

- Selective complement is A ← A ⊕ B. XOR turns over the bits where B is 1.
- **A = 11101011**

</details>

**18.** A = 10001110 and B = 00000111. Do the selective set operation on A.

<details><summary>Show the working</summary>

- Selective set is A ← A ∨ B. OR sets the bits where B is 1.
- **A = 10001111**

</details>

**19.** A = 11001100 and B = 11010100. Do the selective complement operation on A.

<details><summary>Show the working</summary>

- Selective complement is A ← A ⊕ B. XOR turns over the bits where B is 1.
- **A = 00011000**

</details>

**20.** A = 11011111 and B = 01001101. Do the selective clear operation on A.

<details><summary>Show the working</summary>

- Selective clear is A ← A ∧ B′. Bits where B is 1 become 0.
- **A = 10010010**

</details>

## Remember

### Register transfer language

**Start here.** RTL describes what the hardware does in one clock pulse, in one short line.

| Statement | Meaning |
|---|---|
| R2 ← R1 | Copy R1 into R2; R1 does not change |
| P: R2 ← R1 | Do it only if control signal P = 1 |
| DR ← M[AR] | Read memory at the address in AR |
| M[AR] ← DR | Write memory |
| A ← B, C ← D | Both in the same clock pulse |

**Common bus.** Wires from every register to every other would be too many. One shared bus with multiplexers is enough: for **k registers of n bits, use n multiplexers of size k × 1**. *Example:* 8 registers of 16 bits need 16 multiplexers of 8 × 1, with 3 select lines. Three-state buffers and one decoder are the other way.

### Micro-operations

| Group | Examples |
|---|---|
| Arithmetic | Add, subtract (R1 + R2′ + 1), increment |
| Logic | AND (*mask*, clears bits), OR (*selective set*), XOR (*selective complement*) |
| Shift | Logical (fills 0), circular (wraps), arithmetic (keeps the sign) |

For 10010110: logical right 01001011, circular right 01001011, arithmetic right 11001011. An arithmetic *left* shift overflows if the sign bit changes.

## Recall

**A bus joins 16 registers of 32 bits. How many multiplexers, of what size, does it need?**

**32 multiplexers of 16 × 1**.

---

**Which micro-operation clears the left 4 bits of a byte?**

**AND with 00001111** (mask).
