# Computer System Architecture

### Syllabus checklist

- [ ] Digital logic circuits and components: gates, K-map, flip-flops, sequential circuits, ICs, decoders, multiplexers, registers, counters, memory
- [ ] Data representation: number systems, complements, fixed and floating point, error detection codes
- [ ] Register transfer and micro-operations
- [ ] Basic computer organisation: instruction codes, cycle, interrupts
- [ ] Programming the basic computer: machine and assembly language, assembler, subroutines
- [ ] Microprogrammed control
- [ ] CPU: register organisation, stack, instruction formats, addressing modes, RISC
- [ ] Pipeline and vector processing, hazards, array processors
- [ ] Input-output: interface, asynchronous transfer, priority interrupt, DMA, serial communication
- [ ] Memory hierarchy: main, auxiliary, associative, cache, virtual
- [ ] Multiprocessors: interconnection, arbitration, synchronisation, cache coherence, multicore
- [ ] Further topics named in the official syllabus

Compared with the official UGC NET syllabus PDF (code 87) on 26 December 2026.

### Concept notes

#### Combinational circuits

Output depends only on the *present* inputs.

| Circuit | Function | Note |
|---|---|---|
| Half adder | S = A ⊕ B, C = AB | No carry-in |
| Full adder | S = A ⊕ B ⊕ C, carry = AB + BC + CA | 2 half adders + 1 OR |
| Decoder | n inputs, up to 2ⁿ outputs | Each output is a minterm |
| Encoder | 2ⁿ inputs, n outputs | Priority encoder resolves several active inputs |
| Multiplexer | 2ⁿ data, n select, 1 output | A 2ⁿ⁻¹×1 MUX (plus an inverter) can realise any n-variable function |
| Demultiplexer | 1 input to 2ⁿ outputs | Decoder with enable |

NAND and NOR are universal. XOR using only NAND: 4 gates. XNOR using only NOR: 4 gates.

**Ripple-carry adder:** delay grows as O(n). **Carry look-ahead:** Gᵢ = AᵢBᵢ, Pᵢ = Aᵢ ⊕ Bᵢ, Cᵢ₊₁ = Gᵢ + PᵢCᵢ; faster but more hardware.

#### Sequential circuits

Output depends on present inputs *and* stored state.

| Flip-flop | Characteristic equation | Note |
|---|---|---|
| SR | Q⁺ = S + R'Q, with SR = 0 | S = R = 1 not allowed |
| D | Q⁺ = D | Stores a bit |
| JK | Q⁺ = JQ' + K'Q | J = K = 1 toggles |
| T | Q⁺ = T ⊕ Q | Toggles when T = 1 |

**Race-around** occurs in a level-triggered JK latch when J = K = 1; edge-triggered or master-slave designs avoid it.

**Counters:** *asynchronous* (ripple) stages clock each other, slow; *synchronous* share one clock. n flip-flops give at most 2ⁿ states. Ring counter: n states. **Johnson counter: 2n states.** A mod-N counter needs ⌈log₂N⌉ flip-flops.

**Shift registers:** SISO, SIPO, PISO, PIPO.

#### Data representation

**n-bit integer ranges**

| System | Range | Zeros |
|---|---|---|
| Unsigned | 0 to 2ⁿ − 1 | 1 |
| Sign-magnitude | −(2ⁿ⁻¹ − 1) to 2ⁿ⁻¹ − 1 | 2 |
| 1's complement | same | 2 |
| **2's complement** | **−2ⁿ⁻¹ to 2ⁿ⁻¹ − 1** | 1 |

2's complement = invert all bits and add 1. **Overflow** in signed addition occurs when carry into the sign bit ≠ carry out of it (or two numbers of the same sign give the opposite sign).

**IEEE 754**

| Format | Sign | Exponent | Fraction | Bias |
|---|---|---|---|---|
| Single (32) | 1 | 8 | 23 | 127 |
| Double (64) | 1 | 11 | 52 | 1023 |

Normalised value = (−1)ˢ × 1.F × 2^(E − bias). E all 0: zero or denormal. E all 1: infinity (F = 0) or NaN (F ≠ 0).

**Codes:** BCD (8421), Excess-3 (self-complementing), Gray (successive codes differ in one bit). Binary to Gray: keep the first bit, then XOR neighbours.

**Error codes:** a minimum Hamming distance d detects **d − 1** errors and corrects **⌊(d − 1)/2⌋**. Hamming single-error correction needs r parity bits with 2ʳ ≥ m + r + 1 (m data bits).

#### Register transfer and micro-operations

R2 ← R1 is a register transfer. `P: R2 ← R1` happens only if control P = 1.

Micro-operations: transfer, arithmetic, logic, shift (logical, circular, arithmetic). *Arithmetic* right shift keeps the sign bit (divides by 2).

**Common bus:** k registers of n bits need **n multiplexers** of size k × 1.

#### Mano's basic computer

- 4096 × 16 memory, so 12-bit address. Instruction: 1 bit I (indirect), 3-bit opcode, 12-bit address.
- Registers: DR 16, AR 12, AC 16, IR 16, PC 12, TR 16, INPR 8, OUTR 8.
- **7 memory-reference** instructions: AND, ADD, LDA, STA, BUN, BSA, ISZ. Opcode 111: register-reference (I = 0) or input-output (I = 1).

**Instruction cycle:** fetch, decode, read effective address (if indirect), execute.

```text
T0: AR <- PC
T1: IR <- M[AR], PC <- PC + 1
T2: decode, AR <- IR(0-11), I <- IR(15)
```

**Assembler:** *first pass* builds the symbol table; *second pass* translates. A pseudo-instruction (ORG, END, DEC, HEX) directs the assembler and produces no machine operation.

#### Control unit

| Hardwired | Microprogrammed |
|---|---|
| Gates, flip-flops | Control memory with microinstructions |
| Faster | Slower, flexible |
| Hard to change | Easy to change |
| Typical of RISC | Typical of CISC |

**Horizontal** microinstruction: one bit per control signal, wide, much parallelism. **Vertical:** encoded fields, short, needs decoding. The *sequencer* finds the next address; *mapping* converts an opcode into a microprogram address.

#### CPU, formats, addressing

| Format | Z = X + Y style | Machine |
|---|---|---|
| Three-address | ADD R1, R2, R3 | General registers |
| Two-address | ADD R1, R2 | General registers |
| One-address | ADD X | Accumulator |
| Zero-address | ADD | Stack |

Stack machines evaluate **postfix**. (A + B) × C is AB+C×.

| Mode | Effective address or operand |
|---|---|
| Implied | In the opcode |
| Immediate | Operand is in the instruction |
| Direct | EA = A |
| Indirect | EA = M[A] |
| Register | Operand is in R |
| Register indirect | EA = R |
| Auto-increment/decrement | EA = R, then or before change R |
| Relative | EA = PC + A (position-independent code) |
| Indexed | EA = XR + A (arrays) |
| Base register | EA = BR + A (relocation) |

| RISC | CISC |
|---|---|
| Few, simple, fixed-length instructions | Many, variable length |
| Load/store only touches memory | Memory operands in many instructions |
| Many registers | Fewer registers |
| Aim: about 1 cycle per instruction | Several cycles |

**Register windows** (overlapped): window size = L + 2C + G; total registers = (L + C)W + G.

#### Pipelining

A k-stage pipeline with cycle time t completes n tasks in **(k + n − 1)t**. Cycle time = slowest stage + latch delay.

| Hazard | Cause | Remedy |
|---|---|---|
| Structural | Same resource needed twice | Duplicate resource |
| Data: RAW (true), WAR (anti), WAW (output) | Dependency | Forwarding, stall; register renaming for WAR, WAW |
| Control | Branch | Prediction, delayed branch |

**Flynn:** SISD, SIMD (array/vector), MISD (rare), MIMD (multiprocessor).

**Amdahl's law:** speedup = 1/((1 − f) + f/s), where f is the fraction improved and s its speedup. The limit is 1/(1 − f).

#### Input-output

| Method | CPU involvement |
|---|---|
| Programmed I/O | CPU polls continuously |
| Interrupt-driven | Device signals when ready; CPU moves data |
| **DMA** | Controller moves the block; CPU only starts and gets an interrupt at the end |

DMA modes: **burst**, **cycle stealing**, transparent. DMA requests are served at the end of a *machine* (bus) cycle; interrupts at the end of an *instruction*.

**Memory-mapped I/O** shares the address space and ordinary instructions. **Isolated I/O** uses separate IN/OUT instructions.

**Asynchronous transfer:** strobe or handshaking. **Priority interrupt:** daisy chaining (nearest device to CPU has the highest priority) or parallel priority. **Vectored** interrupt: the device gives the address of the routine.

#### Memory hierarchy

**Locality:** temporal (used again soon), spatial (neighbours used soon).

**Cache mapping**

| Mapping | Address fields | Pros and cons |
|---|---|---|
| Direct | Tag, line, offset | Simple; conflict misses |
| Fully associative | Tag, offset | Flexible; expensive comparison |
| k-way set-associative | Tag, set, offset | Compromise |

- Line = (block number) mod (number of lines); set = (block number) mod (number of sets).
- **Misses (3 Cs):** compulsory, capacity, conflict.
- **Write-through:** cache and memory together. **Write-back:** memory only when a dirty block is replaced.
- **Replacement:** LRU, FIFO, random. None is needed in direct mapping.

**Virtual memory:** pages to frames through a page table; TLB caches translations. A page fault brings the page from disk. See Unit 5.

**Associative (content-addressable) memory** searches by content in parallel.

**Interleaving:** consecutive addresses in different modules, so accesses overlap.

#### Multiprocessors

Interconnections: shared bus, crossbar (n² switches), multistage (**Omega:** log₂n stages of n/2 switches, blocking), hypercube (2ⁿ nodes, degree and diameter **n**).

**Tightly coupled:** shared memory. **Loosely coupled:** separate memories, message passing. **UMA** equal access time; **NUMA** unequal.

**Cache coherence:** snooping (bus) or directory (large systems). **MESI:** Modified, Exclusive, Shared, Invalid. *False sharing:* different variables in the same block cause needless invalidation.

Synchronisation: test-and-set, compare-and-swap, semaphores.

#### Further topics named in the official syllabus

**Integrated circuits:** SSI (fewer than about 10 gates), MSI (tens), LSI (hundreds to thousands), VLSI (many thousands and more). Families: TTL (common), ECL (fastest, high power), MOS (dense), CMOS (low power).

**Booth's multiplication** (signed numbers in 2's complement). Look at the current bit and the bit to its right (initially 0):

| Q₀ Q₋₁ | Action |
|---|---|
| 00, 11 | Shift only |
| 10 | A ← A − M, then shift |
| 01 | A ← A + M, then shift |

The shift is an *arithmetic* right shift of A, Q, Q₋₁; repeat n times. Runs of 1s need only two operations; alternating bits are the worst case.

*Example.* M = 0011 (3), Q = 1110 (−2). Bit pairs from the right: 00 shift; 10 subtract; 11 shift; 11 shift. So the result is −3 × 2 = **−6** = 11111010.

**Division:** *restoring* (subtract; if negative, add the divisor back) and *non-restoring* (if negative, add in the next step instead). **Floating-point addition:** align exponents (shift the smaller number), add mantissas, normalise, round.

**Register transfer language:** `R3 <- R1 + R2`, `DR <- M[AR]`, `R1 <- shl R1`. *Selective set* is OR, *selective complement* is XOR, *mask* is AND.

**Control memory sequencing:** the next address comes from incrementing, a branch (conditional or unconditional), mapping of the opcode, or a subroutine return.

**Pipelines:** an *arithmetic* pipeline divides an operation such as floating-point addition (compare exponents, align, add, normalise). An *instruction* pipeline divides fetch, decode, execute and write-back.

**Vector processing:** one instruction works on whole vectors, for example C(1:100) = A(1:100) + B(1:100). Memory interleaving supplies operands. An **attached array processor** assists a host; an **SIMD array processor** has many processing elements under one control unit.

**Serial communication:** bits go one at a time. *Asynchronous* frames have a start bit, data, parity and stop bits. *Example:* at 9600 baud with 1 start + 8 data + 1 stop bit, 9600/10 = **960 characters per second**. *Synchronous* transfer sends blocks with a common clock.

**Interprocessor arbitration:** serial (daisy chain) or parallel; priorities may be static, rotating, or first come first served.

**Memory management hardware** maps logical to physical addresses (segment and page tables, TLB) and checks protection. **Multicore:** several cores on one chip, usually with private L1 caches and a shared last-level cache.

**Program loops and subroutines (Mano):** ISZ controls a loop count; BSA stores the return address in the first word of the subroutine and BUN I returns.

### Comparison to remember

| Interrupt | Subroutine call |
|---|---|
| Starts from hardware or an event, at any time | Starts from an instruction |
| Saves state including status | Mainly return address |

### Formulas

| Quantity | Formula |
|---|---|
| CPU time | instruction count × CPI × cycle time |
| MIPS | clock in MHz / CPI |
| Average access (hierarchical) | hit time + miss rate × miss penalty |
| Average access (parallel form) | hTc + (1 − h)Tm |
| Pipeline speedup | nkt / ((k + n − 1)t), tends to k |
| Pipeline CPI with stalls | 1 + stall cycles per instruction |
| Disk access | seek + ½ rotation + transfer |
| Chips for memory | (words needed/words per chip) × (bits needed/bits per chip) |

### Solved examples

**1. 2's complement of 20 in 8 bits.** 20 = 00010100, inverted 11101011, plus 1: **11101100** = −20.

**2. IEEE single for −6.5.** 6.5 = 110.1 = 1.101 × 2². E = 2 + 127 = 129 = 10000001. Bits: 1 10000001 1010…0 = **C0D00000₁₆**.

**3. Cache fields.** 32-bit byte address, 64 KB direct-mapped cache, 64-byte blocks. Offset 6; lines 2¹⁶/2⁶ = 2¹⁰, so index 10; tag 32 − 16 = **16**. For 4-way: sets = 2⁸, index 8, tag **18**.

**4. Average access.** Hit time 2 ns, miss rate 5%, penalty 80 ns: 2 + 4 = **6 ns**.

**5. Pipeline.** Stages of 10, 12, 8, 14, 6 ns with 1 ns latch: cycle 15 ns. 100 instructions: (5 + 99) × 15 = **1560 ns**. Without a pipeline: 50 × 100 = 5000 ns. Speedup **3.2**.

**6. Amdahl.** 80% of a program is made 4 times faster: 1/(0.2 + 0.2) = **2.5**. Maximum possible: 5.

**7. Memory chips.** 64K × 16 from 16K × 4: 4 × 4 = **16 chips**, plus a 2-to-4 decoder.

**8. Hamming bits.** For 8 data bits: 2⁴ = 16 ≥ 8 + 4 + 1 = 13, so **4** parity bits.

**9. Addressing.** PC (already updated) = 501, A = 40, XR = 100. Relative EA = **541**; indexed EA = **140**; direct EA = 40.

**10. Disk.** 7200 rpm, seek 5 ms. One rotation = 60000/7200 = 8.33 ms, half = 4.17 ms. Before transfer: **9.17 ms**.

### Common traps

- Carry and overflow are different. Carry matters for unsigned, overflow for signed numbers.
- A bigger pipeline depth does not give proportional speedup, because of hazards and latches.
- Check whether "miss penalty" already includes the cache access.
- PC in relative mode is normally the address of the *next* instruction.
- Associativity up: conflict misses fall, but comparison hardware grows.

### Memory aids

- RAW is the only **R**eal data dependency.
- **J**ohnson: **J**ust double (2n).

### Quick revision

- 2's complement range −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1.
- Bias: 127, 1023.
- Mano: 7 memory-reference instructions.
- Hardwired: fast. Microprogrammed: flexible.
- Pipeline time: (k + n − 1)t.
- Hypercube: degree = diameter = log₂(nodes).
- Distance d: detect d − 1, correct ⌊(d − 1)/2⌋.
