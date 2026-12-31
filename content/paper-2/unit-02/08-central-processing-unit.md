# Central processing unit

The part that does the work: registers, stack, instruction formats, addressing modes, RISC and CISC

## Start

### The idea in one minute

A carpenter's bench has a few tools within reach and a store room far away. Registers are the tools at hand, memory is the store room, and the CPU is the carpenter.

### Words you need first

| Word | Meaning |
|---|---|
| **ALU** | the part that calculates |
| **Control unit** | the part that directs |
| **Operand** | the data worked on |
| **Stack** | a pile: last in, first out |
| **Effective address** | the final address of the operand |

### The whole picture

```mermaid
flowchart TD
R["CPU"]
R --> A0["ALU"]
R --> A1["Control unit"]
R --> A2["Registers"]
```

### General register organisation: the basics

Several registers feed the ALU through selectors, and the result goes back to a register.

**Advantages**

- Fast, little use of memory

**Disadvantages and limits**

- Longer instructions, because registers must be named

### Stack organisation: the basics

Work on the top of a pile: PUSH puts, POP takes.

**Example:** 3 4 + 5 × means (3 + 4) × 5 = 35.

**Advantages**

- Very short instructions with no addresses
- Good for brackets and function calls

**Disadvantages and limits**

- Only the top can be used

### Instruction formats: the basics

By the number of addresses.

**Main points**

- **Three:** ADD R1, A, B
- **Two:** ADD R1, B
- **One:** ADD B (uses the accumulator)
- **Zero:** ADD (uses the stack)

**Advantages**

- More addresses, shorter program
- Fewer addresses, shorter instruction

### Addressing modes: the basics

Ways to say where the data is.

**Picture it:** "Here is ₹10", "it is in drawer 5", "drawer 5 has a note that says where it is".

**Main points**

- **Immediate:** the value itself
- **Direct:** its address
- **Indirect:** address of the address
- Register
- **Indexed:** base + index, for arrays
- **Relative:** PC + distance, for jumps

**Advantages**

- Short programs, easy arrays and loops

**Disadvantages and limits**

- Some modes need extra memory visits

### RISC

Few, simple instructions of one length, with only load and store touching memory.

**Advantages**

- Easy pipelining
- Low power

**Disadvantages and limits**

- More instructions in a program

**Where it is used**

- Phones and tablets (ARM), RISC-V

### CISC

Many instructions, some very powerful and of different lengths.

**Advantages**

- Shorter programs
- Old software keeps working

**Disadvantages and limits**

- Complex control, harder to pipeline

**Where it is used**

- x86 computers

## Lesson

### First walk-through

The **central processing unit (CPU)** has three parts: **registers** (hold data), the **ALU** (does arithmetic and logic) and the **control unit** (gives orders).

A **stack** is a pile where the last item in is the first out, like plates. **PUSH** adds to the top and **POP** removes from it.

**Instruction formats** by number of addresses:

- Three: ADD R1, A, B. Two: ADD R1, B. One: ADD B, using the accumulator. Zero: ADD, using the top two items of the stack.

**Addressing modes** say where the data is:

- **Immediate:** the data is inside the instruction. "Take 5."
- **Direct:** the instruction gives the data's address.
- **Indirect:** it gives a place that holds the address.
- **Register** and **register indirect:** the same two ideas using a register.
- **Relative:** address = PC + offset. **Indexed:** address = base address + index register, useful for arrays.

**Worked example.** PC is 201 after fetching, and the offset is 50. The relative address is 251.

**Worked example.** Evaluate the postfix 3 4 × 5 +: push 3, push 4, × gives 12, push 5, + gives 17.

**RISC** has few simple instructions of equal length, many registers, and only load and store touch memory. **CISC** has many complex instructions of different lengths.

**Exam tip.** Immediate mode needs no memory visit for data, direct needs one, and indirect needs two.

**Quick check.** Which mode suits walking through an array?

<details>
<summary>Show the answer</summary>

Indexed. You only change the index.

</details>

### General register organisation

The CPU has several registers joined to the ALU by two input buses and one output bus. A **control word** says which registers feed the ALU, where the answer goes and what to do.

![General register organisation: registers feed two multiplexers, the ALU, and the result goes back through a decoder](/assets/diagrams/register-organisation.svg)

**Worked example.** With 8 registers and 32 ALU operations, the control word needs 3 + 3 + 3 + 5 = **14 bits**.

### Stack organisation

![Memory stack that grows down: PUSH lowers the stack pointer and writes, POP reads and raises it](/assets/diagrams/memory-stack.svg)

*After POP, C is still in memory, but the stack no longer counts it.*

A **stack pointer (SP)** shows the top. In a memory stack that grows downwards:

- **PUSH:** SP ← SP − 1, then M[SP] ← data
- **POP:** data ← M[SP], then SP ← SP + 1

Pushing on a full stack is **overflow**. Popping an empty one is **underflow**.

**Worked example.** (3 + 4) × 5 in postfix is 3 4 + 5 ×. Stack: 3; 3 4; 7; 7 5; 35.

### Instruction formats, one sum four ways

X = (A + B) × C

```mermaid
flowchart LR
  R["Instruction formats"] --> N0["Three-address: ADD R1, A, B"]
  R --> N1["Two-address: ADD R1, B"]
  R --> N2["One-address: ADD B, uses AC"]
  R --> N3["Zero-address: ADD, uses the stack"]
```

| Three-address | Two-address | One-address | Zero-address |
|---|---|---|---|
| ADD R1, A, B | MOV R1, A | LOAD A | PUSH A |
| MUL X, R1, C | ADD R1, B | ADD B | PUSH B |
| | MUL R1, C | MUL C | ADD |
| | MOV X, R1 | STORE X | PUSH C |
| | | | MUL |
| | | | POP X |

Fewer addresses make each instruction shorter but the program longer.

**Worked example.** A 32-bit instruction has two 12-bit addresses. 8 bits remain, giving 256 two-address instructions. If only 250 are used, the 6 free codes give 6 × 2¹² = 24,576 one-address instructions. This is **expanding opcode**.

### All addressing modes, worked

The instruction holds the number 500. PC = 202 after fetching, R1 = 400, index register = 100. Memory: M[500] = 800, M[400] = 700.

```mermaid
flowchart TD
  I["Address field: 500"] --> A["Immediate: 500 is the data"]
  I --> B["Direct: the data is in box 500"]
  I --> C["Indirect: box 500 holds the address"]
  I --> D["Indexed: add the index register, 600"]
  I --> E["Relative: add PC, 702"]
```

| Mode | Effective address | Value used |
|---|---|---|
| Immediate | None | 500 |
| Direct | 500 | 800 |
| Indirect | M[500] = 800 | M[800] |
| Register | None | 400 |
| Register indirect | 400 | 700 |
| Relative | 202 + 500 = 702 | M[702] |
| Indexed | 500 + 100 = 600 | M[600] |
| Auto-increment | 400, then R1 = 401 | 700 |
| Auto-decrement | R1 = 399 first, then 399 | M[399] |

### Matching addressing modes to uses

| Mode | Typical use |
|---|---|
| Immediate | Constants |
| Direct | Global variables |
| Indirect | Pointers |
| Register indirect | Walking through memory |
| Indexed | Arrays |
| Base register | Moving programs in memory (relocation) |
| Relative | Short jumps; code that can run anywhere |
| Auto-increment and decrement | Loops, stacks |
| Implied | CMA, PUSH: the operand is understood |

### Status flags and program control

After each calculation the ALU sets **flags**: **Z** (zero), **S** (negative), **C** (carry), **V** (overflow). A conditional jump looks at them. "Jump if equal" is really "subtract and jump if Z = 1".

**Worked example.** 0111 + 0001 = 1000 in 4 bits. As signed numbers 7 + 1 gives −8, so V = 1. There is no carry out, so C = 0.

All the flags, with 8-bit examples: [flag register](/content/paper-2/unit-02/06-basic-computer-organization.md#flag-register-zero-carry-parity-sign-and-overflow).

### RISC and CISC

| | RISC | CISC |
|---|---|---|
| Instructions | Few, simple | Many, some complex |
| Length | Fixed | Varies |
| Memory use | Only load and store | Many instructions |
| Registers | Many | Fewer |
| Control | Usually hardwired | Usually microprogrammed |
| Example | ARM, MIPS | Intel x86 |

Some RISC chips use **register windows**: a call uses the next set of registers instead of saving to memory.

### Special registers and RISC, in exam words

| Statement | True? |
|---|---|
| PC holds the address of the next instruction | Yes |
| IR holds the instruction now being done | Yes |
| IR holds an address of the first instruction | No |
| The accumulator holds ALU results | Yes |
| RISC has fixed-length, one-cycle instructions | Yes |
| RISC puts more work on the compiler (software) | Yes |
| RISC has many addressing modes | No |
| In RISC, any instruction may use memory | No, only load and store |

## Examples

### Effective address in each addressing mode

EA means effective address: where the operand really is.

**1.** A two-word instruction is at address 376, and its address field is 680. R1 = 490, index register = 20, M[680] = 869. Find the effective address in register indirect mode.

<details><summary>Show the working</summary>

- The register holds the address.
- **EA = 490**

</details>

**2.** A two-word instruction is at address 206, and its address field is 660. R1 = 310, index register = 80, M[660] = 856. Find the effective address in register mode.

<details><summary>Show the working</summary>

- The operand is in the register, so memory is not used.
- **operand = 310, no memory address**

</details>

**3.** A two-word instruction is at address 168, and its address field is 550. R1 = 440, index register = 20, M[550] = 448. Find the effective address in register indirect mode.

<details><summary>Show the working</summary>

- The register holds the address.
- **EA = 440**

</details>

**4.** A two-word instruction is at address 112, and its address field is 540. R1 = 350, index register = 80, M[540] = 870. Find the effective address in indexed mode.

<details><summary>Show the working</summary>

- Add the address field and the index register.
- 540 + 80
- **EA = 620**

</details>

**5.** A two-word instruction is at address 278, and its address field is 840. R1 = 320, index register = 80, M[840] = 454. Find the effective address in direct mode.

<details><summary>Show the working</summary>

- The address is in the instruction.
- **EA = 840**

</details>

**6.** A two-word instruction is at address 388, and its address field is 670. R1 = 430, index register = 30, M[670] = 485. Find the effective address in relative mode.

<details><summary>Show the working</summary>

- Add the address field to the PC. The PC already points to the next instruction.
- 390 + 670
- **EA = 1060**

</details>

**7.** A two-word instruction is at address 386, and its address field is 570. R1 = 490, index register = 90, M[570] = 332. Find the effective address in immediate mode.

<details><summary>Show the working</summary>

- The operand itself is in the instruction, in the second word.
- **operand = 570, stored at address 387**

</details>

**8.** A two-word instruction is at address 258, and its address field is 690. R1 = 380, index register = 30, M[690] = 449. Find the effective address in indirect mode.

<details><summary>Show the working</summary>

- The address field points to a place that holds the real address.
- M[690] = 449
- **EA = 449**

</details>

**9.** A two-word instruction is at address 260, and its address field is 570. R1 = 300, index register = 80, M[570] = 717. Find the effective address in relative mode.

<details><summary>Show the working</summary>

- Add the address field to the PC. The PC already points to the next instruction.
- 262 + 570
- **EA = 832**

</details>

**10.** A two-word instruction is at address 254, and its address field is 610. R1 = 460, index register = 40, M[610] = 860. Find the effective address in register mode.

<details><summary>Show the working</summary>

- The operand is in the register, so memory is not used.
- **operand = 460, no memory address**

</details>

**11.** A two-word instruction is at address 268, and its address field is 820. R1 = 440, index register = 70, M[820] = 545. Find the effective address in register indirect mode.

<details><summary>Show the working</summary>

- The register holds the address.
- **EA = 440**

</details>

**12.** A two-word instruction is at address 134, and its address field is 510. R1 = 330, index register = 90, M[510] = 467. Find the effective address in register mode.

<details><summary>Show the working</summary>

- The operand is in the register, so memory is not used.
- **operand = 330, no memory address**

</details>

**13.** A two-word instruction is at address 344, and its address field is 660. R1 = 480, index register = 60, M[660] = 891. Find the effective address in relative mode.

<details><summary>Show the working</summary>

- Add the address field to the PC. The PC already points to the next instruction.
- 346 + 660
- **EA = 1006**

</details>

**14.** A two-word instruction is at address 186, and its address field is 610. R1 = 350, index register = 60, M[610] = 881. Find the effective address in register mode.

<details><summary>Show the working</summary>

- The operand is in the register, so memory is not used.
- **operand = 350, no memory address**

</details>

**15.** A two-word instruction is at address 214, and its address field is 630. R1 = 450, index register = 70, M[630] = 957. Find the effective address in register mode.

<details><summary>Show the working</summary>

- The operand is in the register, so memory is not used.
- **operand = 450, no memory address**

</details>

**16.** A two-word instruction is at address 252, and its address field is 820. R1 = 420, index register = 80, M[820] = 859. Find the effective address in immediate mode.

<details><summary>Show the working</summary>

- The operand itself is in the instruction, in the second word.
- **operand = 820, stored at address 253**

</details>

**17.** A two-word instruction is at address 340, and its address field is 730. R1 = 390, index register = 40, M[730] = 362. Find the effective address in relative mode.

<details><summary>Show the working</summary>

- Add the address field to the PC. The PC already points to the next instruction.
- 342 + 730
- **EA = 1072**

</details>

**18.** A two-word instruction is at address 250, and its address field is 830. R1 = 400, index register = 20, M[830] = 393. Find the effective address in relative mode.

<details><summary>Show the working</summary>

- Add the address field to the PC. The PC already points to the next instruction.
- 252 + 830
- **EA = 1082**

</details>

**19.** A two-word instruction is at address 160, and its address field is 710. R1 = 470, index register = 20, M[710] = 766. Find the effective address in register indirect mode.

<details><summary>Show the working</summary>

- The register holds the address.
- **EA = 470**

</details>

**20.** A two-word instruction is at address 228, and its address field is 750. R1 = 470, index register = 20, M[750] = 653. Find the effective address in relative mode.

<details><summary>Show the working</summary>

- Add the address field to the PC. The PC already points to the next instruction.
- 230 + 750
- **EA = 980**

</details>

### Fields of an instruction

Take the register bits and address bits away from the instruction length. What is left is the opcode.

**1.** An instruction has 16 bits. It names 1 register out of 8 and one memory address in 1 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 8 = 3 bits
- 1 K = 2¹⁰, so the address needs 10 bits
- 16 − 3 − 10 = **3 bits**
- 2³ = **8 operations**

</details>

**2.** An instruction has 24 bits. It names 1 register out of 32 and one memory address in 4 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 32 = 5 bits
- 4 K = 2¹², so the address needs 12 bits
- 24 − 5 − 12 = **7 bits**
- 2⁷ = **128 operations**

</details>

**3.** An instruction has 32 bits. It names 2 registers out of 8 and one memory address in 256 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 8 = 3 bits, two need 6
- 256 K = 2¹⁸, so the address needs 18 bits
- 32 − 6 − 18 = **8 bits**
- 2⁸ = **256 operations**

</details>

**4.** An instruction has 24 bits. It names 2 registers out of 16 and one memory address in 1 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 16 = 4 bits, two need 8
- 1 K = 2¹⁰, so the address needs 10 bits
- 24 − 8 − 10 = **6 bits**
- 2⁶ = **64 operations**

</details>

**5.** An instruction has 24 bits. It names 2 registers out of 16 and one memory address in 4 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 16 = 4 bits, two need 8
- 4 K = 2¹², so the address needs 12 bits
- 24 − 8 − 12 = **4 bits**
- 2⁴ = **16 operations**

</details>

**6.** An instruction has 32 bits. It names 2 registers out of 16 and one memory address in 1024 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 16 = 4 bits, two need 8
- 1024 K = 2²⁰, so the address needs 20 bits
- 32 − 8 − 20 = **4 bits**
- 2⁴ = **16 operations**

</details>

**7.** An instruction has 32 bits. It names 2 registers out of 64 and one memory address in 64 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 64 = 6 bits, two need 12
- 64 K = 2¹⁶, so the address needs 16 bits
- 32 − 12 − 16 = **4 bits**
- 2⁴ = **16 operations**

</details>

**8.** An instruction has 24 bits. It names 1 register out of 16 and one memory address in 64 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 16 = 4 bits
- 64 K = 2¹⁶, so the address needs 16 bits
- 24 − 4 − 16 = **4 bits**
- 2⁴ = **16 operations**

</details>

**9.** An instruction has 32 bits. It names 1 register out of 64 and one memory address in 1024 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 64 = 6 bits
- 1024 K = 2²⁰, so the address needs 20 bits
- 32 − 6 − 20 = **6 bits**
- 2⁶ = **64 operations**

</details>

**10.** An instruction has 24 bits. It names 2 registers out of 8 and one memory address in 1 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 8 = 3 bits, two need 6
- 1 K = 2¹⁰, so the address needs 10 bits
- 24 − 6 − 10 = **8 bits**
- 2⁸ = **256 operations**

</details>

**11.** An instruction has 24 bits. It names 1 register out of 32 and one memory address in 1 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 32 = 5 bits
- 1 K = 2¹⁰, so the address needs 10 bits
- 24 − 5 − 10 = **9 bits**
- 2⁹ = **512 operations**

</details>

**12.** An instruction has 24 bits. It names 1 register out of 16 and one memory address in 4 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 16 = 4 bits
- 4 K = 2¹², so the address needs 12 bits
- 24 − 4 − 12 = **8 bits**
- 2⁸ = **256 operations**

</details>

**13.** An instruction has 24 bits. It names 1 register out of 32 and one memory address in 64 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 32 = 5 bits
- 64 K = 2¹⁶, so the address needs 16 bits
- 24 − 5 − 16 = **3 bits**
- 2³ = **8 operations**

</details>

**14.** An instruction has 32 bits. It names 1 register out of 64 and one memory address in 256 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 64 = 6 bits
- 256 K = 2¹⁸, so the address needs 18 bits
- 32 − 6 − 18 = **8 bits**
- 2⁸ = **256 operations**

</details>

**15.** An instruction has 32 bits. It names 2 registers out of 32 and one memory address in 64 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 32 = 5 bits, two need 10
- 64 K = 2¹⁶, so the address needs 16 bits
- 32 − 10 − 16 = **6 bits**
- 2⁶ = **64 operations**

</details>

**16.** An instruction has 32 bits. It names 1 register out of 16 and one memory address in 1024 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 16 = 4 bits
- 1024 K = 2²⁰, so the address needs 20 bits
- 32 − 4 − 20 = **8 bits**
- 2⁸ = **256 operations**

</details>

**17.** An instruction has 24 bits. It names 1 register out of 64 and one memory address in 4 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 64 = 6 bits
- 4 K = 2¹², so the address needs 12 bits
- 24 − 6 − 12 = **6 bits**
- 2⁶ = **64 operations**

</details>

**18.** An instruction has 24 bits. It names 1 register out of 64 and one memory address in 1 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 64 = 6 bits
- 1 K = 2¹⁰, so the address needs 10 bits
- 24 − 6 − 10 = **8 bits**
- 2⁸ = **256 operations**

</details>

**19.** An instruction has 32 bits. It names 2 registers out of 16 and one memory address in 256 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 16 = 4 bits, two need 8
- 256 K = 2¹⁸, so the address needs 18 bits
- 32 − 8 − 18 = **6 bits**
- 2⁶ = **64 operations**

</details>

**20.** An instruction has 24 bits. It names 2 registers out of 32 and one memory address in 1 K words. How many opcode bits are left, and how many operations can they name?

<details><summary>Show the working</summary>

- One register needs log₂ 32 = 5 bits, two need 10
- 1 K = 2¹⁰, so the address needs 10 bits
- 24 − 10 − 10 = **4 bits**
- 2⁴ = **16 operations**

</details>

## Remember

### Register and stack organisation

**General registers.** Two operands are chosen by multiplexers, go through the ALU and return to a chosen register. The *control word* has the fields SEL A, SEL B, SEL D and OPR. With 7 registers and 5 operation bits it is 3 + 3 + 3 + 5 = **14 bits**.

**Stack.** SP points to the top. In a memory stack that grows down: push is SP ← SP − 1, M[SP] ← DR. Pop is DR ← M[SP], SP ← SP + 1.

### Instruction formats

**Start here.** The same sum can be written with 3, 2, 1 or 0 addresses. X = (A + B) × C:

| Three-address | Two-address | One-address | Zero-address |
|---|---|---|---|
| ADD R1, A, B | MOV R1, A | LOAD A | PUSH A |
| MUL X, R1, C | ADD R1, B | ADD B | PUSH B |
| | MUL R1, C | MUL C | ADD |
| | MOV X, R1 | STORE X | PUSH C |
| | | | MUL |
| | | | POP X |

Fewer addresses mean shorter instructions but longer programs.

**Expanding opcodes.** 16-bit instructions, 4-bit addresses. Two-address instructions use 8 opcode bits. If 250 are used, 6 patterns are left, and each gives 2⁴ = 16 one-address instructions: **96**.

### Addressing modes

**Start here.** A mode says how to find the operand. "Here is ₹10" is immediate. "It is in drawer 5" is direct. "Drawer 5 has a note that names the place" is indirect.

**Worked example.** The address field is 500, PC (after fetch) = 202, R1 = 400, index XR = 100. Memory: M[400] = 700, M[500] = 800, M[600] = 900, M[702] = 325, M[800] = 300.

| Mode | Effective address | Operand | Good for |
|---|---|---|---|
| Immediate | – | 500 | Constants |
| Direct | 500 | 800 | Global variables |
| Indirect | M[500] = 800 | 300 | Pointers |
| Relative | 202 + 500 = 702 | 325 | Jumps, movable code |
| Indexed | 100 + 500 = 600 | 900 | Arrays |
| Register | – | 400 | Fast locals |
| Register indirect | 400 | 700 | Pointers |
| Auto-increment | 400, then R1 = 401 | 700 | Walking an array |
| Auto-decrement | R1 = 399, then 399 | M[399] | Stacks |

**Indexed and base register** look the same, but the roles differ. In indexed mode the instruction holds the array start and the register changes. In base mode the register holds the program start and the instruction holds the offset.

### RISC and CISC

| | RISC | CISC |
|---|---|---|
| Instructions | Few, simple, equal length | Many, different lengths |
| Memory access | Only load and store | Many instructions |
| Registers | Many | Few |
| Control | Hardwired | Often microprogrammed |
| Code size | Larger | Smaller |
| Examples | ARM, MIPS, RISC-V | x86 |

> CPU time = instructions × CPI × clock period

CISC lowers the first factor. RISC lowers the other two.

**Register windows:** neighbouring calls share registers, so parameters need no copying. Window size = L + 2C + G. Total = (L + C)W + G. For L = 10, C = 6, G = 10, W = 8: **138** registers.

## Recall

**PC = 1000 after fetch, and the relative address field is −24. What is the effective address?**

**976**.
