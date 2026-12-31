# Input-output organization

Talking to keyboard and disk: interfaces, interrupts, priority, DMA, serial communication

## Start

### The idea in one minute

The CPU is a very fast chef and a printer is a slow waiter. If the chef stands and waits, the kitchen stops. Input-output organisation keeps them working well together.

### Words you need first

| Word | Meaning |
|---|---|
| **Peripheral** | a device around the computer |
| **Interface** | a translator between device and bus |
| **Handshake** | "ready?" and "yes" |
| **DMA** | direct memory access |
| **Priority** | who is served first |

### The whole picture

```mermaid
flowchart LR
N0["CPU"]
N1["Bus"]
N2["Interface"]
N3["Device"]
N0 --> N1
N1 --> N2
N2 --> N3
```

### Peripheral devices

Everything that brings data in, takes it out or stores it outside main memory.

**Where it is used**

- Keyboard, monitor, disk, printer, network card

### Input-output interface

It sits between the bus and a device, because they differ in speed, voltage and data form.

**Main points**

- Data register
- Status register
- Control register

**Main points**

- **Memory-mapped I/O:** devices have memory addresses
- **Isolated I/O:** separate instructions IN and OUT

**Where it is used**

- Matches speed, signal and code of a device to the processor

### Asynchronous data transfer

Two units without a common clock use signals. A strobe says "data is here". A handshake also answers "I have it".

**Advantages**

- **Handshake:** safe

**Disadvantages and limits**

- **Handshake:** more signals
- **Strobe:** the sender never knows whether the data was taken

### Modes of transfer: the basics

Three ways to move data.

**Main points**

- **Programmed I/O:** the CPU keeps asking
- **Interrupt:** the device calls
- **DMA:** a controller moves a whole block

**Example:** Programmed: stand beside the washing machine. Interrupt: it beeps. DMA: someone else does the laundry.

**Advantages**

- **Programmed:** simple
- **Interrupt:** processor stays free
- **DMA:** best for large blocks

**Disadvantages and limits**

- **Programmed:** processor waits
- **Interrupt:** work for each item
- **DMA:** extra hardware

### Priority interrupt: the basics

Decides who is served first when several call. A daisy chain gives priority by position. A parallel encoder is quicker.

**Where it is used**

- Power failure first, keyboard later

### Direct memory access

The DMA controller borrows the bus and moves data between device and memory.

```mermaid
flowchart LR
C[CPU] -->|start, address, count| D[DMA controller]
D <-->|data| M[Memory]
D <-->|data| P[Disk]
D -->|interrupt: finished| C
```

**Advantages**

- CPU is free
- Very quick for large blocks

**Disadvantages and limits**

- Needs a controller
- CPU may wait for the bus (cycle stealing)

**Where it is used**

- Disk, sound, network, graphics

### Serial communication

Bits go one after another on one line.

**Main points**

- **Simplex:** one way
- **Half-duplex:** both ways by turns
- **Full duplex:** both at once

**Advantages**

- Cheap, works over long distances

**Disadvantages and limits**

- Each bit needs its turn

**Where it is used**

- USB, mouse, modem

## Lesson

### First walk-through

Keyboards, disks and printers are far slower than the processor and speak in different ways. An **I/O interface** sits between them, like a translator.

Three ways to move data:

- **Programmed I/O:** the CPU keeps asking "ready yet?". Simple but wasteful.
- **Interrupt-driven I/O:** the device calls the CPU when it is ready.
- **DMA (direct memory access):** a DMA controller moves a whole block between device and memory, and tells the CPU only at the end. Best for disks.

In DMA, **burst mode** takes the bus for the whole block. **Cycle stealing** takes one bus cycle at a time.

**Memory-mapped I/O** treats devices like memory addresses. **Isolated I/O** uses separate addresses and special instructions.

**Priority:** if two devices call together, who goes first? **Daisy chaining** connects them in a line, and the one nearest the CPU wins. **Polling** asks each in turn using software.

**Handshaking** uses two signals, "data is ready" and "data received", so neither side runs ahead.

**Serial communication** sends one bit after another. **Asynchronous** serial adds a start bit and stop bits to each character. **Synchronous** sends long blocks with a shared clock.

**Worked example.** 1 start, 8 data and 1 stop bit at 9600 bits per second: each character uses 10 bits, so 960 characters per second.

**Exam tip.** A **vectored** interrupt tells the CPU where its service program is. A **non-maskable** interrupt cannot be ignored.

**Quick check.** Which method frees the CPU most during a large disk read?

<details>
<summary>Show the answer</summary>

DMA.

</details>

### Peripheral devices and the I/O interface

**Peripherals** are the keyboard, mouse, screen, printer and disk. They need an interface because they are slower, use other signals and other data codes, and work in their own ways.

| | Memory-mapped I/O | Isolated I/O |
|---|---|---|
| Addresses | Shared with memory | Separate |
| Instructions | Ordinary load and store | Special IN and OUT |
| Loses | Some memory addresses | Nothing, but needs extra control lines |

### Direction words: read and write

"Read" and "write" are seen from the **CPU**. An **input** (I/O read) brings data from a device towards memory. An **output** (I/O write) sends data from memory to the device.

**I/O components:** the **interface** changes signals and data forms, the **controller** runs one device, the **channel** or **I/O processor** runs whole programs of transfers.

### Asynchronous transfer: strobe and handshake

Two devices with different clocks need a signal to agree.

- **Strobe:** one signal says "take it now". The sender never learns whether the data was taken.
- **Handshake:** two signals. "Data valid" from the sender, "data accepted" from the receiver. Safer.

```mermaid
sequenceDiagram
  Sender->>Receiver: Data on the bus, valid = 1
  Receiver->>Sender: accepted = 1
  Sender->>Receiver: valid = 0
  Receiver->>Sender: accepted = 0 (ready again)
```

### Synchronous bus, and growing I/O helpers

**Synchronous bus:** both sides follow one clock, so each item moves in a time slot known in advance. **Asynchronous bus:** the sides use **handshake** signals instead.

**From simple to clever:** I/O module (CPU does the moving) → DMA (moves a block alone) → I/O channel (runs its own I/O program) → I/O processor (has its own memory, nearly a small computer).

### Three modes of transfer compared

```mermaid
flowchart TD
  D["Data from a device"] --> A["Programmed: CPU waits and copies"]
  D --> B["Interrupt: device calls, then CPU copies"]
  D --> C["DMA: controller copies, CPU is free"]
```

| | Programmed | Interrupt | DMA |
|---|---|---|---|
| CPU while waiting | Keeps asking | Does other work | Does other work |
| CPU moves the data | Yes | Yes | No |
| Good for | Very simple systems | Keyboard | Disk, network |

**Worked example.** A disk sends 1 MB. With interrupts for each 4-byte word there would be 262,144 interrupts. With DMA there is one, at the end.

### Programmed I/O against DMA, worked

**Worked example.** Move 1000 bytes. Programmed I/O needs 8 CPU cycles a byte: **8000** cycles. DMA needs 150 cycles to set up, and then the controller moves the data itself: the CPU spends about **150**. At 2 GHz, 8000 cycles take 4 µs.

Read the question: "total DMA time" includes the transfer, while "CPU time used" is only the set-up and the final interrupt.

**Double buffered:** an **asynchronous serial interface** has two registers in each direction. One is being filled while the other is being read, so no character is lost.

**Which bus master next?** With 16 processors, parallel arbitration uses a 16-to-4 priority encoder and a 4-to-16 decoder.

### Priority interrupt

![Daisy chain: the acknowledge signal passes from device 1 to device 2 to device 3 until one keeps it](/assets/diagrams/daisy-chain.svg)

- **Software polling:** ask each device in order. Cheap but slow.
- **Daisy chain (serial):** the "OK" signal passes from device to device. The first one that called keeps it.
- **Parallel priority:** a register shows all calls together and a priority encoder picks the highest at once. A **mask register** can block chosen devices.

### Kinds of interrupts

```mermaid
flowchart LR
  R["Interrupts"] --> N0["External: a device or timer"]
  R --> N1["Internal: an error such as divide by zero"]
  R --> N2["Software: a system call"]
```

| Kind | Meaning |
|---|---|
| Maskable | Can be delayed or ignored |
| Non-maskable | Must be served, such as power failure |
| Vectored | Tells where its program is |
| Non-vectored | Always goes to a fixed place |
| Hardware | From a device |
| Software | From an instruction (used for system calls) |
| Internal (exception, trap) | Caused by the program: divide by zero, page fault |
| External | From outside the CPU |
| Synchronous | In step with the clock or the program |
| Asynchronous | At any time |

**Order in the 8085:** TRAP, RST 7.5, RST 6.5, RST 5.5, INTR. TRAP cannot be masked; INTR is not vectored.

### DMA in detail

The CPU gives the DMA controller four facts: the start address, the word count, read or write, and "go". The controller asks for the bus with **bus request**, and the CPU answers with **bus grant**.

![DMA: the CPU starts the controller, the controller takes the bus and moves data between the device and memory](/assets/diagrams/dma-transfer.svg)

*The data goes from the device to memory without passing through the CPU.*

**Worked example.** Cycle stealing: a device sends 1 byte every 10 µs and a memory cycle takes 1 µs. The CPU loses 1 cycle in 10, so it slows by 10%.

### Serial communication and the I/O processor

**Asynchronous serial:** the line rests at 1. A **start bit** (0) wakes the receiver; then come the data bits, perhaps a parity bit, and **stop bits** (1).

**Worked example.** 8 data bits, 1 start, 1 parity, 2 stop: 12 bits per character. At 2400 bps that is 200 characters per second. Efficiency 8/12 = 66.7%.

An **I/O processor (channel)** is a small CPU only for input and output. It runs its own channel program, so the main CPU only starts it and hears when it is done.

## Examples

### Serial lines, polling and DMA

Find how much time or how many bits one unit takes, then see how many fit in one second.

**1.** A device sends 16,000 KB (1 KB = 1000 bytes) in one second by DMA cycle stealing, 2 bytes at a time. One memory cycle takes 100 ns. What share of memory cycles does DMA take?

<details><summary>Show the working</summary>

- Transfers in one second = 16,000,000 ÷ 2 = 8,000,000
- Time used = 8,000,000 × 100 ns = 800 ms out of 1000 ms
- **80%**

</details>

**2.** A serial line runs at 300 bits per second. Each character has 1 start bit, 8 data bits, 1 parity bit and 2 stop bits. How many characters go in one second?

<details><summary>Show the working</summary>

- Bits for one character = 1 + 8 + 1 + 2 = 12
- 300 ÷ 12 = **25**

</details>

**3.** A serial line runs at 4800 bits per second. Each character has 1 start bit, 8 data bits, 1 parity bit and 2 stop bits. How many characters go in one second?

<details><summary>Show the working</summary>

- Bits for one character = 1 + 8 + 1 + 2 = 12
- 4800 ÷ 12 = **400**

</details>

**4.** A serial line runs at 9600 bits per second. Each character has 1 start bit, 8 data bits, 0 parity bits and 1 stop bit. How many characters go in one second?

<details><summary>Show the working</summary>

- Bits for one character = 1 + 8 + 0 + 1 = 10
- 9600 ÷ 10 = **960**

</details>

**5.** A 5 MHz processor polls a device 30 times a second. One poll takes 800 clocks. What share of processor time goes to polling?

<details><summary>Show the working</summary>

- Clocks used in one second = 30 × 800 = 24,000
- 24,000 ÷ 5,000,000 × 100
- **0.48%**

</details>

**6.** A 2 MHz processor polls a device 60 times a second. One poll takes 800 clocks. What share of processor time goes to polling?

<details><summary>Show the working</summary>

- Clocks used in one second = 60 × 800 = 48,000
- 48,000 ÷ 2,000,000 × 100
- **2.4%**

</details>

**7.** A 10 MHz processor polls a device 50 times a second. One poll takes 400 clocks. What share of processor time goes to polling?

<details><summary>Show the working</summary>

- Clocks used in one second = 50 × 400 = 20,000
- 20,000 ÷ 10,000,000 × 100
- **0.2%**

</details>

**8.** A serial line runs at 4800 bits per second. Each character has 1 start bit, 8 data bits, 0 parity bits and 1 stop bit. How many characters go in one second?

<details><summary>Show the working</summary>

- Bits for one character = 1 + 8 + 0 + 1 = 10
- 4800 ÷ 10 = **480**

</details>

**9.** A 2 MHz processor polls a device 30 times a second. One poll takes 200 clocks. What share of processor time goes to polling?

<details><summary>Show the working</summary>

- Clocks used in one second = 30 × 200 = 6,000
- 6,000 ÷ 2,000,000 × 100
- **0.3%**

</details>

**10.** A device sends 1,000 KB (1 KB = 1000 bytes) in one second by DMA cycle stealing, 4 bytes at a time. One memory cycle takes 200 ns. What share of memory cycles does DMA take?

<details><summary>Show the working</summary>

- Transfers in one second = 1,000,000 ÷ 4 = 250,000
- Time used = 250,000 × 200 ns = 50 ms out of 1000 ms
- **5%**

</details>

**11.** A 10 MHz processor polls a device 60 times a second. One poll takes 100 clocks. What share of processor time goes to polling?

<details><summary>Show the working</summary>

- Clocks used in one second = 60 × 100 = 6,000
- 6,000 ÷ 10,000,000 × 100
- **0.06%**

</details>

**12.** A serial line runs at 1200 bits per second. Each character has 1 start bit, 8 data bits, 1 parity bit and 2 stop bits. How many characters go in one second?

<details><summary>Show the working</summary>

- Bits for one character = 1 + 8 + 1 + 2 = 12
- 1200 ÷ 12 = **100**

</details>

**13.** A 1 MHz processor polls a device 100 times a second. One poll takes 800 clocks. What share of processor time goes to polling?

<details><summary>Show the working</summary>

- Clocks used in one second = 100 × 800 = 80,000
- 80,000 ÷ 1,000,000 × 100
- **8%**

</details>

**14.** A 5 MHz processor polls a device 50 times a second. One poll takes 200 clocks. What share of processor time goes to polling?

<details><summary>Show the working</summary>

- Clocks used in one second = 50 × 200 = 10,000
- 10,000 ÷ 5,000,000 × 100
- **0.2%**

</details>

**15.** A serial line runs at 2400 bits per second. Each character has 1 start bit, 8 data bits, 0 parity bits and 2 stop bits. How many characters go in one second?

<details><summary>Show the working</summary>

- Bits for one character = 1 + 8 + 0 + 2 = 11
- 2400 ÷ 11 = **218.18**

</details>

**16.** A 1 MHz processor polls a device 60 times a second. One poll takes 800 clocks. What share of processor time goes to polling?

<details><summary>Show the working</summary>

- Clocks used in one second = 60 × 800 = 48,000
- 48,000 ÷ 1,000,000 × 100
- **4.8%**

</details>

**17.** A 2 MHz processor polls a device 60 times a second. One poll takes 500 clocks. What share of processor time goes to polling?

<details><summary>Show the working</summary>

- Clocks used in one second = 60 × 500 = 30,000
- 30,000 ÷ 2,000,000 × 100
- **1.5%**

</details>

**18.** A device sends 4,000 KB (1 KB = 1000 bytes) in one second by DMA cycle stealing, 4 bytes at a time. One memory cycle takes 500 ns. What share of memory cycles does DMA take?

<details><summary>Show the working</summary>

- Transfers in one second = 4,000,000 ÷ 4 = 1,000,000
- Time used = 1,000,000 × 500 ns = 500 ms out of 1000 ms
- **50%**

</details>

**19.** A device sends 1,000 KB (1 KB = 1000 bytes) in one second by DMA cycle stealing, 2 bytes at a time. One memory cycle takes 100 ns. What share of memory cycles does DMA take?

<details><summary>Show the working</summary>

- Transfers in one second = 1,000,000 ÷ 2 = 500,000
- Time used = 500,000 × 100 ns = 50 ms out of 1000 ms
- **5%**

</details>

**20.** A device sends 4,000 KB (1 KB = 1000 bytes) in one second by DMA cycle stealing, 1 byte at a time. One memory cycle takes 200 ns. What share of memory cycles does DMA take?

<details><summary>Show the working</summary>

- Transfers in one second = 4,000,000 ÷ 1 = 4,000,000
- Time used = 4,000,000 × 200 ns = 800 ms out of 1000 ms
- **80%**

</details>

## Remember

### Why an I/O interface?

**Start here.** A keyboard sends a few characters a second. The CPU runs billions of steps. The interface sits between them: it buffers data, converts signals and reports status.

| | Memory-mapped I/O | Isolated I/O |
|---|---|---|
| Address space | Shared with memory | Separate |
| Instructions | Ordinary load and store | IN and OUT |
| Cost | Loses some memory addresses | Extra control lines |

### Asynchronous transfer

The two sides have no common clock.

- **Strobe:** one signal says "data is ready". The sender does not know if it was taken.
- **Handshaking:** two signals, so each side confirms.

```mermaid
sequenceDiagram
  participant S as Source
  participant D as Destination
  S->>D: Data valid
  D->>S: Data accepted
  S->>D: Data no longer valid
  D->>S: Ready for new data
```

**Serial frames.** Asynchronous: start bit, data, parity, stop. At 9,600 bits/s with 1 + 8 + 1 bits per character: **960 characters/s**. Synchronous transfer sends blocks on a common clock, with less overhead.

### Modes of transfer

| Mode | CPU's work | Daily life |
|---|---|---|
| Programmed I/O | Asks again and again | Standing at the door for a parcel |
| Interrupt | Moves data when told | The bell rings |
| **DMA** | Starts it, then is told at the end | A guard receives the whole load |

**DMA** needs the start address, word count and direction. It takes the bus by *bus request* and *bus grant*.

- **Burst:** keeps the bus for the whole block. **Cycle stealing:** takes one bus cycle at a time.
- DMA requests are served between *bus cycles*; interrupts between *instructions*.

**Worked example.** A device gives 1 MB/s in 4-byte words, so one word arrives every 4 µs. The bus cycle is 0.1 µs. Cycle stealing takes 0.1/4 = **2.5%** of the bus time.

### Priority interrupt

If two devices interrupt together, who is first?

- **Daisy chain:** the acknowledge signal passes from device to device. The nearest to the CPU wins.
- **Parallel priority:** a priority encoder and a mask register.
- **Vectored:** the device gives the address of its routine. **Non-vectored:** the routine is at a fixed place and must search.

## Recall

**Which transfer mode suits a fast disk?**

**DMA**.
