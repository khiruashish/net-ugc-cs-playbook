# Assembly and microprogrammed control

Short word codes for machine instructions, and control signals stored as small programs

## Start

### The idea in one minute

A processor understands only numbers such as 2004. People prefer words such as "LDA A". Assembly language is that thin layer of words.

### Words you need first

| Word | Meaning |
|---|---|
| **Machine language** | numbers only |
| **Mnemonic** | a short word for an instruction |
| **Label** | a name for an address |
| **Assembler** | the program that translates |
| **Microinstruction** | one step of control signals |

### The whole picture

```mermaid
flowchart LR
N0["Assembly program"]
N1["Assembler"]
N2["Machine code"]
N3["CPU"]
N0 --> N1
N1 --> N2
N2 --> N3
```

### Machine language

The only language the CPU runs directly.

**Advantages**

- Fastest, no translation

**Disadvantages and limits**

- Hard to read, write and move to another machine

### Assembly language

One line for one machine instruction, with names in place of numbers.

**Advantages**

- Full control of the hardware
- Small and quick programs

**Disadvantages and limits**

- Long programs
- Different for each processor

**Where it is used**

- Device drivers, start-up code, tiny controllers

### Assembler

Translates assembly to machine code. The first pass collects labels and addresses; the second pass makes the code.

**Advantages**

- Finds addresses for you

**Disadvantages and limits**

- Made for one kind of processor

> **Common mistake:** Two passes are needed because a jump may name a label that comes later.

### Program loops

Repeat a group of instructions until a count reaches zero.

**Advantages**

- Short program for long work

**Disadvantages and limits**

- Some time goes on counting and jumping

### Subroutines: the basics

A piece of code used from many places. The return address must be saved.

**Advantages**

- Write once, use often
- Easy to test

**Disadvantages and limits**

- Call and return take time

### Input-output programming: the basics

The program checks a flag, moves a character, and repeats, or lets an interrupt start the transfer.

**Advantages**

- Simple to write with flags

**Disadvantages and limits**

- Checking a flag again and again wastes the processor's time; interrupts avoid it

### Control memory

A small memory inside the control unit. Each word (microinstruction) says which signals to switch on.

**Picture it:** A music box: the pins on the drum play the tune.

**Advantages**

- A change of microprogram changes the machine's instructions

**Disadvantages and limits**

- Reading it takes time

### Address sequencing

How the next microinstruction is chosen: next in line, jump, mapping from the opcode, or return.

**Where it is used**

- Going on, jumping, calling and returning inside a microprogram

### Design of the control unit

Horizontal microinstructions are wide and act in parallel. Vertical ones are short and need decoding.

**Advantages**

- **Horizontal:** fast
- **Vertical:** small memory

**Disadvantages and limits**

- **Horizontal:** much memory
- **Vertical:** slower

## Lesson

### First walk-through

**Machine language** is only 0s and 1s. **Assembly language** replaces those with short words, such as ADD, LDA (load) and STA (store). A program called an **assembler** changes it back to machine code.

**Worked example.** Add two numbers in a simple assembly language: LDA A (load A), ADD B (add B), STA C (store the answer in C), HLT (stop).

- A **label** is a name for a memory place.
- A **pseudo-instruction** (such as ORG or END) guides the assembler and does not become machine code.
- A **two-pass assembler** first notes where each label is, then translates. It needs two passes because a label may be used before it is defined.

**Microprogrammed control.** Every machine instruction needs several tiny control signals. We can store those signals as rows in a **control memory**. One row is a **microinstruction**, and a full list for one instruction is a **microprogram**.

- **Horizontal format:** one bit per signal. Wide, fast, many signals at once.
- **Vertical format:** signals are encoded. Narrow, but needs a decoder and is slower.

**Worked example.** 64 signals of which only one is active at a time: horizontal needs 64 bits, vertical needs 6 bits, because 2⁶ = 64.

**Exam tip.** Control memory is usually ROM. The part that picks the next microinstruction is called the **microprogram sequencer**.

**Quick check.** Which control unit is easier to change later?

<details>
<summary>Show the answer</summary>

Microprogrammed, because you only change what is stored.

</details>

### A complete assembly program with a loop

This adds 10 numbers stored from place A, in the teaching computer's style.

```text
      LDA ADS     / load the address of the first number
      STA PTR     / keep it as a pointer
      LDA NBR     / load -10
      STA CTR     / use it as a counter
      CLA         / total = 0
LOP,  ADD PTR I   / add the number the pointer shows
      ISZ PTR     / move the pointer
      ISZ CTR     / count up; skip the next line at 0
      BUN LOP     / go back
      STA SUM     / store the total
      HLT
```

The counter starts at −10 and goes up, because the machine has "add 1 and skip if zero".

### How a two-pass assembler works

**Pass 1** reads the program and notes the address of each label in a **symbol table**. It counts places with a **location counter**. **Pass 2** reads it again and writes the machine code, using the table.

```mermaid
flowchart TD
  S["Assembly program"] --> P1["Pass 1: give every label an address"]
  P1 --> T["Symbol table"]
  S --> P2["Pass 2: translate each line"]
  T --> P2
  P2 --> O["Machine code"]
```

**Worked example.** A jump to label END on line 2 is unknown at first. After pass 1 the table says END = 105, so pass 2 can fill it in.

### Subroutines

A **subroutine** is a block of code used from many places, such as "print a character". Calling it must save the **return address**. Simple machines store it at the start of the subroutine; modern ones push it on a **stack**, which also allows a subroutine to call itself.

```mermaid
flowchart TD
  M["Main program"] -->|"call: save return address"| S["Subroutine"]
  S -->|"return"| N["Next line of main"]
```

**Passing data (parameters):** in registers (fast), in memory places after the call, or on the stack.

### Input-output programming

A program waits for a **flag** that says "a character is ready".

```text
CIF,  SKI        / skip the next line if input is ready
      BUN CIF    / not ready: check again
      INP        / read the character
      OUT        / show it
      STA CHR    / store it
```

This waiting loop is **programmed I/O**. The better way is an interrupt.

### Shift, rotate and carry, worked

**SHL / SHR:** shift; the bit that falls off goes to the carry flag. **ROL / ROR:** rotate; it comes back at the other end. **RCL / RCR:** rotate through the carry flag, so 9 bits go round. **ADC:** add with the carry. **STC** sets the carry.

**Worked example.** AL = 1010 0110, carry = 1.

| Do | AL | Carry |
|---|---|---|
| ROL 1 | 0100 1101 | 1 |
| RCL 1 (from the start) | 0100 1101 | 1 |
| SHR 1 (from the start) | 0101 0011 | 0 |

Here ROL and RCL agree only because the old carry (1) equals the first bit (1).

**XOR AX, AX** makes AX zero. **A loop that begins at 0 and subtracts 1:** 0 − 1 = FFFFH, not −1 on paper. After 10 rounds AX = FFF6H.

### The 8085 microprocessor in brief

Older papers use the **8085**, an 8-bit processor. (The 5 means that it needs only a +5 V supply.)

- **Data bus** 8 bits, **address bus** 16 bits, so 64 KB of memory.
- **Registers:** A (accumulator), B, C, D, E, H, L (8 bits each), and SP and PC (16 bits). B-C, D-E and H-L work as pairs.
- **Flags:** sign, zero, auxiliary carry, parity, carry.

| Instruction | Does |
|---|---|
| MVI B, 30H | B = 30H |
| LXI H, 2000H | HL pair = 2000H |
| LDA 2050H | A = memory at 2050H |
| STA 2051H | Memory at 2051H = A |
| MOV A, M | A = memory at the address in HL |
| ADD B | A = A + B |
| INR C, DCR C | C + 1, C − 1 |
| INX H | HL + 1 |
| JNZ label | Jump if the result was not zero |
| CMP B | Compare A with B; only the flags change |

```text
LDA 2050H     / A = 25H, say
MVI B, 30H
ADD B         / A = 55H
STA 2051H
HLT
```

### Rewriting the slow part in assembly, worked

A small part of a program often takes most of the running time, so only that part is written in assembly.

**Worked example.** A program of 5000 lines: one person writes 50 lines a day in either language. In a high-level language it needs 1000 lines, so 20 days. Rewriting 2% of it (20 lines) in assembly needs five times as many lines, 100: 2 more days. The writing time grows by **10%**.

**Worked example.** If that 2% took half of the running time and assembly makes it 5 times quicker: new time = 50 + 50/5 = 60. The program is **40%** quicker.

### Control memory and address sequencing

```mermaid
flowchart TD
  N0["Opcode"] --> N1
  N1["Mapping: start address"] --> N2
  N2["Control memory gives a microinstruction"] --> N3
  N3["Sequencer finds the next address"] --> N4
  N4["Control signals"]
```

The **control memory** holds microinstructions. The **control address register** holds the address of the next one. That address comes from one of four places:

- The next row (+1)
- A branch, if some condition is true
- **Mapping:** the opcode is changed into the address of its microprogram
- A return from a micro-subroutine

**Worked example.** If the opcode has 4 bits and each microprogram has 4 rows, the mapping 0-opcode-00 gives a 7-bit address. Opcode 1011 starts at 0101100 = 44.

### Blocks of a microprogrammed control unit

```mermaid
flowchart LR
  I[External input, status] --> S[Sequencer: next address] --> C[Control address register] --> M[Control memory] --> D[Control data register] --> W[Control word]
  D --> S
```

### Horizontal and vertical microinstructions, worked

**Worked example.** A machine has 3 groups of signals with 10, 20 and 30 signals, and at most one from each group is active. **Horizontal:** 60 bits. **Vertical:** each group is encoded with room for "none": 4 + 5 + 5 = 14 bits, because 11 ≤ 16, 21 ≤ 32 and 31 ≤ 32.

Horizontal is wide but quick. Vertical is narrow but needs decoders.

## Examples

### Two passes of the assembler

ORG gives the first address in hexadecimal. Each line takes one word. DEC gives a decimal number. LDA = 2, ADD = 1, STA = 3, CMA = 7200, INC = 7020, HLT = 7001.

**1.** Assemble this program and say what it leaves in Z.

```text
ORG 180
LDA X
ADD X
ADD Y
STA Z
HLT
X, DEC 61
Y, DEC 27
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 185, Y = 186, Z = 187
- Pass 2, machine code: 180: 2185, 181: 1185, 182: 1186, 183: 3187, 184: 7001
- It finds 2X + Y.
- **Z = 149**

</details>

**2.** Assemble this program and say what it leaves in Z.

```text
ORG 100
LDA Y
CMA
INC
ADD X
STA Z
HLT
X, DEC 61
Y, DEC 49
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 106, Y = 107, Z = 108
- Pass 2, machine code: 100: 2107, 101: 7200, 102: 7020, 103: 1106, 104: 3108, 105: 7001
- It finds X − Y, because CMA and INC make −Y in 2’s complement.
- **Z = 12**

</details>

**3.** Assemble this program and say what it leaves in Z.

```text
ORG 4C0
LDA X
ADD X
ADD Y
STA Z
HLT
X, DEC 54
Y, DEC 29
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 4C5, Y = 4C6, Z = 4C7
- Pass 2, machine code: 4C0: 24C5, 4C1: 14C5, 4C2: 14C6, 4C3: 34C7, 4C4: 7001
- It finds 2X + Y.
- **Z = 137**

</details>

**4.** Assemble this program and say what it leaves in Z.

```text
ORG 4D0
LDA X
ADD X
ADD Y
STA Z
HLT
X, DEC 98
Y, DEC 31
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 4D5, Y = 4D6, Z = 4D7
- Pass 2, machine code: 4D0: 24D5, 4D1: 14D5, 4D2: 14D6, 4D3: 34D7, 4D4: 7001
- It finds 2X + Y.
- **Z = 227**

</details>

**5.** Assemble this program and say what it leaves in Z.

```text
ORG 210
LDA X
ADD X
ADD Y
STA Z
HLT
X, DEC 81
Y, DEC 4
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 215, Y = 216, Z = 217
- Pass 2, machine code: 210: 2215, 211: 1215, 212: 1216, 213: 3217, 214: 7001
- It finds 2X + Y.
- **Z = 166**

</details>

**6.** Assemble this program and say what it leaves in Z.

```text
ORG 2D0
LDA X
ADD Y
STA Z
HLT
X, DEC 44
Y, DEC 1
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 2D4, Y = 2D5, Z = 2D6
- Pass 2, machine code: 2D0: 22D4, 2D1: 12D5, 2D2: 32D6, 2D3: 7001
- It finds X + Y.
- **Z = 45**

</details>

**7.** Assemble this program and say what it leaves in Z.

```text
ORG 360
LDA X
ADD Y
STA Z
HLT
X, DEC 50
Y, DEC 36
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 364, Y = 365, Z = 366
- Pass 2, machine code: 360: 2364, 361: 1365, 362: 3366, 363: 7001
- It finds X + Y.
- **Z = 86**

</details>

**8.** Assemble this program and say what it leaves in Z.

```text
ORG 320
LDA X
ADD Y
STA Z
HLT
X, DEC 81
Y, DEC 43
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 324, Y = 325, Z = 326
- Pass 2, machine code: 320: 2324, 321: 1325, 322: 3326, 323: 7001
- It finds X + Y.
- **Z = 124**

</details>

**9.** Assemble this program and say what it leaves in Z.

```text
ORG 130
LDA X
ADD X
ADD Y
STA Z
HLT
X, DEC 29
Y, DEC 49
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 135, Y = 136, Z = 137
- Pass 2, machine code: 130: 2135, 131: 1135, 132: 1136, 133: 3137, 134: 7001
- It finds 2X + Y.
- **Z = 107**

</details>

**10.** Assemble this program and say what it leaves in Z.

```text
ORG 440
LDA X
ADD X
ADD Y
STA Z
HLT
X, DEC 88
Y, DEC 54
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 445, Y = 446, Z = 447
- Pass 2, machine code: 440: 2445, 441: 1445, 442: 1446, 443: 3447, 444: 7001
- It finds 2X + Y.
- **Z = 230**

</details>

**11.** Assemble this program and say what it leaves in Z.

```text
ORG 350
LDA Y
CMA
INC
ADD X
STA Z
HLT
X, DEC 32
Y, DEC 49
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 356, Y = 357, Z = 358
- Pass 2, machine code: 350: 2357, 351: 7200, 352: 7020, 353: 1356, 354: 3358, 355: 7001
- It finds X − Y, because CMA and INC make −Y in 2’s complement.
- **Z = −17**

</details>

**12.** Assemble this program and say what it leaves in Z.

```text
ORG 370
LDA X
ADD X
ADD Y
STA Z
HLT
X, DEC 64
Y, DEC 58
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 375, Y = 376, Z = 377
- Pass 2, machine code: 370: 2375, 371: 1375, 372: 1376, 373: 3377, 374: 7001
- It finds 2X + Y.
- **Z = 186**

</details>

**13.** Assemble this program and say what it leaves in Z.

```text
ORG 400
LDA X
ADD Y
STA Z
HLT
X, DEC 23
Y, DEC 27
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 404, Y = 405, Z = 406
- Pass 2, machine code: 400: 2404, 401: 1405, 402: 3406, 403: 7001
- It finds X + Y.
- **Z = 50**

</details>

**14.** Assemble this program and say what it leaves in Z.

```text
ORG 480
LDA X
ADD X
ADD Y
STA Z
HLT
X, DEC 25
Y, DEC 27
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 485, Y = 486, Z = 487
- Pass 2, machine code: 480: 2485, 481: 1485, 482: 1486, 483: 3487, 484: 7001
- It finds 2X + Y.
- **Z = 77**

</details>

**15.** Assemble this program and say what it leaves in Z.

```text
ORG 320
LDA X
ADD Y
STA Z
HLT
X, DEC 45
Y, DEC 27
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 324, Y = 325, Z = 326
- Pass 2, machine code: 320: 2324, 321: 1325, 322: 3326, 323: 7001
- It finds X + Y.
- **Z = 72**

</details>

**16.** Assemble this program and say what it leaves in Z.

```text
ORG 210
LDA X
ADD X
ADD Y
STA Z
HLT
X, DEC 51
Y, DEC 33
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 215, Y = 216, Z = 217
- Pass 2, machine code: 210: 2215, 211: 1215, 212: 1216, 213: 3217, 214: 7001
- It finds 2X + Y.
- **Z = 135**

</details>

**17.** Assemble this program and say what it leaves in Z.

```text
ORG 110
LDA Y
CMA
INC
ADD X
STA Z
HLT
X, DEC 95
Y, DEC 41
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 116, Y = 117, Z = 118
- Pass 2, machine code: 110: 2117, 111: 7200, 112: 7020, 113: 1116, 114: 3118, 115: 7001
- It finds X − Y, because CMA and INC make −Y in 2’s complement.
- **Z = 54**

</details>

**18.** Assemble this program and say what it leaves in Z.

```text
ORG 380
LDA X
ADD Y
STA Z
HLT
X, DEC 54
Y, DEC 22
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 384, Y = 385, Z = 386
- Pass 2, machine code: 380: 2384, 381: 1385, 382: 3386, 383: 7001
- It finds X + Y.
- **Z = 76**

</details>

**19.** Assemble this program and say what it leaves in Z.

```text
ORG 280
LDA Y
CMA
INC
ADD X
STA Z
HLT
X, DEC 95
Y, DEC 3
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 286, Y = 287, Z = 288
- Pass 2, machine code: 280: 2287, 281: 7200, 282: 7020, 283: 1286, 284: 3288, 285: 7001
- It finds X − Y, because CMA and INC make −Y in 2’s complement.
- **Z = 92**

</details>

**20.** Assemble this program and say what it leaves in Z.

```text
ORG 270
LDA Y
CMA
INC
ADD X
STA Z
HLT
X, DEC 75
Y, DEC 38
Z, DEC 0
END
```

<details><summary>Show the working</summary>

- Pass 1, symbol table: X = 276, Y = 277, Z = 278
- Pass 2, machine code: 270: 2277, 271: 7200, 272: 7020, 273: 1276, 274: 3278, 275: 7001
- It finds X − Y, because CMA and INC make −Y in 2’s complement.
- **Z = 37**

</details>

## Remember

### Programming the basic computer

| Level | Add two numbers |
|---|---|
| Machine | 2004, 1005, 3006 in hex |
| Assembly | LDA A / ADD B / STA C |
| High level | C = A + B |

**Assembler, two passes**

1. **First pass:** give an address to every line and put labels in the symbol table.
2. **Second pass:** translate with the table. Two passes are needed because a label may be used before it is defined.

**Pseudo-instructions** guide the assembler and are not machine instructions: ORG, END, DEC, HEX.

**Loop:** load −n in a counter word; ISZ at the end of the loop leaves it after n rounds.

**Subroutine:** `BSA SUB` stores the return address in the *first word* of SUB. `BUN SUB I` returns through it. **Trap:** a recursive call would overwrite that word, so recursion fails without a stack.

### Control unit

**Start here.** The control unit is the conductor. In each clock step it tells the registers, the ALU and memory what to do.

| | Hardwired | Microprogrammed |
|---|---|---|
| Made of | Gates and counters | A small ROM of *microinstructions* |
| Speed | Faster | Slower |
| Changes | Rewire | Rewrite the ROM |
| Typical of | RISC | CISC |

```mermaid
flowchart LR
  IR[Opcode in IR] --> M[Mapping]
  M --> CAR[Control address register]
  CAR --> CM[(Control memory)]
  CM --> CDR[Control data register]
  CDR -->|control signals| DP[Data path]
  CDR -->|next address| S[Sequencer]
  S --> CAR
```

**Next address** can be: current + 1; a branch (with or without a condition); a mapping from the opcode; or a return from a subroutine. *Mapping example:* opcode 1011 → 0 **1011** 00 gives each routine 4 words.

| | Horizontal | Vertical |
|---|---|---|
| Bits | One for each signal, wide | Encoded fields, narrow |
| Parallel actions | Many | Few |
| Needs decoders | No | Yes |

**Exam example.** 40 signals in groups of 7, 15 and 18 of which at most one per group is active. Horizontal: 40 bits. Vertical: ⌈log₂ 8⌉ + ⌈log₂ 16⌉ + ⌈log₂ 19⌉ = 3 + 4 + 5 = **12 bits** (one code in each group means "none").

**Size of control memory** = number of microinstructions × (control bits + condition bits + address bits). For 1,024 words the address field is 10 bits.
