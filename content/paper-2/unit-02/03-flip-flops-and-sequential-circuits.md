# Flip-flops and sequential circuits

Circuits that remember: registers, shift registers, counters, memory units

## Start

### The idea in one minute

Press a bell and it rings only while you press: no memory. Press a light switch and the light stays on: memory. A flip-flop is a switch that remembers one bit.

### Words you need first

| Word | Meaning |
|---|---|
| **Clock** | a regular beat of 0 and 1 |
| **Edge** | the moment of change |
| **State** | what is stored now |
| **Latch** | follows the input while enabled |
| **Flip-flop** | changes only at a clock edge |

### The whole picture

```mermaid
flowchart LR
N0["Input"]
N1["Logic"]
N2["Flip-flops"]
N3["Output"]
N0 --> N1
N1 --> N2
N2 --> N3
```

### Sequential circuits

The output depends on the inputs now and on what happened before. Synchronous circuits change with a clock; asynchronous circuits change at once.

**Advantages**

- Can count, store and follow steps

**Disadvantages and limits**

- Need a clock and careful timing

**Where it is used**

- Counters, traffic lights, processors

### Flip-flops: the basics

A flip-flop stores one bit until told to change.

**Main points**

- **SR:** set and reset; 1, 1 is forbidden
- **JK:** like SR, but 1, 1 toggles
- **D:** stores D
- **T:** toggles when T = 1

**Advantages**

- JK has no forbidden input
- D is the simplest to use

**Disadvantages and limits**

- Each bit needs its own flip-flop
- Setup and hold times must be obeyed

**Where it is used**

- Registers, counters, memory

### Registers

A row of flip-flops that stores a word. A shift register moves the bits one place at each clock.

**Where it is used**

- Serial to parallel conversion, multiply or divide by 2

### Counters

A register that goes through a fixed order of states. In a ripple counter one flip-flop drives the next. In a synchronous counter all share the clock.

**Example:** n flip-flops count at most 2ⁿ states: 3 count 0 to 7.

**Advantages**

- **Ripple:** simple
- **Synchronous:** fast

**Disadvantages and limits**

- **Ripple:** delays add up
- **Synchronous:** more gates

**Where it is used**

- Digital clocks, counting events, frequency division

### Memory unit: the basics

Many registers with an address each. Give an address and say read or write.

**Example:** 1024 words of 8 bits: 10 address lines and 8 data lines.

**Where it is used**

- Main memory, cache, registers of small devices

## Lesson

### About this topic

**On this page too:** [Clock signal and triggering](/content/paper-2/unit-02/03-flip-flops-and-sequential-circuits.md#clock-signal-and-triggering) (positive and negative level, positive and negative edge) and [Applications of sequential circuits](/content/paper-2/unit-02/03-flip-flops-and-sequential-circuits.md#applications-of-sequential-circuits) (counters, registers, memory elements, state machines, timers).

### First walk-through

**Sequential circuits** remember the past, like a lift that knows its floor. A **flip-flop** keeps one bit, called Q, until a clock pulse tells it to change. The **clock** is a steady tick that keeps every part in step.

| Type | At the clock tick | Next Q |
|---|---|---|
| SR | S = 1 sets, R = 1 resets; S = R = 1 is not allowed | S + R′Q |
| D | Copies the input D | D |
| JK | Like SR, but J = K = 1 flips Q | JQ′ + K′Q |
| T | T = 1 flips Q, T = 0 holds it | T ⊕ Q |

**Race-around** happens in a level-triggered JK when J = K = 1 and the clock stays high too long, so Q keeps flipping. A **master-slave** or edge-triggered flip-flop fixes it.

- **Register:** flip-flops side by side that store a number.
- **Shift register:** moves its bits one place per tick.
- **Counter:** steps through numbers. n flip-flops give at most 2ⁿ states.
- **Ripple counter:** passes the clock along, so it is slower. In a **synchronous** counter all flip-flops tick together.
- A ring counter has n states and a Johnson counter has 2n.

**Worked example.** A counter from 0 to 9 has 10 states. 2³ = 8 is too few and 2⁴ = 16 is enough, so it needs **4** flip-flops.

**Exam tip.** Learn the next-Q column. Most flip-flop questions need only that.

**Quick check.** A JK flip-flop has J = K = 1 and Q = 0. What is Q after the tick?

<details>
<summary>Show the answer</summary>

1. The JK flips.

</details>

### What is a sequential circuit?

A **sequential circuit** gives an output that depends on the present input **and on the past**. The past is kept as a few stored bits, called the **state**.

Press "5" in a lift. It goes up from floor 2 but down from floor 8. The same input gives a different result, because the lift remembers its floor.

```mermaid
flowchart TD
  I["Input"] --> G["Logic gates"]
  G --> O["Output"]
  G -->|"next state"| M["Memory: flip-flops"]
  M -->|"present state"| G
  C["Clock"] --> M
```

**Function:** to store bits, count, move data and do steps in a fixed order.

The gates in the middle are a [combinational circuit](/content/paper-2/unit-02/02-k-maps-and-combinational-circuits.md#what-is-a-combinational-circuit). Sequential = combinational + memory + feedback.

- **Moore machine:** the output depends on the state only.
- **Mealy machine:** the output depends on the state and the input, so it can react sooner and often needs fewer states.

### Synchronous and asynchronous sequential circuits

A **synchronous** circuit changes state only at a clock pulse, like a school where every class moves when the bell rings. An **asynchronous** circuit changes as soon as an input changes, like people who each move when they are ready.

| Point | Synchronous | Asynchronous |
|---|---|---|
| State changes | Only at a clock pulse | As soon as an input changes |
| Memory | Clocked flip-flops | Latches or feedback through gates |
| Speed | Set by the slowest path | Can be faster: no wait for a clock |
| Design and testing | Easier | Harder |
| Main problem | Clock skew | Races and hazards |
| Examples | Register, synchronous counter | SR latch, handshake circuit |

- **Clock skew:** the same pulse reaches two flip-flops at slightly different times.
- **Race:** two state bits must change together, and one wins. It is a **critical race** if the final state depends on the winner.
- **Hazard:** a short wrong output, because signals travel paths of different length.

**Exam trap.** A **ripple counter** is called asynchronous because its flip-flops do not share one clock: each one clocks the next.

### Working without a clock: request, acknowledge and the C-element

An asynchronous circuit has no clock to say "now". So its parts tell each other with two wires. This is a **handshake**.

![Handshake: the sender raises Request, the receiver raises Acknowledge, then both fall again](/assets/diagrams/request-acknowledge.svg)

1. The sender puts the data on the wires and raises **Request**.
2. The receiver takes the data and raises **Acknowledge**.
3. The sender lowers Request.
4. The receiver lowers Acknowledge. Now both are ready for the next data.

This is the **four-phase** handshake. It is safe at any speed, because each side waits for the other.

A gate that is often used here is the **Muller C-element**. It waits until its inputs **agree**.

![Muller C-element: the output becomes 1 only when A and B are both 1, becomes 0 only when both are 0, and otherwise keeps its value](/assets/diagrams/c-element.svg)

| A | B | Next Y |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | Y (keep) |
| 1 | 0 | Y (keep) |
| 1 | 1 | 1 |

**Next Y = AB + Y(A + B).** The Y on the right side shows that it remembers, so the C-element is a **sequential** part, although its sign looks like a gate.

**Worked example.** Y = 1, then A falls to 0 and B stays at 1. Next Y = 0·1 + 1·(0 + 1) = **1**: it keeps. When B also falls, Y = 0.

### Advantages and disadvantages

| Type | Advantages | Disadvantages |
|---|---|---|
| Sequential, in general | Can remember, count and follow steps; can use the same gates again and again | Harder to design; needs flip-flops; timing must be right |
| Synchronous | Predictable; easy to test; ignores short glitches between pulses | Needs a clock; the clock uses power all the time; quick parts wait for slow ones |
| Asynchronous | No clock; quick response; can use less power when idle | Can be unstable; races and hazards; hard to test |

**Worked example.** Add two 8-bit numbers. A **parallel adder** (combinational) uses 8 full adders and gives the answer in one step. A **serial adder** (sequential) uses **1** full adder and one flip-flop for the carry, but needs **8** clock pulses. Sequential saves gates; combinational saves time.

### Latch and flip-flop

A **latch** listens the whole time its control is on, like an open window. A **flip-flop** listens only at the clock's edge, like a camera shutter. The simplest latch is two NOR gates, each feeding the other.

![SR latch: two NOR gates, the output of each feeding the other](/assets/diagrams/sr-latch-nor.svg)

*The pink wires are the feedback that remembers the bit.*

![Timing: a latch follows D for the whole time the clock is high; a flip-flop copies D only at the rising edge](/assets/diagrams/latch-against-flip-flop.svg)

*D changes while the clock is high. The latch follows it, but the flip-flop does not.*

| S | R | Next Q | Meaning |
|---|---|---|---|
| 0 | 0 | Q | Keep |
| 0 | 1 | 0 | Reset |
| 1 | 0 | 1 | Set |
| 1 | 1 | ? | Not allowed |

### Clock signal and triggering

A **clock signal** is a wave that goes 0, 1, 0, 1 at a steady speed. It tells every flip-flop when to look at its input, like a drum that keeps marchers in step.

![Clock signal: a square wave with its rising edge, falling edge, high time, low time and period marked](/assets/diagrams/clock-signal.svg)

| Word | Meaning |
|---|---|
| **Rising edge** | The moment the clock goes from 0 to 1. Also called the positive or leading edge |
| **Falling edge** | The moment it goes from 1 to 0. Also called the negative or trailing edge |
| **Period, T** | Time of one full cycle, from one rising edge to the next |
| **Frequency, f** | Cycles in one second. **f = 1 ÷ T** |
| **Duty cycle** | High time ÷ period, as a percentage. Equal high and low times give 50% |

**Worked example.** The clock is 50 MHz, and it is high for 5 ns in each cycle.

1. T = 1 ÷ (50 × 10⁶) = **20 ns**
2. Duty cycle = 5 ÷ 20 = **25%**

#### Triggering

**Triggering** means the way the clock makes the circuit change its state. There are two main types, and each has two forms.

![Four kinds of triggering: positive level, negative level, positive edge and negative edge, each with the active part of the clock in pink and its symbol](/assets/diagrams/trigger-types.svg)

*A small triangle means edge. A small circle means the negative form.*

#### Level triggering

The circuit is open the **whole time** the clock stays at one level. A latch works this way, like a door that is held open.

- **Positive level triggering:** open while the clock is **1** (high). When the clock is 0, the output keeps its last value.
- **Negative level triggering:** open while the clock is **0** (low). When the clock is 1, the output keeps its last value. The sign has a small circle.

**Example.** The clock is 1 for 10 ns, and D changes 3 times in that time. A positive level latch passes all 3 changes. A negative level latch passes none of them.

#### Edge triggering

The circuit looks at its input only at the **moment the clock changes**. A flip-flop works this way, like a camera that takes one photo at each click.

- **Positive edge triggering:** acts when the clock goes **0 → 1** (rising edge). The sign has a small triangle.
- **Negative edge triggering:** acts when the clock goes **1 → 0** (falling edge). The sign has a small triangle and a small circle.

**Example.** The clock is 10 MHz, so there are 10 million rising edges in a second. A positive edge flip-flop can change at most **10 million times** a second: once in each cycle.

| Type | The circuit can change | Used in |
|---|---|---|
| **Positive level** | While the clock is 1 | Latch |
| **Negative level** | While the clock is 0 | Latch |
| **Positive edge** | Only at 0 → 1 | Flip-flop, register |
| **Negative edge** | Only at 1 → 0 | Flip-flop, many ripple counters |

#### All four compared

**The same D, four different answers.** Follow each pink line with the dashed clock edges.

![The same D and clock give four different outputs Q for positive level, negative level, positive edge and negative edge](/assets/diagrams/trigger-outputs.svg)

- **Positive level:** Q copies D while the clock is 1, and keeps the last value while it is 0.
- **Positive edge:** at the four rising edges D is 1, 1, 0, 1. So Q becomes 1, stays 1, becomes 0, then becomes 1.
- **Negative edge:** at the three falling edges D is 0, 1, 1. So Q stays 0, then becomes 1 and stays 1.

| Point | Level triggering | Edge triggering |
|---|---|---|
| Open for | Half the cycle or so | One short moment |
| Changes in one cycle | Many are possible | One at most |
| Race-around in a JK | Can happen | Cannot happen |
| Advantage | Simple, few gates | Safe and easy to predict |
| Disadvantage | A short wrong input can pass through | Needs more gates, and correct set-up and hold time |

**Exam trap.** "Edge" means the change, not the level. A positive-edge flip-flop does nothing while the clock stays at 1.

### Excitation tables and conversion

An ordinary table says "with this input, what happens?". An **excitation table** asks the reverse: "I want this change, so what input do I need?". X means either value.

| Q → next Q | S R | D | J K | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 | 0 X | 0 |
| 0 → 1 | 1 0 | 1 | 1 X | 1 |
| 1 → 0 | 0 1 | 0 | X 1 | 1 |
| 1 → 1 | X 0 | 1 | X 0 | 0 |

**Conversions:** JK becomes T by joining J = K = T. JK becomes D with J = D, K = D′. D becomes T with D = T ⊕ Q.

### Set-up time, hold time and clock speed

**Set-up time:** the input must be steady before the clock edge. **Hold time:** and a little after it.

Smallest clock period = flip-flop delay + logic delay + set-up time.

**Worked example.** 5 ns + 12 ns + 3 ns = 20 ns, so at most 50 MHz.

**Metastability:** if the input changes too near the edge, the output may hang between 0 and 1 for a while.

### Designing a sequential circuit

```mermaid
flowchart TD
  N0["State diagram"] --> N1
  N1["State table"] --> N2
  N2["Reduce the states"] --> N3
  N3["Give codes to states"] --> N4
  N4["Choose flip-flops"] --> N5
  N5["Find input equations"] --> N6
  N6["Draw the circuit"]
```

1. Draw the **state diagram**: circles are states, arrows are changes.
2. Write the **state table** and remove duplicate states.
3. Give each state a binary code. With s states you need ⌈log₂ s⌉ flip-flops.
4. Use the excitation table and K-maps to find the inputs.
5. Draw the circuit.

**Mealy machine:** the output depends on the state and the input. **Moore machine:** the output depends on the state only.

### Sequence detector, worked

A **sequence detector** is a state machine that watches a line of bits and says 1 when a pattern appears. Take the pattern **101**, where one pattern may share bits with the next (**overlapping**).

![State diagram of the 101 detector: S0 goes to S1 on 1, S1 to S2 on 0, S2 back to S1 on 1 with output 1, and S2 to S0 on 0](/assets/diagrams/sequence-detector-101.svg)

Each state remembers how much of the pattern has been seen.

| State | Meaning | Input 0: next, output | Input 1: next, output |
|---|---|---|---|
| S0 | Nothing useful yet | S0, 0 | S1, 0 |
| S1 | Seen 1 | S2, 0 | S1, 0 |
| S2 | Seen 10 | S0, 0 | S1, **1** |

After 101 the machine goes to S1, not S0, because the last 1 can start the next 101.

**Check.** Input 1 1 0 1 0 1 1 gives output 0 0 0 1 0 1 0.

This is a **Mealy** machine with 3 states, so it needs 2 flip-flops. The **Moore** machine for the same job needs 4 states, because "found it" must be a state of its own.

### Making the state table smaller

Two states are **equivalent** if, for every input, they give the same output and go to the same or equivalent states. Keep one and remove the other.

| State | Input 0: next, output | Input 1: next, output |
|---|---|---|
| a | b, 0 | c, 0 |
| b | d, 0 | c, 1 |
| c | a, 0 | b, 0 |
| d | b, 0 | c, 0 |

Rows a and d are the same, so remove d and write a in its place. State b now goes to a. **3 states** are left.

**State assignment** then gives each state a code of 0s and 1s. With s states you need at least ⌈log₂ s⌉ flip-flops. Going from 4 states to 3 saves no flip-flop, but going from 9 to 8 saves one (4 becomes 3).

### Shift registers, worked

A register moves its bits one place per tick.

![4-bit shift register: four D flip-flops, each Q joined to the next D, with one shared clock](/assets/diagrams/shift-register.svg)

**Worked example.** A 4-bit register holds 1011. Shift right with 0 coming in: 0101, then 0010, then 0001, then 0000. After 4 ticks all four old bits have left.

| Type | In | Out |
|---|---|---|
| SISO | One by one | One by one |
| SIPO | One by one | All together |
| PISO | All together | One by one |
| PIPO | All together | All together |

SIPO and PISO change serial data to parallel and back, as in USB devices.

### Counters, worked

**Worked example.** A 3-bit counter goes 000, 001, 010, 011, 100, 101, 110, 111 and back to 000.

![3-bit ripple counter: three JK flip-flops with J = K = 1, each clocked by the Q before it, with its waveforms](/assets/diagrams/ripple-counter.svg)

*Each flip-flop changes when the Q before it falls from 1 to 0.*

A **mod-n counter** has n states. Joining counters multiplies: mod-6 then mod-10 gives mod-60, as in a clock.

**Worked example.** Ripple counter with 4 flip-flops of 10 ns each: worst delay 40 ns, so the highest clock rate is 1/40 ns = 25 MHz. A synchronous counter waits for only one flip-flop and some gates.

**Ring counter (4 bits):** 1000, 0100, 0010, 0001. **Johnson counter (4 bits):** 0000, 1000, 1100, 1110, 1111, 0111, 0011, 0001: 8 states.

### Designing a down counter with JK flip-flops

A 3-bit down counter goes 7, 6, 5, …, 0, 7. A bit flips when all lower bits are **0**.

![3-bit synchronous up counter: one clock for all three JK flip-flops, and an AND gate for the last one](/assets/diagrams/synchronous-counter.svg)

*This is the up version. For a down counter, take Q₀′ and Q₁′ instead.*

| Flip-flop | J = K = |
|---|---|
| Q0 (lowest) | 1 |
| Q1 | Q0′ |
| Q2 | Q1′·Q0′ |

**Worked example.** From 100 (4): Q0 flips to 1; Q0 was 0, so Q1 flips to 1; both were 0, so Q2 flips to 0. The result is 011 (3). Correct.

For an **up** counter, use Q0 and Q1·Q0 without the bars.

**Two flip-flops where the first clocks the second** make a ripple counter. If both toggle on the falling edge, it counts 00, 01, 10, 11. If the second is clocked from Q′ of the first, it counts down.

**When does an RS flip-flop stay the same?** When S = R = 0.

### Joining counters

Counters in a row multiply: mod-5 followed by mod-8 has **40** states. The output frequency is the input ÷ 40.

**JK is called the universal flip-flop,** because it can be turned into SR, D and T.

**Combinational:** present input only. **Sequential:** present input and stored state.

### Unused states, preset and clear

A mod-10 counter has 4 flip-flops, so 16 patterns but only 10 used states. The other **6 are unused**. Noise can push the counter into one of them.

- **Lock-out:** the counter moves among unused states and never comes back.
- **Self-starting:** every unused state leads back to the count. Good designs check this.

Most flip-flops also have two inputs that work **without waiting for the clock**:

- **Preset** makes Q = 1.
- **Clear** makes Q = 0.

They set a known start when the power comes on. A ripple mod-10 counter also uses clear: when the count reaches 1010 (ten), a gate clears all the flip-flops to 0000 at once.

### Memory unit: address and data lines

Memory is a long row of numbered boxes. With k **address lines** you can name 2ᵏ boxes. The number of **data lines** is the bits in each box.

![Memory unit: k address lines, n data lines, read and write controls](/assets/diagrams/memory-unit.svg)

**Worked example.** A 1K × 8 memory: 1K = 2¹⁰, so 10 address lines and 8 data lines. It stores 8192 bits.

**Worked example.** To build 4K × 8 from 1K × 4 chips: (4 ÷ 1) × (8 ÷ 4) = **8 chips**. A 2-to-4 decoder chooses the row of chips.

**RAM** can be read and written. **ROM** is read only. **PROM** is written once, **EPROM** is erased by ultraviolet light, and **EEPROM / flash** is erased electrically (pen drives).

### Applications of sequential circuits

A sequential circuit is needed wherever a machine must **remember, count, wait or follow steps**.

The five main uses are **counters, registers, memory elements, state machines and timers**.

| Application | What it does | Where you meet it | Usual triggering |
|---|---|---|---|
| **Counter** | Counts clock pulses | Digital clock, visitor counter | Edge |
| **Register** | Holds and moves a group of bits | CPU, serial port, printer | Edge |
| **Memory element** | Keeps one bit | Latch, flip-flop, cache cell | Latch: level. Flip-flop: edge |
| **State machine** | Follows steps in order | Traffic light, lift, control unit | Edge |
| **Timer** | Measures time | Microwave oven, operating system | Edge |

The four kinds of triggering are explained in [Clock signal and triggering](/content/paper-2/unit-02/03-flip-flops-and-sequential-circuits.md#clock-signal-and-triggering).

#### 1. Counters

![Digital clock: 32,768 ticks a second go through 15 flip-flops to give 1 tick a second, then counters for seconds, minutes and hours](/assets/diagrams/digital-clock-chain.svg)

- **Digital clock:** a watch crystal ticks 32,768 times a second. As 32,768 = 2¹⁵, a chain of 15 flip-flops turns it into one tick a second. Then counters give seconds, minutes and hours.
- **Event counter:** people through a gate, items on a factory belt.
- **Frequency counter:** counts the pulses in a known time. 500 pulses in 0.1 second means 5,000 a second, or 5 kHz.
- **Frequency divider:** each T flip-flop with T = 1 halves the frequency. n of them divide it by 2ⁿ.

**Worked example.** A 16 MHz clock goes through 4 such flip-flops: 16 ÷ 2⁴ = **1 MHz**.

#### 2. Registers

![8-bit register: eight D flip-flops with one shared clock, holding 10110101](/assets/diagrams/register-8-bit.svg)

- **Store:** the numbers that the CPU is working on.
- **Transfer:** copy data from one register to another over the bus.
- **Change:** a shift register moves the bits. One place left multiplies an unsigned number by 2, if no 1 falls off the end.

#### 3. Memory elements

A **memory element** is the smallest part that keeps a bit. It has two steady states, 0 and 1.

| Memory element | Keeps a bit | Triggering | Used in |
|---|---|---|---|
| Latch | While its control is off | Level | Holding an address steady on a bus |
| Flip-flop | Until the next clock edge | Edge | Registers, counters |
| SRAM cell | While the power is on | Opened by its row line | Cache |

**RAM** and cache hold running programs. They lose the data when the power goes off.

**Exam trap.** Some notes also list ROM here. A basic ROM gives the same word for the same address each time and has no state to change, so digital logic books treat it as **combinational**.

#### 4. State machines

A **state machine** has a fixed set of states and moves from one to the next by rules. Flip-flops hold the present state, and gates work out the next one.

```mermaid
flowchart LR
  R["Red: stop"] -->|"time is over"| G["Green: go"]
  G -->|"time is over"| Y["Yellow: get ready to stop"]
  Y -->|"time is over"| R
```

**Worked example.** This traffic light has 3 states. One flip-flop gives only 2 states, and two give 4. So it needs **2 flip-flops**, and one state is not used.

- **Control systems:** traffic lights, lifts, washing machines, vending machines.
- **Communication:** a protocol waits, sends, waits for the reply, then sends again. Each of these is a state.
- **In a CPU:** the control unit goes through fetch, decode and execute.
- **Finding a pattern:** a **Moore** or **Mealy** machine reads bits one by one and gives 1 when it has seen a certain pattern. One is designed in [Sequence detector, worked](/content/paper-2/unit-02/03-flip-flops-and-sequential-circuits.md#sequence-detector-worked).

#### 5. Timers

**Timers** measure time, make a delay or start work at a fixed moment. A timer is a counter fed by a clock of known speed.

- **Delay:** a microwave oven, or a screen that turns off when nobody touches it.
- **Scheduling:** the timer interrupt tells the operating system when to give the CPU to the next process.
- **Watchdog timer:** restarts a machine if its program hangs.

**Worked example.** A 16-bit timer counts a 1 MHz clock, so each tick is 1 µs. It overflows after 2¹⁶ = 65,536 ticks, which is about **65.5 ms**.

#### 6. Processors: all of them together

![Inside a CPU: registers in pink are sequential, the multiplexer and the ALU in blue are combinational, and the result returns to a register at the clock](/assets/diagrams/cpu-both-kinds.svg)

- **Registers** hold the numbers that the CPU is working on.
- The **program counter** holds the address of the next instruction.
- The **control unit** goes through fetch, decode and execute, one state after another.

**Exam trap.** Some notes put the ALU in the list of sequential circuits. The adder and the logic part of an ALU are **combinational**. The registers around it are sequential.

#### 7. Communication

![Two shift registers: the sender turns eight bits side by side into a line of bits, and the receiver puts them side by side again](/assets/diagrams/serial-link.svg)

- **Serial port:** one shift register sends the bits one after another, and another collects them.
- **Modem:** in **FSK** (frequency shift keying), one tone means 0 and another tone means 1. A counter can tell them apart by counting the pulses in a fixed time.

**Worked example.** A shift register with a 1 MHz clock moves one bit each 1 µs. One byte takes **8 µs**. A real serial port adds extra bits to mark the start and the end.

#### 8. Microcontrollers

A **microcontroller** has timers, counters, registers and a serial port on its chip. All of them are sequential.

#### 9. Asynchronous circuits

They are used for handshakes between devices of different speeds, and for removing the bounce of a push button.

The other kind is in [Applications of combinational circuits](/content/paper-2/unit-02/02-k-maps-and-combinational-circuits.md#applications-of-combinational-circuits).

## Examples

### Following a flip-flop

Use the characteristic table: hold, reset, set, toggle. In JK, 11 toggles. In SR, 11 is not allowed.

**1.** A D flip-flop starts at Q = 1. The inputs D at four clock pulses are 0, 0, 0, 0. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: D = 0, copies D, Q goes 1 → 0
- Pulse 2: D = 0, copies D, Q goes 0 → 0
- Pulse 3: D = 0, copies D, Q goes 0 → 0
- Pulse 4: D = 0, copies D, Q goes 0 → 0
- **Q ends at 0**

</details>

**2.** A JK flip-flop starts at Q = 0. The inputs JK at four clock pulses are 00, 10, 10, 01. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: JK = 00, holds, Q goes 0 → 0
- Pulse 2: JK = 10, sets, Q goes 0 → 1
- Pulse 3: JK = 10, sets, Q goes 1 → 1
- Pulse 4: JK = 01, resets, Q goes 1 → 0
- **Q ends at 0**

</details>

**3.** A JK flip-flop starts at Q = 0. The inputs JK at four clock pulses are 11, 10, 11, 01. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: JK = 11, toggles, Q goes 0 → 1
- Pulse 2: JK = 10, sets, Q goes 1 → 1
- Pulse 3: JK = 11, toggles, Q goes 1 → 0
- Pulse 4: JK = 01, resets, Q goes 0 → 0
- **Q ends at 0**

</details>

**4.** A T flip-flop starts at Q = 1. The inputs T at four clock pulses are 1, 1, 0, 1. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: T = 1, toggles, Q goes 1 → 0
- Pulse 2: T = 1, toggles, Q goes 0 → 1
- Pulse 3: T = 0, holds, Q goes 1 → 1
- Pulse 4: T = 1, toggles, Q goes 1 → 0
- **Q ends at 0**

</details>

**5.** A D flip-flop starts at Q = 1. The inputs D at four clock pulses are 0, 1, 1, 0. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: D = 0, copies D, Q goes 1 → 0
- Pulse 2: D = 1, copies D, Q goes 0 → 1
- Pulse 3: D = 1, copies D, Q goes 1 → 1
- Pulse 4: D = 0, copies D, Q goes 1 → 0
- **Q ends at 0**

</details>

**6.** A D flip-flop starts at Q = 0. The inputs D at four clock pulses are 0, 1, 1, 1. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: D = 0, copies D, Q goes 0 → 0
- Pulse 2: D = 1, copies D, Q goes 0 → 1
- Pulse 3: D = 1, copies D, Q goes 1 → 1
- Pulse 4: D = 1, copies D, Q goes 1 → 1
- **Q ends at 1**

</details>

**7.** A JK flip-flop starts at Q = 0. The inputs JK at four clock pulses are 01, 00, 11, 10. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: JK = 01, resets, Q goes 0 → 0
- Pulse 2: JK = 00, holds, Q goes 0 → 0
- Pulse 3: JK = 11, toggles, Q goes 0 → 1
- Pulse 4: JK = 10, sets, Q goes 1 → 1
- **Q ends at 1**

</details>

**8.** A T flip-flop starts at Q = 0. The inputs T at four clock pulses are 0, 0, 1, 1. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: T = 0, holds, Q goes 0 → 0
- Pulse 2: T = 0, holds, Q goes 0 → 0
- Pulse 3: T = 1, toggles, Q goes 0 → 1
- Pulse 4: T = 1, toggles, Q goes 1 → 0
- **Q ends at 0**

</details>

**9.** A D flip-flop starts at Q = 0. The inputs D at four clock pulses are 1, 1, 1, 0. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: D = 1, copies D, Q goes 0 → 1
- Pulse 2: D = 1, copies D, Q goes 1 → 1
- Pulse 3: D = 1, copies D, Q goes 1 → 1
- Pulse 4: D = 0, copies D, Q goes 1 → 0
- **Q ends at 0**

</details>

**10.** A D flip-flop starts at Q = 0. The inputs D at four clock pulses are 0, 1, 0, 0. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: D = 0, copies D, Q goes 0 → 0
- Pulse 2: D = 1, copies D, Q goes 0 → 1
- Pulse 3: D = 0, copies D, Q goes 1 → 0
- Pulse 4: D = 0, copies D, Q goes 0 → 0
- **Q ends at 0**

</details>

**11.** An SR flip-flop starts at Q = 1. The inputs SR at four clock pulses are 10, 10, 00, 00. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: SR = 10, sets, Q goes 1 → 1
- Pulse 2: SR = 10, sets, Q goes 1 → 1
- Pulse 3: SR = 00, holds, Q goes 1 → 1
- Pulse 4: SR = 00, holds, Q goes 1 → 1
- **Q ends at 1**

</details>

**12.** An SR flip-flop starts at Q = 1. The inputs SR at four clock pulses are 01, 10, 00, 10. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: SR = 01, resets, Q goes 1 → 0
- Pulse 2: SR = 10, sets, Q goes 0 → 1
- Pulse 3: SR = 00, holds, Q goes 1 → 1
- Pulse 4: SR = 10, sets, Q goes 1 → 1
- **Q ends at 1**

</details>

**13.** A T flip-flop starts at Q = 1. The inputs T at four clock pulses are 1, 0, 1, 1. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: T = 1, toggles, Q goes 1 → 0
- Pulse 2: T = 0, holds, Q goes 0 → 0
- Pulse 3: T = 1, toggles, Q goes 0 → 1
- Pulse 4: T = 1, toggles, Q goes 1 → 0
- **Q ends at 0**

</details>

**14.** An SR flip-flop starts at Q = 0. The inputs SR at four clock pulses are 00, 01, 10, 01. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: SR = 00, holds, Q goes 0 → 0
- Pulse 2: SR = 01, resets, Q goes 0 → 0
- Pulse 3: SR = 10, sets, Q goes 0 → 1
- Pulse 4: SR = 01, resets, Q goes 1 → 0
- **Q ends at 0**

</details>

**15.** An SR flip-flop starts at Q = 1. The inputs SR at four clock pulses are 00, 00, 01, 10. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: SR = 00, holds, Q goes 1 → 1
- Pulse 2: SR = 00, holds, Q goes 1 → 1
- Pulse 3: SR = 01, resets, Q goes 1 → 0
- Pulse 4: SR = 10, sets, Q goes 0 → 1
- **Q ends at 1**

</details>

**16.** A D flip-flop starts at Q = 0. The inputs D at four clock pulses are 1, 1, 0, 1. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: D = 1, copies D, Q goes 0 → 1
- Pulse 2: D = 1, copies D, Q goes 1 → 1
- Pulse 3: D = 0, copies D, Q goes 1 → 0
- Pulse 4: D = 1, copies D, Q goes 0 → 1
- **Q ends at 1**

</details>

**17.** A T flip-flop starts at Q = 0. The inputs T at four clock pulses are 1, 1, 1, 0. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: T = 1, toggles, Q goes 0 → 1
- Pulse 2: T = 1, toggles, Q goes 1 → 0
- Pulse 3: T = 1, toggles, Q goes 0 → 1
- Pulse 4: T = 0, holds, Q goes 1 → 1
- **Q ends at 1**

</details>

**18.** An SR flip-flop starts at Q = 0. The inputs SR at four clock pulses are 01, 01, 00, 10. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: SR = 01, resets, Q goes 0 → 0
- Pulse 2: SR = 01, resets, Q goes 0 → 0
- Pulse 3: SR = 00, holds, Q goes 0 → 0
- Pulse 4: SR = 10, sets, Q goes 0 → 1
- **Q ends at 1**

</details>

**19.** A D flip-flop starts at Q = 0. The inputs D at four clock pulses are 1, 0, 0, 1. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: D = 1, copies D, Q goes 0 → 1
- Pulse 2: D = 0, copies D, Q goes 1 → 0
- Pulse 3: D = 0, copies D, Q goes 0 → 0
- Pulse 4: D = 1, copies D, Q goes 0 → 1
- **Q ends at 1**

</details>

**20.** A JK flip-flop starts at Q = 0. The inputs JK at four clock pulses are 10, 00, 00, 01. Find Q after each pulse.

<details><summary>Show the working</summary>

- Pulse 1: JK = 10, sets, Q goes 0 → 1
- Pulse 2: JK = 00, holds, Q goes 1 → 1
- Pulse 3: JK = 00, holds, Q goes 1 → 1
- Pulse 4: JK = 01, resets, Q goes 1 → 0
- **Q ends at 0**

</details>

### Counters

n flip-flops give 2ⁿ states. After the last state the counter goes back to 0.

**1.** An 8-bit up counter shows 126. What does it show after 143 pulses?

<details><summary>Show the working</summary>

- It counts from 0 to 255 and starts again, so work mod 256.
- (126 + 143) mod 256 = 269 mod 256
- **13**

</details>

**2.** A 5-bit ripple counter gets a 16,000 kHz clock. What is the frequency at its last output?

<details><summary>Show the working</summary>

- Every flip-flop divides the frequency by 2.
- 16,000 ÷ 2⁵ = 16,000 ÷ 32
- **500 kHz**

</details>

**3.** A 6-bit up counter shows 59. What does it show after 355 pulses?

<details><summary>Show the working</summary>

- It counts from 0 to 63 and starts again, so work mod 64.
- (59 + 355) mod 64 = 414 mod 64
- **30**

</details>

**4.** A 3-bit ripple counter gets a 4,000 kHz clock. What is the frequency at its last output?

<details><summary>Show the working</summary>

- Every flip-flop divides the frequency by 2.
- 4,000 ÷ 2³ = 4,000 ÷ 8
- **500 kHz**

</details>

**5.** A 5-bit ripple counter gets a 4,000 kHz clock. What is the frequency at its last output?

<details><summary>Show the working</summary>

- Every flip-flop divides the frequency by 2.
- 4,000 ÷ 2⁵ = 4,000 ÷ 32
- **125 kHz**

</details>

**6.** An 8-bit up counter shows 76. What does it show after 87 pulses?

<details><summary>Show the working</summary>

- It counts from 0 to 255 and starts again, so work mod 256.
- (76 + 87) mod 256 = 163 mod 256
- **163**

</details>

**7.** An 8-bit up counter shows 84. What does it show after 10 pulses?

<details><summary>Show the working</summary>

- It counts from 0 to 255 and starts again, so work mod 256.
- (84 + 10) mod 256 = 94 mod 256
- **94**

</details>

**8.** How many flip-flops does a mod-169 binary counter need, and how many states are left unused?

<details><summary>Show the working</summary>

- We need 2ⁿ ≥ 169.
- 2⁷ = 128 is too small. 2⁸ = 256 is enough.
- **8 flip-flops**, and 256 − 169 = **87 unused states**

</details>

**9.** A 5-bit up counter shows 5. What does it show after 145 pulses?

<details><summary>Show the working</summary>

- It counts from 0 to 31 and starts again, so work mod 32.
- (5 + 145) mod 32 = 150 mod 32
- **22**

</details>

**10.** A 6-bit ripple counter gets a 12,000 kHz clock. What is the frequency at its last output?

<details><summary>Show the working</summary>

- Every flip-flop divides the frequency by 2.
- 12,000 ÷ 2⁶ = 12,000 ÷ 64
- **187.5 kHz**

</details>

**11.** A 3-bit up counter shows 1. What does it show after 301 pulses?

<details><summary>Show the working</summary>

- It counts from 0 to 7 and starts again, so work mod 8.
- (1 + 301) mod 8 = 302 mod 8
- **6**

</details>

**12.** An 8-bit up counter shows 92. What does it show after 53 pulses?

<details><summary>Show the working</summary>

- It counts from 0 to 255 and starts again, so work mod 256.
- (92 + 53) mod 256 = 145 mod 256
- **145**

</details>

**13.** A 7-bit ripple counter gets a 16,000 kHz clock. What is the frequency at its last output?

<details><summary>Show the working</summary>

- Every flip-flop divides the frequency by 2.
- 16,000 ÷ 2⁷ = 16,000 ÷ 128
- **125 kHz**

</details>

**14.** A 5-bit ripple counter gets a 12,000 kHz clock. What is the frequency at its last output?

<details><summary>Show the working</summary>

- Every flip-flop divides the frequency by 2.
- 12,000 ÷ 2⁵ = 12,000 ÷ 32
- **375 kHz**

</details>

**15.** How many flip-flops does a mod-68 binary counter need, and how many states are left unused?

<details><summary>Show the working</summary>

- We need 2ⁿ ≥ 68.
- 2⁶ = 64 is too small. 2⁷ = 128 is enough.
- **7 flip-flops**, and 128 − 68 = **60 unused states**

</details>

**16.** How many flip-flops does a mod-34 binary counter need, and how many states are left unused?

<details><summary>Show the working</summary>

- We need 2ⁿ ≥ 34.
- 2⁵ = 32 is too small. 2⁶ = 64 is enough.
- **6 flip-flops**, and 64 − 34 = **30 unused states**

</details>

**17.** A 3-bit ripple counter gets a 1,000 kHz clock. What is the frequency at its last output?

<details><summary>Show the working</summary>

- Every flip-flop divides the frequency by 2.
- 1,000 ÷ 2³ = 1,000 ÷ 8
- **125 kHz**

</details>

**18.** A 6-bit up counter shows 11. What does it show after 222 pulses?

<details><summary>Show the working</summary>

- It counts from 0 to 63 and starts again, so work mod 64.
- (11 + 222) mod 64 = 233 mod 64
- **41**

</details>

**19.** A 4-bit up counter shows 12. What does it show after 238 pulses?

<details><summary>Show the working</summary>

- It counts from 0 to 15 and starts again, so work mod 16.
- (12 + 238) mod 16 = 250 mod 16
- **10**

</details>

**20.** A 6-bit ripple counter gets a 8,000 kHz clock. What is the frequency at its last output?

<details><summary>Show the working</summary>

- Every flip-flop divides the frequency by 2.
- 8,000 ÷ 2⁶ = 8,000 ÷ 64
- **125 kHz**

</details>

### Shift registers, ring and Johnson counters

Write the four bits again after each pulse. Do not try it in your head.

**1.** A 4-bit shift register holds 0001 and shifts left. The serial input bits are 0, 0, 0. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The new bit enters on the right.
- Pulse 1: 0001 → 0010
- Pulse 2: 0010 → 0100
- Pulse 3: 0100 → 1000
- **1000**

</details>

**2.** A 4-bit shift register holds 0100 and shifts left. The serial input bits are 0, 0, 0. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The new bit enters on the right.
- Pulse 1: 0100 → 1000
- Pulse 2: 1000 → 0000
- Pulse 3: 0000 → 0000
- **0000**

</details>

**3.** A 4-bit shift register holds 1101 and shifts right. The serial input bits are 0, 1, 0. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The new bit enters on the left.
- Pulse 1: 1101 → 0110
- Pulse 2: 0110 → 1011
- Pulse 3: 1011 → 0101
- **0101**

</details>

**4.** A 4-bit ring counter holds 0100 and shifts right. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The last bit goes back to the front.
- Pulse 1: 0100 → 0010
- Pulse 2: 0010 → 0001
- Pulse 3: 0001 → 1000
- **1000**

</details>

**5.** A 4-bit ring counter holds 1000 and shifts right. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The last bit goes back to the front.
- Pulse 1: 1000 → 0100
- Pulse 2: 0100 → 0010
- Pulse 3: 0010 → 0001
- **0001**

</details>

**6.** A 4-bit ring counter holds 0111 and shifts right. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The last bit goes back to the front.
- Pulse 1: 0111 → 1011
- Pulse 2: 1011 → 1101
- Pulse 3: 1101 → 1110
- **1110**

</details>

**7.** A 4-bit ring counter holds 1101 and shifts right. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The last bit goes back to the front.
- Pulse 1: 1101 → 1110
- Pulse 2: 1110 → 0111
- Pulse 3: 0111 → 1011
- **1011**

</details>

**8.** A 4-bit shift register holds 0101 and shifts left. The serial input bits are 1, 1, 0. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The new bit enters on the right.
- Pulse 1: 0101 → 1011
- Pulse 2: 1011 → 0111
- Pulse 3: 0111 → 1110
- **1110**

</details>

**9.** A 4-bit shift register holds 1010 and shifts left. The serial input bits are 1, 1, 1. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The new bit enters on the right.
- Pulse 1: 1010 → 0101
- Pulse 2: 0101 → 1011
- Pulse 3: 1011 → 0111
- **0111**

</details>

**10.** A 4-bit Johnson counter holds 1000 and shifts right. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The last bit is turned over, then goes to the front.
- Pulse 1: 1000 → 1100
- Pulse 2: 1100 → 1110
- Pulse 3: 1110 → 1111
- **1111**

</details>

**11.** A 4-bit Johnson counter holds 1010 and shifts right. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The last bit is turned over, then goes to the front.
- Pulse 1: 1010 → 1101
- Pulse 2: 1101 → 0110
- Pulse 3: 0110 → 1011
- **1011**

</details>

**12.** A 4-bit Johnson counter holds 0111 and shifts right. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The last bit is turned over, then goes to the front.
- Pulse 1: 0111 → 0011
- Pulse 2: 0011 → 0001
- Pulse 3: 0001 → 0000
- **0000**

</details>

**13.** A 4-bit Johnson counter holds 1110 and shifts right. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The last bit is turned over, then goes to the front.
- Pulse 1: 1110 → 1111
- Pulse 2: 1111 → 0111
- Pulse 3: 0111 → 0011
- **0011**

</details>

**14.** A 4-bit shift register holds 0011 and shifts left. The serial input bits are 0, 1, 0. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The new bit enters on the right.
- Pulse 1: 0011 → 0110
- Pulse 2: 0110 → 1101
- Pulse 3: 1101 → 1010
- **1010**

</details>

**15.** A 4-bit shift register holds 0101 and shifts right. The serial input bits are 1, 1, 1. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The new bit enters on the left.
- Pulse 1: 0101 → 1010
- Pulse 2: 1010 → 1101
- Pulse 3: 1101 → 1110
- **1110**

</details>

**16.** A 4-bit shift register holds 1110 and shifts left. The serial input bits are 0, 0, 1. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The new bit enters on the right.
- Pulse 1: 1110 → 1100
- Pulse 2: 1100 → 1000
- Pulse 3: 1000 → 0001
- **0001**

</details>

**17.** A 4-bit shift register holds 0111 and shifts right. The serial input bits are 0, 0, 0. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The new bit enters on the left.
- Pulse 1: 0111 → 0011
- Pulse 2: 0011 → 0001
- Pulse 3: 0001 → 0000
- **0000**

</details>

**18.** A 4-bit shift register holds 1000 and shifts right. The serial input bits are 1, 0, 0. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The new bit enters on the left.
- Pulse 1: 1000 → 1100
- Pulse 2: 1100 → 0110
- Pulse 3: 0110 → 0011
- **0011**

</details>

**19.** A 4-bit Johnson counter holds 1001 and shifts right. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The last bit is turned over, then goes to the front.
- Pulse 1: 1001 → 0100
- Pulse 2: 0100 → 1010
- Pulse 3: 1010 → 1101
- **1101**

</details>

**20.** A 4-bit shift register holds 1001 and shifts left. The serial input bits are 1, 0, 1. What does it hold after 3 pulses?

<details><summary>Show the working</summary>

- The new bit enters on the right.
- Pulse 1: 1001 → 0011
- Pulse 2: 0011 → 0110
- Pulse 3: 0110 → 1101
- **1101**

</details>

## Remember

### Flip-flops

**Start here.** A flip-flop remembers one bit. It changes only at a clock edge, as a camera records only at the click.

| Type | Next state Q⁺ | Behaviour |
|---|---|---|
| SR | S + R′Q, with SR = 0 | Set, reset; S = R = 1 forbidden |
| D | D | Copies the input |
| JK | JQ′ + K′Q | As SR, but J = K = 1 toggles |
| T | T ⊕ Q | Toggles if T = 1 |

**Excitation table** (which input gives this change?). X means don't care:

| Q → Q⁺ | S R | D | J K | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 | 0 X | 0 |
| 0 → 1 | 1 0 | 1 | 1 X | 1 |
| 1 → 0 | 0 1 | 0 | X 1 | 1 |
| 1 → 1 | X 0 | 1 | X 0 | 0 |

- **Latch:** reacts for the whole time the clock is high. **Flip-flop:** reacts at an edge.
- **Race-around:** a level-triggered JK with J = K = 1 toggles again and again in one pulse. Edge triggering or master-slave cures it.
- **Convert:** JK to D by J = D, K = D′. JK to T by J = K = T.

### Sequential design

**Mealy** output depends on state and input. **Moore** output depends on state only, and may need more states.

Steps: state diagram → state table → reduce states → assign bits → excitation table → maps → circuit.

```mermaid
stateDiagram-v2
  [*] --> S0
  S0 --> S1: 1 / 0
  S0 --> S0: 0 / 0
  S1 --> S1: 1 / 0
  S1 --> S2: 0 / 0
  S2 --> S1: 1 / 1
  S2 --> S0: 0 / 0
```

This Mealy machine finds **101** with overlap. On 10101 it gives 0, 0, 1, 0, 1.

### Registers and counters

- **Register:** n flip-flops hold n bits. **Shift register** types: SISO, SIPO, PISO, PIPO.
- **Counter:** a register that steps through states.

| Counter | States with n flip-flops |
|---|---|
| Binary | 2ⁿ |
| Ring | n |
| Johnson (twisted ring) | 2n |

- **Ripple counter:** each stage clocks the next. It is simple but slow: the delay is n × t. **Synchronous:** one clock for all.
- A mod-10 counter needs ⌈log₂ 10⌉ = **4** flip-flops. A mod-6 followed by a mod-10 divides the clock by **60**.

**Exam example.** A 4-bit ripple counter with 20 ns per flip-flop settles in 80 ns, so the top clock rate is 1/80 ns = **12.5 MHz**.

### Memory unit

A memory of 2ᵏ words of n bits has k address lines and n data lines. **4K × 8** has 12 address lines and 8 data lines.

**Chips needed** = (words wanted ÷ words per chip) × (bits wanted ÷ bits per chip). For 64K × 16 from 16K × 8: 4 × 2 = **8** chips, with a 2 × 4 decoder.

| | SRAM | DRAM |
|---|---|---|
| Cell | About 6 transistors | 1 transistor + 1 capacitor |
| Refresh | No | Yes |
| Speed and cost | Fast, dear | Slower, cheap |
| Used for | Cache | Main memory |

## Recall

**How many flip-flops does a mod-12 Johnson counter need?**

**6**. 2n = 12.

---

**How many 1K × 4 chips build an 8K × 8 memory?**

**16**. 8 × 2.

---

**Which J and K move Q from 1 to 0?**

**K = 1**, J does not matter.
