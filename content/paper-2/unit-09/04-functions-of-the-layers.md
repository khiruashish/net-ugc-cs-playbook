# Functions of the layers

Framing, error control, flow control, medium access, routing, congestion control

## Start

### The idea in one minute

In a meeting, people must not speak all at once, must speak at a pace others can follow, and must repeat what was not heard. The lower layers of a network keep these rules.

### Words you need first

| Word | Meaning |
|---|---|
| **Frame** | a packet of the data link layer |
| **ACK** | "received" |
| **Window** | how many may be on the way without ACK |
| **Collision** | two send together |
| **Token** | the right to speak |

### The whole picture

```mermaid
sequenceDiagram
participant S as Sender
participant R as Receiver
S->>R: Frame 1
R-->>S: ACK
S-xR: Frame 2 is lost
Note over S: Time is over
S->>R: Frame 2 again
R-->>S: ACK
```

### Framing: the basics

Mark where each packet begins and ends: by count, by special bytes, or by special bits.

**Example:** Bit stuffing: after five 1s insert a 0, so that data never looks like the flag 01111110.

**Where it is used**

- Without it a receiver sees only an endless row of bits

### Error detection and correction

Send extra bits. Parity: one bit. Checksum: a sum. CRC: remainder of a division. Hamming: can also repair one bit.

**Advantages**

- **CRC:** finds nearly all bursts, quick in hardware
- **Hamming:** no repeat needed

**Disadvantages and limits**

- **Parity:** misses an even number of errors
- **Hamming:** corrects only one bit

### Flow and error control: the basics

Flow: do not send faster than the other can take. Error: send again what was lost.

**Picture it:** Pouring water into a bottle with a narrow neck.

**Where it is used**

- Every link with a slow or distant receiver

### Sliding window protocols

Stop-and-wait: one at a time. Go-back-N: after an error, repeat everything from there. Selective repeat: repeat only the lost one.

**Advantages**

- **Stop-and-wait:** simple
- **Go-back-N:** simple receiver
- **Selective repeat:** little repetition

**Disadvantages and limits**

- **Stop-and-wait:** slow over long lines
- **Go-back-N:** wastes sending
- **Selective repeat:** needs memory at the receiver

### HDLC: the basics

A bit-oriented protocol with I-frames (data), S-frames (control) and U-frames (set-up).

**Advantages**

- Works with one line or many stations

**Disadvantages and limits**

- The original has no field that names the higher protocol; PPP adds one

### CSMA/CD

Listen before and while speaking; on a collision stop, wait a random time.

**Where it is used**

- Old shared Ethernet; not needed with switches

### CSMA/CA

Avoid collisions: listen, wait, ask permission (RTS/CTS), expect an ACK.

**Where it is used**

- Wi-Fi, where a sender cannot hear a collision

### Reservation, polling, token passing

Book a place, be asked one after another, or hold the token.

**Advantages**

- No collisions

**Disadvantages and limits**

- Waiting even if nobody else wants to send

### FDMA, TDMA, CDMA

Share by frequency, by time or by code.

**Picture it:** Different rooms, different turns, or different languages in one room.

**Advantages**

- **FDMA:** simple
- **TDMA:** flexible
- **CDMA:** many users, hard to listen in

**Disadvantages and limits**

- **FDMA:** guard bands
- **TDMA:** exact clock
- **CDMA:** complicated

### Network devices

Repeater and hub: copy the signal (layer 1). Bridge and switch: look at MAC (layer 2). Router: looks at IP (layer 3). Gateway: translates between systems.

**Where it is used**

- **Home:** router with built-in switch
- **Office:** many switches, one router

> **Common mistake:** A hub speaks to all, a switch only to the right one.

### Backbone networks

A strong central network joins the LANs of a campus.

**Advantages**

- Traffic inside one LAN does not disturb others

**Disadvantages and limits**

- If the backbone fails, the LANs are cut off from each other

### Virtual LANs

One switch is divided by software into several separate LANs.

**Advantages**

- Safety, less broadcast, no new cables

**Disadvantages and limits**

- Must be set up with care; a router is needed between them

## Lesson

### First walk-through

**Data link layer**

- **Framing:** marks where a message starts and ends. **Bit stuffing** adds a 0 after five 1s.
- **Error detection:** parity, **checksum**, **CRC** (divide and send the remainder). **Hamming code** can also correct one bit.

**Worked example.** CRC: data 1101, divisor 101. Add two 0s: 110100. Divide using XOR; the remainder is 10. Send 110110.

- **Flow control:** do not send faster than the receiver can read. **Stop-and-wait:** one at a time. **Go-back-N:** on an error, resend everything from there. **Selective repeat:** resend only the lost one.

**Worked example.** Stop-and-wait: sending takes 1 ms, travelling 4.5 ms each way. Efficiency = 1 / (1 + 9) = 10%.

**Window sizes** with n-bit numbers: Go-back-N sender 2ⁿ − 1, receiver 1. Selective repeat 2ⁿ⁻¹ each.

**Medium access:** who speaks on a shared line? **Pure ALOHA** (best 18.4%), **slotted ALOHA** (36.8%), **CSMA** (listen first), CSMA/CD, CSMA/CA, token passing.

**Network layer: routing** finds the way.

- **Distance vector (RIP):** share your table with neighbours. Can suffer **count to infinity**.
- **Link state (OSPF):** everyone learns the full map and runs Dijkstra.
- **Path vector (BGP):** between large networks.

**Transport layer: congestion control** slows down when the network is crowded. TCP uses **slow start** (double each round), then **congestion avoidance** (add 1 each round). **Leaky bucket** gives a steady flow; **token bucket** allows short bursts.

**Worked example.** Slow start from 1: windows 1, 2, 4, 8, … until the threshold.

**Exam tip.** Smallest Ethernet frame: 64 bytes, so that a clash is noticed while still sending.

**Quick check.** 3-bit sequence numbers. Largest Go-back-N window?

<details>
<summary>Show the answer</summary>

2³ − 1 = 7.

</details>

### Framing

**Character count:** the first number gives the length. One mistake spoils everything after it. **Flag bytes with byte stuffing:** add an escape before special bytes in the data. **Bit stuffing:** the flag is 01111110; after five 1s in the data add a 0.

**Worked example.** Data 0111111011111 becomes 011111**0**1011111**0**: an extra 0 after each run of five 1s.

### Error detection: parity, checksum and CRC

**Two-dimensional parity:** parity for each row and column. It finds and corrects any single error.

**Checksum (Internet):** add the 16-bit words, add the carry back, flip all the bits. The receiver adds everything and must get all 1s.

**Worked example.** With 4-bit words 0111, 1011: the sum is 1 0010; add the carry: 0011; flip: **1100**.

**CRC, worked:** data 1101, generator 1011 (x³ + x + 1). Add three 0s: 1101000. Divide with XOR. The remainder is **001**, so send 1101001.

CRC with a good generator of degree r finds all bursts of length up to r.

### What a CRC can catch

- **All single-bit errors**, if the generator has more than one term.
- **All odd numbers of errors**, if **(x + 1)** is a factor of the generator.
- **All double errors**, if the generator does not divide xᵏ + 1 for the lengths used.
- **All bursts** of length up to r (the degree).

**Worked example.** Window needed: 100-byte packets, 64 kbps, 100 ms round trip. Pipe = 64,000 × 0.1 = 6400 bits = 800 bytes = 8 packets. With the sending time of the packet itself, 9.

**Routing words:** **static (non-adaptive)** ignores present traffic; **adaptive** reacts. **Distance vector** tables are exchanged with neighbours; **link state** routers know the whole map and run Dijkstra.

### Choke packets, code distance and CRC facts

**Choke packet:** a crowded router sends a message **back to the source**: slow down. **Backpressure:** each router slows the one before it. **Explicit signal:** a bit set in ordinary packets.

**Distance:** to **detect** s errors you need distance s + 1; to **correct** t errors, 2t + 1.

**Worked example.** Allowed words 000000, 000111, 111000, 111111: distance 3. If 000110 arrives, the nearest is **000111**.

**CRC:** if x + 1 divides the generator, every odd number of wrong bits is found.

**Controlled access:** reservation, polling, token passing. **Channelisation:** FDMA, TDMA, CDMA. **Random:** ALOHA, CSMA.

CDMA uses **Walsh codes**.

**Bandwidth-delay product** = bits that fit in the pipe. Example: 2 Mbps × 20 ms = 40,000 bits.

### Flow and error control: three ARQ methods

| | Stop-and-wait | Go-back-N | Selective repeat |
|---|---|---|---|
| Sender window | 1 | N | N |
| Receiver window | 1 | 1 | N |
| On a loss | Resend it | Resend it and all after | Resend only it |
| Numbers needed | 2 | N + 1 | 2N |

Let a = propagation ÷ transmission. Efficiency = N/(1 + 2a), at most 1.

**Worked example.** a = 10, N = 7: 7/21 = 33%. To reach 100% you need N ≥ 21, so at least 5 bits for Go-back-N.

**Piggybacking:** put the acknowledgement inside data going the other way.

### Sliding window, with a picture

```mermaid
sequenceDiagram
  Sender->>Receiver: 0
  Sender->>Receiver: 1 (lost)
  Sender->>Receiver: 2
  Receiver->>Sender: ACK 1 (I still want 1)
  Note over Sender: Timer ends
  Sender->>Receiver: 1
  Sender->>Receiver: 2
```

This is Go-back-N: packet 2 is sent again too.

### HDLC

**High-level Data Link Control** is a bit-based protocol. The frame: flag, address, control, data, FCS (CRC), flag.

- **I-frames** carry data. **S-frames** control flow and errors: RR (ready), RNR (not ready), REJ (go back), SREJ (resend one). **U-frames** set up and close the link.

**Modes:** NRM (a main station asks others to speak) and ABM (two equal stations; the usual one). **PPP** is a related byte-based protocol, used by home internet lines.

### Random access: ALOHA and CSMA

```mermaid
flowchart TD
  A["Station has a frame"] --> B{"Is the line free?"}
  B -->|No| W["Wait"]
  W --> B
  B -->|Yes| S["Send and listen"]
  S --> C{"Collision?"}
  C -->|No| D["Done"]
  C -->|Yes| J["Jam, wait a random time"]
  J --> B
```

| Method | Rule | Best use |
|---|---|---|
| Pure ALOHA | Send at any time | 18.4% at G = 0.5 |
| Slotted ALOHA | Send only at the start of a slot | 36.8% at G = 1 |
| CSMA 1-persistent | Listen; send as soon as free | Better |
| CSMA non-persistent | If busy, wait a random time | |
| CSMA p-persistent | If free, send with chance p | |
| CSMA/CD | Also listen while sending; stop on a clash | Wired Ethernet |
| CSMA/CA | Avoid clashes with waits and RTS/CTS | Wi-Fi |

**CSMA/CD condition:** sending time ≥ 2 × propagation time.

**Worked example.** 1 km cable, 2 × 10⁸ m/s, 100 Mbps: round trip 10 µs, so the smallest frame is **1000 bits**.

**Binary exponential backoff:** after the n-th clash, wait a random 0 to 2ⁿ − 1 slots (n counted up to 10). After 3 clashes: 0 to 7.

### How many stations succeed? ALOHA, worked

If each of n stations sends with chance p in a slot, exactly **one** sends with chance **n p (1 − p)ⁿ⁻¹**. It is best when p = 1/n, and tends to 1/e ≈ 0.368 for many stations.

**Worked example.** n = 3, p = 1/3: 3 × 1/3 × (2/3)² = 4/9 ≈ 0.444.

**Throughput:** slotted S = G e^(−G), pure S = G e^(−2G), where G = average frames tried in one frame time.

**Worked example.** Slotted ALOHA, 100-bit frames, 100 kbps: a frame takes 1 ms. If all stations together make 500 frames a second, G = 0.5. S = 0.5 × e^(−0.5) = **0.303**, so about 152 frames a second succeed.

### Wi-Fi waiting times and hidden nodes

Wi-Fi gives priority by **how long you wait** after the channel is free. A shorter wait goes first.

| Gap | Length | Used for |
|---|---|---|
| **SIFS** | Shortest | ACK, CTS |
| **PIFS** | SIFS + 1 slot | The access point |
| **DIFS** | SIFS + 2 slots | Ordinary data |
| **EIFS** | Longest | After a damaged frame |

**1-persistent CSMA** sends at once when free: small delay under light load, many clashes under heavy load.

**Link state:** every router makes a packet about its own links, **floods** it, holds the same map and runs **Dijkstra**. Count to infinity is a problem of **distance vector**.

**Frame size from cable:** = 2 km, 2 × 10⁸ m/s, 10 Mbps: round trip 20 µs → 200 bits.

### Controlled access and channelisation

**Reservation:** book a slot first. **Polling:** a main station asks each in turn. **Token passing:** whoever holds the token may send. There are no clashes, but the token must not be lost.

**FDMA:** own frequency. **TDMA:** own time. **CDMA:** own code. Codes are **orthogonal**: multiply and add gives 0.

**Worked example.** Codes A = (+1, +1), B = (+1, −1). A sends +1 and B sends −1: line = (1 − 1, 1 + 1) = (0, 2). To hear A: (0 × 1 + 2 × 1)/2 = **+1**. To hear B: (0 − 2)/2 = **−1**. Both are read correctly.

### CDMA with Walsh codes

**Walsh codes** come from a small pattern repeated:

```text
W1 = [+1]
W2 = [+1 +1]        W4 = [+1 +1 +1 +1]
     [+1 -1]             [+1 -1 +1 -1]
                         [+1 +1 -1 -1]
                         [+1 -1 -1 +1]
```

Any two rows multiply and add up to 0: they are **orthogonal**. So 4 stations can talk together, each with one row. The size is always a power of 2.

**Worked example.** 13 stations need codes of length 16.

### Routing algorithms, worked

**Distance vector (Bellman-Ford):** my distance = cost to a neighbour + its distance; take the smallest.

```mermaid
flowchart LR
  R["Routing"] --> N0["Distance vector: tell neighbours all, RIP"]
  R --> N1["Link state: tell all about neighbours, OSPF"]
  R --> N2["Path vector: between networks, BGP"]
```

**Worked example.** A's neighbours: B at cost 2 and C at cost 5. B says D is 4 away; C says D is 1 away. Through B: 6. Through C: 6. A tie, so either.

**Count to infinity:** bad news travels slowly. Cures: **split horizon** (do not tell a neighbour what you learned from it), **poison reverse**, and a limit (16 means unreachable in RIP).

| | Distance vector | Link state |
|---|---|---|
| Tells | Neighbours | Everyone |
| Sends | Its whole table | State of its own links |
| Method | Bellman-Ford | Dijkstra |
| Example | RIP | OSPF |

**Others:** flooding, broadcast, multicast, hierarchical routing.

### Congestion control

**Open loop** prevents it; **closed loop** reacts. **Leaky bucket:** water drips out at a steady rate whatever comes in. **Token bucket:** saved tokens allow a burst.

```mermaid
flowchart LR
  R["Congestion control"] --> N0["Before: open loop, good rules"]
  R --> N1["After: closed loop, choke packets"]
  R --> N2["Leaky bucket: steady output"]
  R --> N3["Token bucket: allows short bursts"]
```

**Worked example.** Token bucket: capacity C = 1 Mb, token rate r = 2 Mbps, output M = 10 Mbps. Longest burst = C/(M − r) = 1/8 = **0.125 s**.

## Examples

### CRC by division

Divide with XOR in place of subtraction. Begin each step at the next 1.

**1.** Data is 11010 and the generator is 111. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 2 zeros: 1101000
- 110 ⊕ 111 = 001
- 110 ⊕ 111 = 001
- 100 ⊕ 111 = 011
- **CRC = 11**
- **Send 1101011**

</details>

**2.** Data is 1001101 and the generator is 1001. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 3 zeros: 1001101000
- 1001 ⊕ 1001 = 0000
- 1010 ⊕ 1001 = 0011
- 1100 ⊕ 1001 = 0101
- **CRC = 101**
- **Send 1001101101**

</details>

**3.** Data is 11110 and the generator is 1001. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 3 zeros: 11110000
- 1111 ⊕ 1001 = 0110
- 1100 ⊕ 1001 = 0101
- 1010 ⊕ 1001 = 0011
- 1100 ⊕ 1001 = 0101
- **CRC = 101**
- **Send 11110101**

</details>

**4.** Data is 1101110 and the generator is 1011. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 3 zeros: 1101110000
- 1101 ⊕ 1011 = 0110
- 1101 ⊕ 1011 = 0110
- 1101 ⊕ 1011 = 0110
- 1100 ⊕ 1011 = 0111
- 1110 ⊕ 1011 = 0101
- 1010 ⊕ 1011 = 0001
- **CRC = 010**
- **Send 1101110010**

</details>

**5.** Data is 110110 and the generator is 10011. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 4 zeros: 1101100000
- 11011 ⊕ 10011 = 01000
- 10000 ⊕ 10011 = 00011
- 11000 ⊕ 10011 = 01011
- 10110 ⊕ 10011 = 00101
- **CRC = 0101**
- **Send 1101100101**

</details>

**6.** The frame 1001011 arrives. The generator is 111. Is there an error?

<details><summary>Show the working</summary>

- 100 ⊕ 111 = 011
- 111 ⊕ 111 = 000
- Remainder = 11
- **Yes, there is an error**, because the remainder is not zero

</details>

**7.** Data is 10110 and the generator is 1101. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 3 zeros: 10110000
- 1011 ⊕ 1101 = 0110
- 1100 ⊕ 1101 = 0001
- 1000 ⊕ 1101 = 0101
- **CRC = 101**
- **Send 10110101**

</details>

**8.** The frame 10001011000 arrives. The generator is 10011. Is there an error?

<details><summary>Show the working</summary>

- 10001 ⊕ 10011 = 00010
- 10011 ⊕ 10011 = 00000
- Remainder = 0000
- **No error is found**, because the remainder is zero

</details>

**9.** Data is 1110100 and the generator is 1011. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 3 zeros: 1110100000
- 1110 ⊕ 1011 = 0101
- 1011 ⊕ 1011 = 0000
- **CRC = 000**
- **Send 1110100000**

</details>

**10.** The frame 1111100111 arrives. The generator is 1101. Is there an error?

<details><summary>Show the working</summary>

- 1111 ⊕ 1101 = 0010
- 1010 ⊕ 1101 = 0111
- 1110 ⊕ 1101 = 0011
- 1111 ⊕ 1101 = 0010
- Remainder = 101
- **Yes, there is an error**, because the remainder is not zero

</details>

**11.** Data is 1100101 and the generator is 1011. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 3 zeros: 1100101000
- 1100 ⊕ 1011 = 0111
- 1111 ⊕ 1011 = 0100
- 1000 ⊕ 1011 = 0011
- 1110 ⊕ 1011 = 0101
- 1010 ⊕ 1011 = 0001
- **CRC = 010**
- **Send 1100101010**

</details>

**12.** Data is 10100 and the generator is 1101. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 3 zeros: 10100000
- 1010 ⊕ 1101 = 0111
- 1110 ⊕ 1101 = 0011
- 1100 ⊕ 1101 = 0001
- **CRC = 010**
- **Send 10100010**

</details>

**13.** Data is 1110100 and the generator is 101. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 2 zeros: 111010000
- 111 ⊕ 101 = 010
- 100 ⊕ 101 = 001
- 110 ⊕ 101 = 011
- 110 ⊕ 101 = 011
- 110 ⊕ 101 = 011
- 110 ⊕ 101 = 011
- **CRC = 11**
- **Send 111010011**

</details>

**14.** Data is 10001 and the generator is 10011. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 4 zeros: 100010000
- 10001 ⊕ 10011 = 00010
- 10000 ⊕ 10011 = 00011
- **CRC = 0110**
- **Send 100010110**

</details>

**15.** Data is 1110111 and the generator is 1101. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 3 zeros: 1110111000
- 1110 ⊕ 1101 = 0011
- 1111 ⊕ 1101 = 0010
- 1010 ⊕ 1101 = 0111
- 1110 ⊕ 1101 = 0011
- **CRC = 110**
- **Send 1110111110**

</details>

**16.** Data is 11000 and the generator is 10011. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 4 zeros: 110000000
- 11000 ⊕ 10011 = 01011
- 10110 ⊕ 10011 = 00101
- 10100 ⊕ 10011 = 00111
- **CRC = 1110**
- **Send 110001110**

</details>

**17.** Data is 100010 and the generator is 1011. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 3 zeros: 100010000
- 1000 ⊕ 1011 = 0011
- 1110 ⊕ 1011 = 0101
- 1010 ⊕ 1011 = 0001
- **CRC = 100**
- **Send 100010100**

</details>

**18.** Data is 110101 and the generator is 10011. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 4 zeros: 1101010000
- 11010 ⊕ 10011 = 01001
- 10011 ⊕ 10011 = 00000
- **CRC = 0000**
- **Send 1101010000**

</details>

**19.** Data is 1101101 and the generator is 10011. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 4 zeros: 11011010000
- 11011 ⊕ 10011 = 01000
- 10000 ⊕ 10011 = 00011
- 11100 ⊕ 10011 = 01111
- 11110 ⊕ 10011 = 01101
- 11010 ⊕ 10011 = 01001
- **CRC = 1001**
- **Send 11011011001**

</details>

**20.** Data is 100101 and the generator is 10011. Find the CRC and the frame that is sent.

<details><summary>Show the working</summary>

- Add 4 zeros: 1001010000
- 10010 ⊕ 10011 = 00001
- 11000 ⊕ 10011 = 01011
- 10110 ⊕ 10011 = 00101
- **CRC = 0101**
- **Send 1001010101**

</details>

### Hamming code

The sum of the failing check numbers is the place of the wrong bit.

**1.** Make the 7-bit Hamming code (even parity) for data 0101. Places 1, 2 and 4 hold the parity bits.

<details><summary>Show the working</summary>

- Data goes in places 3, 5, 6, 7: 0, 1, 0, 1
- P1 checks 1, 3, 5, 7: P1 = 0
- P2 checks 2, 3, 6, 7: P2 = 1
- P4 checks 4, 5, 6, 7: P4 = 0
- **0100101** (place 1 is written first)

</details>

**2.** The 7-bit Hamming code 0101111 arrives (even parity, place 1 written first). One bit may be wrong. Find it.

<details><summary>Show the working</summary>

- Places 1, 3, 5, 7: even, fine
- Places 2, 3, 6, 7: odd, fails
- Places 4, 5, 6, 7: even, fine
- Add the failing ones: 2 = 2
- **Bit 2 is wrong.** Correct code: 0001111

</details>

**3.** Make the 7-bit Hamming code (even parity) for data 0110. Places 1, 2 and 4 hold the parity bits.

<details><summary>Show the working</summary>

- Data goes in places 3, 5, 6, 7: 0, 1, 1, 0
- P1 checks 1, 3, 5, 7: P1 = 1
- P2 checks 2, 3, 6, 7: P2 = 1
- P4 checks 4, 5, 6, 7: P4 = 0
- **1100110** (place 1 is written first)

</details>

**4.** Make the 7-bit Hamming code (even parity) for data 1010. Places 1, 2 and 4 hold the parity bits.

<details><summary>Show the working</summary>

- Data goes in places 3, 5, 6, 7: 1, 0, 1, 0
- P1 checks 1, 3, 5, 7: P1 = 1
- P2 checks 2, 3, 6, 7: P2 = 0
- P4 checks 4, 5, 6, 7: P4 = 1
- **1011010** (place 1 is written first)

</details>

**5.** The 7-bit Hamming code 1010000 arrives (even parity, place 1 written first). One bit may be wrong. Find it.

<details><summary>Show the working</summary>

- Places 1, 3, 5, 7: even, fine
- Places 2, 3, 6, 7: odd, fails
- Places 4, 5, 6, 7: even, fine
- Add the failing ones: 2 = 2
- **Bit 2 is wrong.** Correct code: 1110000

</details>

**6.** Make the 7-bit Hamming code (even parity) for data 0111. Places 1, 2 and 4 hold the parity bits.

<details><summary>Show the working</summary>

- Data goes in places 3, 5, 6, 7: 0, 1, 1, 1
- P1 checks 1, 3, 5, 7: P1 = 0
- P2 checks 2, 3, 6, 7: P2 = 0
- P4 checks 4, 5, 6, 7: P4 = 1
- **0001111** (place 1 is written first)

</details>

**7.** The 7-bit Hamming code 0110001 arrives (even parity, place 1 written first). One bit may be wrong. Find it.

<details><summary>Show the working</summary>

- Places 1, 3, 5, 7: even, fine
- Places 2, 3, 6, 7: odd, fails
- Places 4, 5, 6, 7: odd, fails
- Add the failing ones: 2 + 4 = 6
- **Bit 6 is wrong.** Correct code: 0110011

</details>

**8.** The 7-bit Hamming code 0010100 arrives (even parity, place 1 written first). One bit may be wrong. Find it.

<details><summary>Show the working</summary>

- Places 1, 3, 5, 7: even, fine
- Places 2, 3, 6, 7: odd, fails
- Places 4, 5, 6, 7: odd, fails
- Add the failing ones: 2 + 4 = 6
- **Bit 6 is wrong.** Correct code: 0010110

</details>

**9.** Make the 7-bit Hamming code (even parity) for data 0011. Places 1, 2 and 4 hold the parity bits.

<details><summary>Show the working</summary>

- Data goes in places 3, 5, 6, 7: 0, 0, 1, 1
- P1 checks 1, 3, 5, 7: P1 = 1
- P2 checks 2, 3, 6, 7: P2 = 0
- P4 checks 4, 5, 6, 7: P4 = 0
- **1000011** (place 1 is written first)

</details>

**10.** Make the 7-bit Hamming code (even parity) for data 1101. Places 1, 2 and 4 hold the parity bits.

<details><summary>Show the working</summary>

- Data goes in places 3, 5, 6, 7: 1, 1, 0, 1
- P1 checks 1, 3, 5, 7: P1 = 1
- P2 checks 2, 3, 6, 7: P2 = 0
- P4 checks 4, 5, 6, 7: P4 = 0
- **1010101** (place 1 is written first)

</details>

**11.** The 7-bit Hamming code 1100000 arrives (even parity, place 1 written first). One bit may be wrong. Find it.

<details><summary>Show the working</summary>

- Places 1, 3, 5, 7: odd, fails
- Places 2, 3, 6, 7: odd, fails
- Places 4, 5, 6, 7: even, fine
- Add the failing ones: 1 + 2 = 3
- **Bit 3 is wrong.** Correct code: 1110000

</details>

**12.** The 7-bit Hamming code 0100111 arrives (even parity, place 1 written first). One bit may be wrong. Find it.

<details><summary>Show the working</summary>

- Places 1, 3, 5, 7: even, fine
- Places 2, 3, 6, 7: odd, fails
- Places 4, 5, 6, 7: odd, fails
- Add the failing ones: 2 + 4 = 6
- **Bit 6 is wrong.** Correct code: 0100101

</details>

**13.** The 7-bit Hamming code 1000110 arrives (even parity, place 1 written first). One bit may be wrong. Find it.

<details><summary>Show the working</summary>

- Places 1, 3, 5, 7: even, fine
- Places 2, 3, 6, 7: odd, fails
- Places 4, 5, 6, 7: even, fine
- Add the failing ones: 2 = 2
- **Bit 2 is wrong.** Correct code: 1100110

</details>

**14.** Make the 7-bit Hamming code (even parity) for data 0100. Places 1, 2 and 4 hold the parity bits.

<details><summary>Show the working</summary>

- Data goes in places 3, 5, 6, 7: 0, 1, 0, 0
- P1 checks 1, 3, 5, 7: P1 = 1
- P2 checks 2, 3, 6, 7: P2 = 0
- P4 checks 4, 5, 6, 7: P4 = 1
- **1001100** (place 1 is written first)

</details>

**15.** Make the 7-bit Hamming code (even parity) for data 1111. Places 1, 2 and 4 hold the parity bits.

<details><summary>Show the working</summary>

- Data goes in places 3, 5, 6, 7: 1, 1, 1, 1
- P1 checks 1, 3, 5, 7: P1 = 1
- P2 checks 2, 3, 6, 7: P2 = 1
- P4 checks 4, 5, 6, 7: P4 = 1
- **1111111** (place 1 is written first)

</details>

**16.** The 7-bit Hamming code 0000110 arrives (even parity, place 1 written first). One bit may be wrong. Find it.

<details><summary>Show the working</summary>

- Places 1, 3, 5, 7: odd, fails
- Places 2, 3, 6, 7: odd, fails
- Places 4, 5, 6, 7: even, fine
- Add the failing ones: 1 + 2 = 3
- **Bit 3 is wrong.** Correct code: 0010110

</details>

**17.** The 7-bit Hamming code 0110100 arrives (even parity, place 1 written first). One bit may be wrong. Find it.

<details><summary>Show the working</summary>

- Places 1, 3, 5, 7: even, fine
- Places 2, 3, 6, 7: even, fine
- Places 4, 5, 6, 7: odd, fails
- Add the failing ones: 4 = 4
- **Bit 4 is wrong.** Correct code: 0111100

</details>

**18.** The 7-bit Hamming code 0101011 arrives (even parity, place 1 written first). One bit may be wrong. Find it.

<details><summary>Show the working</summary>

- Places 1, 3, 5, 7: odd, fails
- Places 2, 3, 6, 7: odd, fails
- Places 4, 5, 6, 7: odd, fails
- Add the failing ones: 1 + 2 + 4 = 7
- **Bit 7 is wrong.** Correct code: 0101010

</details>

**19.** The 7-bit Hamming code 1100111 arrives (even parity, place 1 written first). One bit may be wrong. Find it.

<details><summary>Show the working</summary>

- Places 1, 3, 5, 7: odd, fails
- Places 2, 3, 6, 7: odd, fails
- Places 4, 5, 6, 7: odd, fails
- Add the failing ones: 1 + 2 + 4 = 7
- **Bit 7 is wrong.** Correct code: 1100110

</details>

**20.** Make the 7-bit Hamming code (even parity) for data 1110. Places 1, 2 and 4 hold the parity bits.

<details><summary>Show the working</summary>

- Data goes in places 3, 5, 6, 7: 1, 1, 1, 0
- P1 checks 1, 3, 5, 7: P1 = 0
- P2 checks 2, 3, 6, 7: P2 = 0
- P4 checks 4, 5, 6, 7: P4 = 0
- **0010110** (place 1 is written first)

</details>

### Sliding window efficiency

a = travel time ÷ sending time. A cycle lasts 1 + 2a.

**1.** Sending a frame takes 1 ms and one-way travel takes 5 ms. Find the efficiency of stop-and-wait. Ignore the time of the acknowledgement.

<details><summary>Show the working</summary>

- Cycle = 1 + 2 × 5 = 11 ms
- 1 ÷ 11 = **9.09%**

</details>

**2.** Go-back-n has a window of 7. Sending a frame takes 1 ms and one-way travel takes 9 ms. Find the efficiency when nothing is lost.

<details><summary>Show the working</summary>

- Window ÷ (1 + 2a) = 7 ÷ 19 = 0.37
- The sender has to wait for part of the time.
- **36.84%**

</details>

**3.** Sequence numbers have 3 bits. What is the largest sender window in go-back-N?

<details><summary>Show the working</summary>

- There are 2³ = 8 numbers.
- Go-back-N: 2³ − 1
- **7**

</details>

**4.** Sending a frame takes 1 ms and one-way travel takes 1 ms. Find the efficiency of stop-and-wait. Ignore the time of the acknowledgement.

<details><summary>Show the working</summary>

- Cycle = 1 + 2 × 1 = 3 ms
- 1 ÷ 3 = **33.33%**

</details>

**5.** Sequence numbers have 4 bits. What is the largest sender window in selective repeat?

<details><summary>Show the working</summary>

- There are 2⁴ = 16 numbers.
- Selective repeat: half of them, 2³
- **8**

</details>

**6.** Go-back-n has a window of 1. Sending a frame takes 1 ms and one-way travel takes 10 ms. Find the efficiency when nothing is lost.

<details><summary>Show the working</summary>

- Window ÷ (1 + 2a) = 1 ÷ 21 = 0.05
- The sender has to wait for part of the time.
- **4.76%**

</details>

**7.** Selective repeat has a window of 7. Sending a frame takes 1 ms and one-way travel takes 20 ms. Find the efficiency when nothing is lost.

<details><summary>Show the working</summary>

- Window ÷ (1 + 2a) = 7 ÷ 41 = 0.17
- The sender has to wait for part of the time.
- **17.07%**

</details>

**8.** Sending a frame takes 1 ms and one-way travel takes 10 ms. Find the efficiency of stop-and-wait. Ignore the time of the acknowledgement.

<details><summary>Show the working</summary>

- Cycle = 1 + 2 × 10 = 21 ms
- 1 ÷ 21 = **4.76%**

</details>

**9.** Go-back-n has a window of 15. Sending a frame takes 1 ms and one-way travel takes 12 ms. Find the efficiency when nothing is lost.

<details><summary>Show the working</summary>

- Window ÷ (1 + 2a) = 15 ÷ 25 = 0.6
- The sender has to wait for part of the time.
- **60%**

</details>

**10.** Go-back-n has a window of 8. Sending a frame takes 1 ms and one-way travel takes 24.5 ms. Find the efficiency when nothing is lost.

<details><summary>Show the working</summary>

- Window ÷ (1 + 2a) = 8 ÷ 50 = 0.16
- The sender has to wait for part of the time.
- **16%**

</details>

**11.** Sending a frame takes 1 ms and one-way travel takes 3 ms. Find the efficiency of stop-and-wait. Ignore the time of the acknowledgement.

<details><summary>Show the working</summary>

- Cycle = 1 + 2 × 3 = 7 ms
- 1 ÷ 7 = **14.29%**

</details>

**12.** Sequence numbers have 6 bits. What is the largest sender window in selective repeat?

<details><summary>Show the working</summary>

- There are 2⁶ = 64 numbers.
- Selective repeat: half of them, 2⁵
- **32**

</details>

**13.** Sequence numbers have 5 bits. What is the largest sender window in go-back-N?

<details><summary>Show the working</summary>

- There are 2⁵ = 32 numbers.
- Go-back-N: 2⁵ − 1
- **31**

</details>

**14.** Sending a frame takes 1 ms and one-way travel takes 49 ms. Find the efficiency of stop-and-wait. Ignore the time of the acknowledgement.

<details><summary>Show the working</summary>

- Cycle = 1 + 2 × 49 = 99 ms
- 1 ÷ 99 = **1.01%**

</details>

**15.** Sequence numbers have 2 bits. What is the largest sender window in selective repeat?

<details><summary>Show the working</summary>

- There are 2² = 4 numbers.
- Selective repeat: half of them, 2¹
- **2**

</details>

**16.** Sending a frame takes 1 ms and one-way travel takes 2 ms. Find the efficiency of stop-and-wait. Ignore the time of the acknowledgement.

<details><summary>Show the working</summary>

- Cycle = 1 + 2 × 2 = 5 ms
- 1 ÷ 5 = **20%**

</details>

**17.** Sequence numbers have 2 bits. What is the largest sender window in go-back-N?

<details><summary>Show the working</summary>

- There are 2² = 4 numbers.
- Go-back-N: 2² − 1
- **3**

</details>

**18.** Sequence numbers have 3 bits. What is the largest sender window in selective repeat?

<details><summary>Show the working</summary>

- There are 2³ = 8 numbers.
- Selective repeat: half of them, 2²
- **4**

</details>

**19.** Selective repeat has a window of 7. Sending a frame takes 1 ms and one-way travel takes 12 ms. Find the efficiency when nothing is lost.

<details><summary>Show the working</summary>

- Window ÷ (1 + 2a) = 7 ÷ 25 = 0.28
- The sender has to wait for part of the time.
- **28%**

</details>

**20.** Sequence numbers have 5 bits. What is the largest sender window in selective repeat?

<details><summary>Show the working</summary>

- There are 2⁵ = 32 numbers.
- Selective repeat: half of them, 2⁴
- **16**

</details>

## Remember

### Framing

**Start here.** Bits arrive as one long stream. Where does a message begin and end?

| Method | How | If the mark appears in the data |
|---|---|---|
| Character count | Length first | One wrong count ruins the rest |
| Byte stuffing | FLAG byte | Put ESC before it |
| **Bit stuffing** | 01111110 | After **five 1s**, insert a 0 |

*Example.* 0111111101 is sent as 01111101101. The sender adds the 0 after five 1s, and the receiver removes it.

### Flow and error control

*Flow control* keeps a fast sender from flooding a slow receiver. *Error control* repeats lost frames.

Let a = propagation time ÷ transmission time.

#### Stop and wait

Send one frame; wait for its acknowledgement.

> Efficiency = 1/(1 + 2a)

**Worked example.** 1 Mbps, 1,000-bit frame, 10 ms one way. Transmission 1 ms, so a = 10 and efficiency = 1/21 = **4.8%**. A long pipe stays nearly empty.

#### Sliding window

**Start here.** Send several frames without waiting, as a kitchen sends several plates while the first is still on the way.

> Efficiency = N/(1 + 2a), at most 1, where N is the sender's window

```mermaid
sequenceDiagram
  participant S as Sender
  participant R as Receiver
  S->>R: 0
  S->>R: 1 (lost)
  S->>R: 2
  R->>S: ACK 1 (send 1 next)
  Note over R: Go-back-N drops 2. Selective repeat keeps it
  S->>R: 1 again
  Note over S: Go-back-N also sends 2 again
```

| | Stop and wait | Go-back-N | Selective repeat |
|---|---|---|---|
| Sender window | 1 | 2ᵐ − 1 | 2ᵐ⁻¹ |
| Receiver window | 1 | 1 | 2ᵐ⁻¹ |
| After a loss | Repeat one | Repeat it **and all after** | Repeat only it |
| Out-of-order frames | – | Dropped | Kept |

m = bits of the sequence number. **Rule:** sender window + receiver window ≤ 2ᵐ.

**Worked example.** a = 10 and full use wanted: N ≥ 21. Go-back-N needs 2ᵐ − 1 ≥ 21, so **5 bits**. Selective repeat needs 2ᵐ⁻¹ ≥ 21, so **6 bits**.

**Piggybacking:** the acknowledgement rides on a data frame going back.

### HDLC and PPP

| HDLC frame | Use |
|---|---|
| I (information) | Data |
| S (supervisory) | RR, RNR, REJ, SREJ |
| U (unnumbered) | Set-up and control |

Frame: flag, address, control, data, FCS, flag. HDLC is bit-oriented; PPP is byte-oriented and has LCP, NCP and authentication by PAP or CHAP.

### Sharing one medium

```mermaid
flowchart TD
  M[Multiple access] --> R[Random]
  M --> C[Controlled]
  M --> H[Channelisation]
  R --> R1["ALOHA, CSMA, CSMA/CD, CSMA/CA"]
  C --> C1["Reservation, polling, token passing"]
  H --> H1["FDMA, TDMA, CDMA"]
```

#### Random access

| Protocol | Rule | Best throughput |
|---|---|---|
| Pure ALOHA | Send at any time | S = Ge^(−2G): **18.4%** at G = ½ |
| Slotted ALOHA | Send only at a slot start | S = Ge^(−G): **36.8%** at G = 1 |
| CSMA | Listen first | Better |
| CSMA/CD | Also listen *while* sending; stop at a collision | Classic Ethernet |
| CSMA/CA | *Avoid* collisions | Wi-Fi |

**CSMA kinds:** 1-persistent (sends as soon as free), non-persistent (waits a random time), p-persistent (sends with probability p).

**Smallest frame in CSMA/CD.** The sender must still be sending when news of a collision returns:

> Transmission time ≥ 2 × propagation time

*Example.* 10 Mbps and a 51.2 µs round trip: 512 bits = **64 bytes**.

**Binary exponential backoff:** after collision n, wait K × 51.2 µs with K random from 0 to 2^min(n, 10) − 1. Give up after 16 tries. After the first collision, two stations collide again with probability **1/2**.

**CSMA/CD efficiency** ≈ 1/(1 + 6.44a).

**Why does Wi-Fi not detect collisions?** Its own signal drowns the others, and there is the **hidden station**: A and C both reach B but do not hear each other. CSMA/CA uses gaps (IFS), a random window, acknowledgements, and optional **RTS/CTS**.

#### Controlled access

| Method | Rule |
|---|---|
| Reservation | A slot in a first frame for each station |
| Polling | A primary asks each one: *poll* and *select* |
| Token passing | Only the holder of the token may send |

#### Channelisation

FDMA gives each a frequency band, TDMA a time slot, **CDMA** a code: all talk at once, as in a party where each pair speaks another language.

*CDMA example.* Codes A = (+1, +1), B = (+1, −1). A sends 1 (+1), B sends 0 (−1). On the air: (+1, +1) + (−1, +1) = (0, +2). To read B: (0 × 1 + 2 × −1)/2 = **−1**, which is 0. It works because the codes are *orthogonal* (Walsh codes).

### Ethernet and Wi-Fi

**Ethernet frame:** preamble 7, SFD 1, destination 6, source 6, type/length 2, data 46 to 1,500, FCS 4. Size without the preamble: **64 to 1,518** bytes. Switched full-duplex Ethernet has **no collisions**, so CSMA/CD is not used.

| Wi-Fi | Band | Name |
|---|---|---|
| 802.11b, g | 2.4 GHz | – |
| 802.11a, ac | 5 GHz | ac: Wi-Fi 5 |
| 802.11n | Both | Wi-Fi 4 |
| 802.11ax | Both, and 6 GHz | Wi-Fi 6, 6E |

Other numbers: 802.3 Ethernet, 802.5 token ring, 802.15.1 Bluetooth, 802.15.4 (Zigbee), 802.16 WiMAX.

**BSS:** one access point and its stations. **ESS:** several, joined by a distribution system. **Ad hoc:** no access point.

### Routing

| | Distance vector | Link state |
|---|---|---|
| Tells | Its **neighbours** its whole table | **Everyone** about its own links |
| Algorithm | Bellman-Ford | Dijkstra |
| Problem | **Count to infinity**, slow | More memory and work |
| Protocol | RIP (hops, 15 at most; 16 = infinity) | OSPF |

**Distance vector step.** X's neighbours: B at cost 2 and C at cost 5. To D, B says 6 and C says 2. X chooses min(2 + 6, 5 + 2) = **7 through C**.

**Cures for count to infinity:** split horizon, poison reverse, triggered updates, hold-down.

**Path vector:** BGP between *autonomous systems*; it carries the list of systems, so loops are seen. Inside a system: RIP, OSPF.

## Recall

**Bit-stuff 11111111.**

**111110111**.

---

**Transmission 2 ms, propagation 4 ms. Find the stop-and-wait efficiency.**

**20%**. a = 2.

---

**With 4-bit sequence numbers, what are the largest sender windows of go-back-N and selective repeat?**

**15 and 8**.

---

**Slotted ALOHA with G = 1. What part of the slots is empty?**

**36.8%**. e⁻¹.
