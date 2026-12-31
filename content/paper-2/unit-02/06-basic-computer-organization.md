# Basic computer organization

How an instruction is stored, fetched and carried out: instruction codes, timing, interrupts

## Start

### The idea in one minute

A cook reads step 1 of a recipe, does it, reads step 2, and so on. A basic computer does the same: fetch an instruction, understand it, do it, go on.

### Words you need first

| Word | Meaning |
|---|---|
| **Instruction** | one order to the CPU |
| **Opcode** | what to do |
| **Address** | where the data is |
| **Program counter** | where the next instruction is |
| **Accumulator** | the main working register |
| **Interrupt** | a call for attention |

### The whole picture

```mermaid
flowchart TD
N0["Fetch"]
N1["Decode"]
N2["Find the operand"]
N3["Execute"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N0
```

### Stored-program organisation

Program and data lie in the same memory. To change the job, change the program and not the wires.

**Advantages**

- One machine, many jobs

**Disadvantages and limits**

- CPU waits for memory (the von Neumann bottleneck)
- A wrong program can damage itself

### Computer registers

Each register has one duty.

**Main points**

- **PC:** next address
- **AR:** address for memory
- **DR:** data from memory
- **IR:** present instruction
- **AC:** accumulator
- **TR:** temporary

**Advantages**

- Faster than memory

**Disadvantages and limits**

- Only a few

### Computer instructions

Three kinds in the basic computer: memory-reference, register-reference and input-output.

**Example:** A 16-bit word: 1 bit for indirect, 3 for the opcode, 12 for the address.

**Where it is used**

- Together they must be able to move, calculate, decide and do input-output

### Timing and control

A clock gives the beat and the control unit opens the right paths in each beat.

**Main points**

- **Hardwired:** built from gates, fast, hard to change
- **Microprogrammed:** read from a small memory, slower, easy to change

**Advantages**

- **Hardwired:** fast
- **Microprogrammed:** easy to change

**Disadvantages and limits**

- **Hardwired:** hard to change
- **Microprogrammed:** slower

### Instruction cycle: the basics

Fetch, decode, read the effective address if indirect, execute. Then again.

**Picture it:** Reading, understanding and doing each line of a list.

**Where it is used**

- Every program, from a game to a payroll, is only this cycle repeated

### Memory-reference instructions

They use data in memory: AND, ADD, LDA (load), STA (store), BUN (jump), BSA (call), ISZ (add 1 and skip if zero).

**Disadvantages and limits**

- Each memory visit costs time

### Input-output and interrupt: the basics

A flag shows that a device is ready. The CPU can keep asking (polling), or the device can call (interrupt).

**Picture it:** Looking at the door every minute, or fitting a doorbell.

**Advantages**

- **Interrupt:** CPU does other work meanwhile

**Disadvantages and limits**

- **Interrupt:** extra hardware, and saving the present work costs time

## Lesson

### First walk-through

A program is a list of instructions kept in memory. The processor repeats one loop for each of them, called the **instruction cycle**.

- **Fetch:** get the instruction from memory.
- **Decode:** work out what it asks for.
- **Get the address and the data** if it needs any.
- **Execute:** do it. Then move to the next one.

It is like cooking from a recipe book: read a line, understand it, take the item from the shelf, do the step.

An **instruction** has an **opcode** (what to do) and an **address** (where the data is). With a 16-bit instruction and a 12-bit address, 4 bits remain, which allow 2⁴ = 16 codes.

Important registers: **PC** (address of the next instruction), **IR** (the current instruction), **AR** (an address), **DR** (data), **AC** (accumulator, holds results).

**Worked example.** Fetch in register language: AR ← PC. Then IR ← M[AR] and PC ← PC + 1.

An **interrupt** is a signal that says "please stop and look at this", like a phone ringing while you cook. The processor saves its place, runs a short service program, and then returns.

**Hardwired control** makes the control signals with gates: fast but hard to change. **Microprogrammed control** reads them from a small memory: slower but easy to change.

**Exam tip.** Direct address: the field gives the location of the data. Indirect address: it gives the location where the address is kept, so one more memory visit is needed.

**Quick check.** A memory has 4096 words. How many address bits are needed?

<details>
<summary>Show the answer</summary>

12, because 2¹² = 4096.

</details>

### Stored program idea

```mermaid
flowchart TD
  V["Von Neumann"] --> M["One memory for instructions and data"]
  H["Harvard"] --> I["Instruction memory"]
  H --> D["Data memory"]
```

In early machines, changing the job meant changing wires. **Von Neumann's idea** was to keep the program in memory like data, so that changing the job means loading other numbers. The weak point is that instructions and data share one path, which is called the **von Neumann bottleneck**. **Harvard architecture** gives them separate memories.

### Why a CPU needs registers

**Purpose.** The ALU works very fast, but main memory is slow. Registers keep the few numbers that are needed right now next to the ALU.

It is like cooking. Memory is the store room, and registers are the small bowls beside the stove.

**Features**

- They are built from flip-flops, inside the CPU.
- They are the **fastest** and **smallest** memory in the computer.
- They have names or short numbers (R1, PC), not memory addresses.
- They are **volatile**: they lose their contents when the power goes off.
- Their size is fixed, such as 8, 16, 32 or 64 bits.

| Advantages | Disadvantages |
|---|---|
| Very fast: usually ready within one clock cycle | Very few of them |
| Fewer trips to memory, so programs run faster | Cost more for each bit than main memory |
| Short names make instructions shorter | Lose the data without power |
| Hold the state of the CPU, so a program can be stopped and started again | Must be saved and restored at every interrupt and process switch, which takes time |

**Applications**

- **Arithmetic:** hold the two numbers and the answer.
- **Loops and arrays:** hold the counter and the index.
- **Function calls:** pass values, and find the stack.
- **Decisions:** flags tell a jump what to do.
- **Process switching:** the operating system saves the registers of one process and loads those of the next.

![Registers of a CPU in two groups: general-purpose, and special-purpose for memory, control, status, stack and index, and devices](/assets/diagrams/register-map.svg)

### CPU registers, one by one

A **register** is a tiny, very fast store inside the CPU. Each special register has one job.

![CPU registers and memory: PC to MAR, MAR to memory, memory to MDR, MDR to IR or AC, and the ALU with AC](/assets/diagrams/cpu-registers.svg)

*The numbers 1 to 4 show the path of a fetch.*

| Register | Full name | Its job |
|---|---|---|
| **PC** | Program counter | Holds the address of the **next** instruction |
| **AR** or MAR | (Memory) address register | Holds the address of the memory box to read or write |
| **DR**, MDR or MBR | (Memory) data or buffer register | Holds the word that is coming from memory or going to it |
| **IR** | Instruction register | Holds the instruction that is being carried out **now** |
| **AC** | Accumulator | Holds one number for the ALU, and then the result |
| **XR** or IX | Index register | Holds a number that is added to an address, useful for arrays |
| **SP** | Stack pointer | Holds the address of the top of the stack |

- **MDR and MBR are the same register.** Two books give it two names.
- **AR and MAR** also do the same job.
- **AC is the busiest register** in a one-address machine. ADD 500 means AC ← AC + M[500]. AC is never written in the instruction.

**Exam trap.** Some slides expand IR as "index register". In most textbooks and exam questions **IR is the instruction register**, and the index register is XR or IX. Read the options carefully.

**Size rule.** The size of AR and PC decides how many boxes can be named: 12 bits give 2¹² = 4096. The size of DR and AC is the word size.

### General-purpose and special-purpose registers

A CPU has two groups of registers.

- **General-purpose registers (GPR):** R0, R1, R2, … The program may keep any number in them: data, an address or a count. On the 8086 they are AX, BX, CX and DX.
- **Special-purpose registers:** each has one fixed job, such as PC, IR or the flag register.

| Register | Kind | Its job |
|---|---|---|
| **R0, R1, …** | General | Operands and results, so that memory is read less often |
| **MAR** | Special | Address of the memory box in use |
| **MDR = MBR** | Special | Word going to memory or coming from it |
| **PC** | Special | Address of the next instruction |
| **IR** | Special | The present instruction |
| **Temporary register (TR)** | Special | Holds a number for a moment, in the middle of an instruction. The programmer usually cannot use it |
| **Input register (INPR)** | Special | A character that came from a device, such as the keyboard |
| **Output register (OUTR)** | Special | A character that is waiting to go to a device, such as a printer |
| **Index register** | Special | Added to an address, to walk through an array |
| **Stack control register (SP)** | Special | Address of the top of the stack. The usual name is stack pointer |
| **Condition code register** | Special | The flags. It is also called the **flag register** or **status register** |

**Worked example.** ADD R1, R2, R3 means R1 ← R2 + R3. With R2 = 6 and R3 = 9, R1 becomes 15. Memory is not needed for the data, so it is quick.

**Exam trap: is BX an index register?** Some notes say so, because it can hold an address. On the 8086, **BX is the base register**, and **SI and DI are the index registers**. In MOV AL, [BX + SI] the address is base + index.

### Every register explained

Each one is given in the same way: purpose, feature, good point, limit and use.

#### MAR: memory address register

![MAR holds 500 and sends it one way over the address bus, which picks box 500 in memory](/assets/diagrams/reg-mar.svg)

- **Purpose:** holds the address of the memory box that the CPU wants to read or write.
- **Feature:** joined to the **address bus**. Addresses only go out through it.
- **Good point:** the address stays steady while slow memory works.
- **Limit:** its size limits the memory: n bits can name only 2ⁿ boxes.
- **Used in:** every fetch, every load and every store.

#### MDR or MBR: memory data (buffer) register

![MDR holds the word 7 and is joined to memory by the two-way data bus](/assets/diagrams/reg-mdr.svg)

- **Purpose:** holds the word that has just come from memory, or is about to go there.
- **Feature:** joined to the **data bus**. Data moves **both ways**.
- **Good point:** works as a waiting room between the fast CPU and slow memory.
- **Limit:** every word must pass through it, so it can become a narrow gate.
- **Used in:** every fetch, every load and every store.

#### PC: program counter

- **Purpose:** holds the address of the **next** instruction.
- **Feature:** goes up by itself at each fetch. A jump, a call or an interrupt loads a new address into it.
- **Good point:** the program runs in order without storing "what is next" in every instruction.
- **Limit:** it knows only one next address, so a jump upsets a pipeline that has already fetched the wrong instructions.
- **Used in:** running programs in order, jumps, function calls.

![Program counter: it goes up by one at each fetch, and a jump instruction loads a new address](/assets/diagrams/program-counter-steps.svg)

#### IR: instruction register

![IR of the basic computer holding ADD 500: bit I is 0, the opcode is 001, the address is 0001 1111 0100](/assets/diagrams/reg-ir.svg)

- **Purpose:** holds the instruction that is being carried out **now**.
- **Feature:** has two main parts: the opcode goes to the control unit, and the address goes to MAR.
- **Good point:** keeps the instruction steady while it is decoded and executed.
- **Limit:** the simplest design holds one instruction at a time. A pipeline needs more registers like it.
- **Used in:** the decode step.

#### AC: accumulator

![Accumulator: AC gives 5 to the ALU, DR gives 7, and the answer 12 goes back into AC](/assets/diagrams/reg-accumulator.svg)

- **Purpose:** holds one number for the ALU, and then receives the answer.
- **Feature:** instructions do not name it, because it is understood.
- **Good point:** instructions are short: ADD 500 gives only one address.
- **Limit:** there is only one, so answers must often be saved to memory. Machines with many general registers avoid this.
- **Used in:** early computers, the 8085 (register A), simple controllers.

#### General-purpose registers: R0, R1, R2 and others

![General-purpose registers R0 to R7: ADD R1, R2, R3 takes 6 and 9 and puts 15 in R1](/assets/diagrams/reg-general.svg)

- **Purpose:** hold any data, address or count that the program chooses.
- **Feature:** the instruction picks one by a short number: 3 bits can choose from 8 registers.
- **Good point:** fewer visits to memory, and the compiler can keep busy variables in them.
- **Limit:** more registers need more bits in each instruction, and more work when processes are switched.
- **Used in:** almost every calculation. RISC machines have many, often 32.

#### TR: temporary register

![Temporary register in the interrupt cycle: PC to TR, then TR to memory box 0, then PC gets the new address 1](/assets/diagrams/reg-temporary.svg)

- **Purpose:** keeps a number for a moment, between two steps of one instruction.
- **Feature:** the control unit uses it. The programmer usually cannot see it.
- **Good point:** an instruction can have several steps without spoiling the other registers.
- **Limit:** it cannot be used to store program data.
- **Used in:** the interrupt cycle, where the value of PC is kept for a moment before it goes to memory.

#### INPR: input register

![Input register: the key A goes from the keyboard to INPR and then to AC](/assets/diagrams/reg-input.svg)

- **Purpose:** receives one character from an input device.
- **Feature:** 8 bits in the basic computer, with a flag **FGI** that says "a character has arrived".
- **Good point:** the slow keyboard and the fast CPU do not need to work at the same speed.
- **Limit:** holds only one character. If it is not read in time, it may be lost or the device must wait.
- **Used in:** keyboard and serial input. INP copies it to AC.

#### OUTR: output register

![Output register: a character goes from AC to OUTR and then to the printer](/assets/diagrams/reg-output.svg)

- **Purpose:** holds one character for an output device.
- **Feature:** 8 bits, with a flag **FGO** that says "the device is free".
- **Good point:** the CPU can go on while the printer works.
- **Limit:** one character at a time, and the CPU must check FGO first.
- **Used in:** printer and serial output. OUT copies AC to it.

#### Index register: XR, or SI and DI on the 8086

- **Purpose:** holds a number that is **added** to the address in the instruction.
- **Feature:** can be made larger or smaller by 1 in a loop.
- **Good point:** one instruction can walk through a whole array.
- **Limit:** an addition is needed to find each address.
- **Used in:** arrays, strings and tables.

![An index register walking through an array that starts at address 500](/assets/diagrams/index-register-walk.svg)

#### Base register: BX on the 8086

![Base register: the same distance 2 finds the same item after the block moves from 1000 to 3000](/assets/diagrams/reg-base.svg)

- **Purpose:** holds the **starting address** of a block of data.
- **Feature:** the instruction adds a small distance to it.
- **Good point:** a program or a table can be moved in memory by changing only this register.
- **Limit:** as with an index, an addition is needed for each address.
- **Used in:** records, tables and moving programs in memory (relocation).

**Base or index?** The base stays still and the distance is in the instruction. The index changes and the start is in the instruction.

#### SP: stack pointer, or stack control register

![Memory stack that grows down: PUSH lowers the stack pointer and writes, POP reads and raises it](/assets/diagrams/memory-stack.svg)

- **Purpose:** holds the address of the top of the stack.
- **Feature:** changes by itself at every PUSH, POP, call and return.
- **Good point:** functions can call other functions, and each return finds its way back.
- **Limit:** too many pushes cause **stack overflow**. One wrong change to SP can crash the program.
- **Used in:** function calls, interrupts, expression evaluation.

**Intel names and sizes.** BP (base pointer) works with SP: it stays at a fixed place, so the program can find the values of the present function.

| CPU | Names | Size of each |
|---|---|---|
| 8086 | SP, BP, SI, DI | 16 bits, 2 bytes |
| 80386 | ESP, EBP, ESI, EDI | 32 bits, 4 bytes |
| 64-bit PC | RSP, RBP, RSI, RDI | 64 bits, 8 bytes |

SP and BP are for the stack. SI (source index) and DI (destination index) are for arrays and copying.

#### Condition code or flag register

![Flags after 127 + 1 in 8 bits: sign and overflow are 1; zero, carry and parity are 0](/assets/diagrams/reg-flags-example.svg)

- **Purpose:** keeps facts about the last result: zero, carry, sign, parity, overflow.
- **Feature:** each **bit** has its own meaning. The register is not one number.
- **Good point:** the program can make decisions: if, while, compare.
- **Limit:** the next arithmetic instruction overwrites the flags, so they must be tested at once or saved.
- **Used in:** conditional jumps, adding very long numbers with carry, finding overflow.

**One line to remember them.** PC finds it, MAR points to it, MDR carries it, IR understands it, the ALU does it, AC keeps it, and the flags describe it.

### Size of a register: 8, 16, 32 and 64 bits

A register of n bits is n flip-flops that share one clock. An **8-bit register** has 8 flip-flops and holds one byte.

![8-bit register: eight D flip-flops with one shared clock, holding 10110101](/assets/diagrams/register-8-bit.svg)

| Size | Different values | Unsigned range | Signed range (2's complement) | Example CPU |
|---|---|---|---|---|
| 8 bits | 2⁸ = 256 | 0 to 255 | −128 to 127 | 8085 |
| 16 bits | 2¹⁶ = 65,536 | 0 to 65,535 | −32,768 to 32,767 | 8086 |
| 32 bits | 2³² | 0 to about 4.29 billion | About ±2.15 billion | 80386 |
| 64 bits | 2⁶⁴ | 0 to about 1.8 × 10¹⁹ | About ±9.2 × 10¹⁸ | Today's PCs and phones |

When people say "a 64-bit processor", they usually mean that its general registers hold 64 bits.

![One register seen at four sizes: RAX 64 bits, EAX 32, AX 16, AH and AL 8 bits each](/assets/diagrams/register-sizes-x86.svg)

*Intel kept the old names inside the new register: AL and AH are parts of AX, AX is part of EAX, and EAX is part of RAX.*

**The address and data sizes can differ.** The 8085 works on 8-bit data, but its PC and SP have **16 bits**, so it can name 2¹⁶ = 65,536 boxes (64 KB).

**Worked example.** MAR has 20 bits and MDR has 16 bits. Memory has 2²⁰ boxes of 2 bytes each: 2 MB.

### Flag register: zero, carry, parity, sign and overflow

The **flag register** (condition code register) is a set of single bits. After most arithmetic and logic operations, the ALU sets them to describe the result. A conditional jump then reads them.

| Flag | It is 1 when |
|---|---|
| **Zero (Z)** | The result is 0 |
| **Carry (C)** | A carry leaves the top bit (or a borrow is needed in subtraction): the **unsigned** answer did not fit |
| **Sign (S)** | The top bit of the result is 1, so it is negative as a signed number |
| **Parity (P)** | The number of 1s in the result is **even** (Intel rule) |
| **Overflow (V or O)** | The **signed** answer did not fit |
| **Auxiliary carry (AC)** | A carry goes from bit 3 to bit 4; used for BCD |

**Worked examples with 8 bits**

| Sum | Result | Z | C | S | P | V |
|---|---|---|---|---|---|---|
| 3 + 4 | 0000 0111 | 0 | 0 | 0 | 0 | 0 |
| 255 + 1 | 0000 0000 | 1 | 1 | 0 | 1 | 0 |
| 127 + 1 | 1000 0000 | 0 | 0 | 1 | 0 | 1 |
| 200 + 100 | 0010 1100 | 0 | 1 | 0 | 0 | 0 |
| 128 + 128 | 0000 0000 | 1 | 1 | 0 | 1 | 1 |

Look at 127 + 1. As an unsigned sum, 128 is right, so C = 0. As a signed sum, the biggest number is 127, so the answer turns into −128 and V = 1.

**Quick rule for overflow:** it happens only when two numbers of the **same** sign give a result of the **other** sign. In gates: V = carry into the top bit ⊕ carry out of it.

**How a program uses them.** To test A = B, the CPU works out A − B and looks at Z. If Z = 1, they are equal.

![Flag register of the 8085: bit 7 sign, bit 6 zero, bit 4 auxiliary carry, bit 2 parity, bit 0 carry](/assets/diagrams/flag-register-8085.svg)

*The 8085 has 5 flags in an 8-bit register. The 8086 has 9 flags in a 16-bit register: these five, overflow, and three control flags (trap, interrupt, direction).*

### Registers of the basic computer

Textbooks (Mano) use a small teaching computer with 4096 words of 16 bits.

| Register | Bits | Holds |
|---|---|---|
| PC | 12 | Address of the next instruction |
| AR | 12 | Address for memory |
| IR | 16 | The present instruction |
| DR | 16 | Data from memory |
| AC | 16 | Results |
| TR | 16 | Temporary data |
| INPR, OUTR | 8 | Input and output characters |

Its instruction has 1 bit I (direct or indirect), 3 bits of opcode and a 12-bit address.

### Fetch, decode and execute, step by step

- **Fetch:** copy the instruction from memory into IR. PC then moves to the next instruction.
- **Decode:** the control unit reads the opcode and finds what to do and which data it needs.
- **Execute:** get the data if needed, do the work in the ALU, and keep the result in AC, in another register or in memory.

Then the loop starts again. It goes on until a HALT.

**Worked example.** Box 200 holds the instruction **ADD 500**. Box 500 holds 7. AC holds 5 and PC holds 200.

| Step | What happens | Registers after it |
|---|---|---|
| Fetch 1 | AR ← PC | AR = 200 |
| Fetch 2 | IR ← M[AR], PC ← PC + 1 | IR = ADD 500, PC = 201 |
| Decode | The opcode says ADD; AR ← 500 | AR = 500 |
| Execute 1 | DR ← M[AR] | DR = 7 |
| Execute 2 | AC ← AC + DR | AC = **12** |

Memory was read **twice**: once for the instruction and once for the number.

**Exam trap.** PC goes up during the **fetch**. So while an instruction is being executed, PC already points to the next one.

### Three kinds of instructions

```mermaid
flowchart TD
  O{"Opcode 111?"} -->|No| M["Memory-reference: ADD, LDA, STA"]
  O -->|Yes| I{"Bit I?"}
  I -->|"0"| R["Register-reference: CLA, INC"]
  I -->|"1"| P["Input-output: INP, OUT"]
```

- **Memory-reference:** use an address. AND, ADD, LDA (load), STA (store), BUN (jump), BSA (jump and save the return address), ISZ (add 1 and skip if zero).
- **Register-reference:** work on AC. CLA (clear), CMA (complement), INC (add 1), HLT (stop).
- **Input-output:** INP (input), OUT (output), ION and IOF (interrupts on and off).

In this machine the opcode 111 means "not a memory instruction". Then the bit I decides between register-reference (0) and input-output (1).

### Instruction cycle with timing

The control unit counts T0, T1, T2, … Each step happens at one count.

| Time | Step |
|---|---|
| T0 | AR ← PC |
| T1 | IR ← M[AR], PC ← PC + 1 |
| T2 | Decode; AR ← address part |
| T3 | If indirect, AR ← M[AR] |
| T4 on | Execute |

**Worked example.** ADD: T4: DR ← M[AR]. T5: AC ← AC + DR, and start the next cycle.

### Interrupt cycle

```mermaid
flowchart TD
  N0["Instruction finishes"] --> N1
  N1["Interrupt waiting and allowed?"] --> N2
  N2["Save the return address"] --> N3
  N3["Turn interrupts off"] --> N4
  N4["Run the service program"] --> N5
  N5["Return"]
```

At the end of each instruction the CPU checks: is a device calling, and are interrupts allowed? If yes:

1. Save the return address.
2. Turn further interrupts off.
3. Jump to the service program.
4. Do the job, turn interrupts on, and return.

Without interrupts the CPU would ask a slow keyboard "anything yet?" millions of times for each key press.

### Skip instructions, and what happens at an interrupt

| Instruction | Skips the next one if |
|---|---|
| SPA | AC is positive |
| SNA | AC is negative |
| SZA | AC is zero |
| SZE | E is zero |
| ISZ | The memory word becomes 0 after adding 1 |
| SKI | The input flag is on |

**Interrupt, in order:** finish the present instruction → save PC and status → get the address of the service routine → run it → restore → go on.

**Inside the routine:** save registers → find which flag is set → serve that device → restore registers → turn interrupts on → return.

### Hardwired and microprogrammed control

| | Hardwired | Microprogrammed |
|---|---|---|
| Made of | Gates, decoders, counters | A control memory |
| Speed | Faster | Slower |
| To change it | Redesign the circuit | Change the stored bits |
| Usual in | RISC | CISC |

## Examples

### Decoding and running one instruction

All numbers are hexadecimal. Bit 15 is I, bits 14 to 12 are the opcode, and the rest is the address. Opcodes 0 to 6 are AND, ADD, LDA, STA, BUN, BSA and ISZ.

**1.** What does the instruction 7001 do in the basic computer?

<details><summary>Show the working</summary>

- 7001 = 0111000000000001
- The opcode is 111 and I = 0, so it is a register instruction.
- **HLT**: the computer stops

</details>

**2.** PC = 021 and AC = 0888. The instruction there is 1AE2. M[AE2] = 0EAA. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit 1 = 0001: I = 0, opcode 001 = ADD
- I = 0, so it is direct: the effective address is AE2
- **AC = 0888 + 0EAA = 1732**

</details>

**3.** PC = 05A and AC = 08E6. The instruction there is 5142. M[142] = 0708. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit 5 = 0101: I = 0, opcode 101 = BSA
- I = 0, so it is direct: the effective address is 142
- **M[142] = 005B and PC = 143**

</details>

**4.** PC = 073 and AC = 0C64. The instruction there is 2C45. M[C45] = 059E. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit 2 = 0010: I = 0, opcode 010 = LDA
- I = 0, so it is direct: the effective address is C45
- **AC = 059E**

</details>

**5.** What does the instruction F800 do in the basic computer?

<details><summary>Show the working</summary>

- F800 = 1111100000000000
- The opcode is 111 and I = 1, so it is an input-output instruction.
- **INP**: a character comes into AC

</details>

**6.** PC = 031 and AC = 03E5. The instruction there is AB46. M[B46] = 0C72 and M[C72] = 0BC6. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit A = 1010: I = 1, opcode 010 = LDA
- I = 1, so it is indirect: the effective address is M[B46] = C72
- **AC = 0BC6**

</details>

**7.** PC = 05E and AC = 0612. The instruction there is B391. M[391] = 0EC6 and M[EC6] = 0622. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit B = 1011: I = 1, opcode 011 = STA
- I = 1, so it is indirect: the effective address is M[391] = EC6
- **M[EC6] = 0612**

</details>

**8.** PC = 02F and AC = 0A6C. The instruction there is 449B. M[49B] = 0CB3. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit 4 = 0100: I = 0, opcode 100 = BUN
- I = 0, so it is direct: the effective address is 49B
- **PC = 49B**

</details>

**9.** PC = 05C and AC = 056A. The instruction there is 4C04. M[C04] = 0FC7. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit 4 = 0100: I = 0, opcode 100 = BUN
- I = 0, so it is direct: the effective address is C04
- **PC = C04**

</details>

**10.** PC = 048 and AC = 0652. The instruction there is A474. M[474] = 02B0 and M[2B0] = 0B77. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit A = 1010: I = 1, opcode 010 = LDA
- I = 1, so it is indirect: the effective address is M[474] = 2B0
- **AC = 0B77**

</details>

**11.** PC = 061 and AC = 083C. The instruction there is 8E35. M[E35] = 0E07 and M[E07] = 0B6F. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit 8 = 1000: I = 1, opcode 000 = AND
- I = 1, so it is indirect: the effective address is M[E35] = E07
- **AC = 083C AND 0B6F = 082C**

</details>

**12.** PC = 076 and AC = 09D9. The instruction there is 1976. M[976] = 0B5D. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit 1 = 0001: I = 0, opcode 001 = ADD
- I = 0, so it is direct: the effective address is 976
- **AC = 09D9 + 0B5D = 1536**

</details>

**13.** What does the instruction F400 do in the basic computer?

<details><summary>Show the working</summary>

- F400 = 1111010000000000
- The opcode is 111 and I = 1, so it is an input-output instruction.
- **OUT**: a character goes out from AC

</details>

**14.** PC = 08E and AC = 085F. The instruction there is A137. M[137] = 0D25 and M[D25] = 0A52. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit A = 1010: I = 1, opcode 010 = LDA
- I = 1, so it is indirect: the effective address is M[137] = D25
- **AC = 0A52**

</details>

**15.** PC = 05D and AC = 0DBA. The instruction there is 117E. M[17E] = 0365. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit 1 = 0001: I = 0, opcode 001 = ADD
- I = 0, so it is direct: the effective address is 17E
- **AC = 0DBA + 0365 = 111F**

</details>

**16.** PC = 028 and AC = 0E5C. The instruction there is 0431. M[431] = 0DDD. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit 0 = 0000: I = 0, opcode 000 = AND
- I = 0, so it is direct: the effective address is 431
- **AC = 0E5C AND 0DDD = 0C5C**

</details>

**17.** PC = 085 and AC = 00CC. The instruction there is D747. M[747] = 01A2 and M[1A2] = 0038. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit D = 1101: I = 1, opcode 101 = BSA
- I = 1, so it is indirect: the effective address is M[747] = 1A2
- **M[1A2] = 0086 and PC = 1A3**

</details>

**18.** PC = 085 and AC = 0823. The instruction there is CDCA. M[DCA] = 01CB and M[1CB] = 024D. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit C = 1100: I = 1, opcode 100 = BUN
- I = 1, so it is indirect: the effective address is M[DCA] = 1CB
- **PC = 1CB**

</details>

**19.** What does the instruction 7800 do in the basic computer?

<details><summary>Show the working</summary>

- 7800 = 0111100000000000
- The opcode is 111 and I = 0, so it is a register instruction.
- **CLA**: AC becomes 0

</details>

**20.** PC = 05A and AC = 087F. The instruction there is 9179. M[179] = 07A3 and M[7A3] = 0394. What does it do?

<details><summary>Show the working</summary>

- First hexadecimal digit 9 = 1001: I = 1, opcode 001 = ADD
- I = 1, so it is indirect: the effective address is M[179] = 7A3
- **AC = 087F + 0394 = 0C13**

</details>

## Remember

### The basic computer

**Stored program:** instructions and data share one memory of 4096 words of 16 bits.

| Bits | 15 | 14–12 | 11–0 |
|---|---|---|---|
| Field | I (1 = indirect) | Opcode | Address |

| Register | Bits | Holds |
|---|---|---|
| PC | 12 | Address of the next instruction |
| AR | 12 | Memory address |
| IR | 16 | Current instruction |
| DR | 16 | Memory operand |
| AC | 16 | Accumulator |
| TR | 16 | Temporary data |
| INPR, OUTR | 8 | Input and output characters |

**Three instruction kinds**

- Opcode 000 to 110: **memory-reference** (7).
- Opcode 111, I = 0: **register-reference** (12, such as CLA, CMA, INC, HLT).
- Opcode 111, I = 1: **input-output** (6, such as INP, OUT, ION).

| Instruction | Does |
|---|---|
| AND, ADD | AC with the memory word |
| LDA, STA | Load AC, store AC |
| BUN | Jump: PC ← AR |
| BSA | Call: M[AR] ← PC, PC ← AR + 1 |
| ISZ | Add 1 to the word; skip the next instruction if it becomes 0 |

### Instruction cycle

```mermaid
flowchart TD
  T0["T0: AR ← PC"] --> T1["T1: IR ← M[AR], PC ← PC + 1"]
  T1 --> T2["T2: decode, AR ← IR(0–11), I ← IR(15)"]
  T2 --> D{Opcode 111?}
  D -->|Yes| R["T3: register or I/O instruction"]
  D -->|No| I{"I = 1?"}
  I -->|Yes| J["T3: AR ← M[AR]"]
  I -->|No| K["T3: nothing"]
  J --> X["T4 onwards: execute"]
  K --> X
  X --> T0
  R --> T0
```

A **sequence counter** and decoder produce T0, T1, …; the last step of each instruction clears it.

**LDA:** T4: DR ← M[AR]. T5: AC ← DR, SC ← 0.

**Memory reads.** ADD direct needs 2 (fetch, operand). ADD indirect needs **3** (fetch, address, operand).

### Input-output and interrupt

- **Flags:** FGI = 1 means a character has arrived. FGO = 1 means the output device is free.
- **Polling:** the program keeps testing the flag and wastes time.
- **Interrupt:** the device signals. If IEN = 1, the computer finishes the current instruction, stores PC at address **0**, sets PC to **1**, and clears IEN.

## Recall

**How many memory accesses does STA with indirect addressing need?**

**3**: fetch, read the address, write the data.

---

**Why does PC have 12 bits here?**

Memory has 4096 = 2¹² words.
