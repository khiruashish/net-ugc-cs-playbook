# Mobile technology

GSM, CDMA, handoff, mobile IP, SMS, wireless ad hoc networks

## Start

### The idea in one minute

You walk through a town while calling. Your call is passed from tower to tower without a break. Mobile technology is mostly about this moving.

### Words you need first

| Word | Meaning |
|---|---|
| **Cell** | the area of one tower |
| **Handoff** | passing the call to the next tower |
| **Roaming** | using another operator's network |
| **Frequency reuse** | the same channels again in far cells |

### The whole picture

```mermaid
flowchart LR
N0["Phone"]
N1["Tower BTS"]
N2["Controller BSC"]
N3["Switching centre MSC"]
N4["Other networks"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### GSM and CDMA

GSM: users share by time slots on frequencies, and the user is on a SIM card. CDMA: all use the same frequency with different codes.

**Advantages**

- **GSM:** worldwide, change the phone easily
- **CDMA:** soft handoff, good use of frequencies

**Disadvantages and limits**

- **GSM:** fixed number of slots
- **CDMA:** needs exact power control

### Services and architecture of GSM

Services: calls, SMS, data, extras such as call forwarding. Parts: mobile station, base station subsystem, network subsystem with HLR (home data) and VLR (visitors).

**Advantages**

- One standard for many countries

**Disadvantages and limits**

- Its old encryption is weak

### Mobile computing: the basics

Using data while moving: device, wireless link, software.

**Advantages**

- Work anywhere

**Disadvantages and limits**

- Battery, weak signal, theft

### Middleware and gateway

Middleware hides differences of devices and networks. A gateway translates between two networks.

**Picture it:** An interpreter between two speakers.

**Advantages**

- Programs need not know each network

**Disadvantages and limits**

- One more part that can fail

### Mobile IP: the basics

You keep your home address while travelling. A home agent sends the packets on to your present (care-of) address.

**Picture it:** The post office sends your letters to your holiday address.

```mermaid
flowchart LR
S[Sender] --> H[Home agent]
H -->|tunnel| F[Foreign network]
F --> M[Your phone]
M --> S
```

**Disadvantages and limits**

- Longer way (triangle routing)

### Mobile communication protocols

WAP was made for small, slow phones. TCP needs changes, because on radio a loss is often not congestion.

**Where it is used**

- Browsing on early phones; steady downloads while moving

### Communication satellites: the basics

GEO: about 36,000 km, stands still in the sky. MEO: medium, GPS. LEO: near, many needed.

**Advantages**

- Reach sea and mountains

**Disadvantages and limits**

- **GEO:** long delay
- Rain weakens the signal
- Costly

### Wireless networks and topologies

With an access point (infrastructure), without (ad hoc), or as a mesh.

**Advantages**

- **Access point:** easy to manage
- **Mesh:** covers large areas

**Disadvantages and limits**

- **Access point:** single weak point
- **Mesh:** speed falls with each hop

### Cellular topology

A country is divided into cells. Neighbours use different channels and far cells use the same again.

**Advantages**

- Many users with few frequencies

**Disadvantages and limits**

- Many towers and handoffs

### Mobile ad hoc networks

Phones or cars pass data for each other without towers.

**Advantages**

- Quick to set up

**Disadvantages and limits**

- Routes change all the time, battery, security

**Where it is used**

- Disasters, army, vehicles

### Wireless LAN

Wi-Fi (IEEE 802.11) in homes and offices.

**Advantages**

- No cables

**Disadvantages and limits**

- Shared speed
- Hidden stations may collide

### Wireless geolocation

Finding a place by satellites (GPS), towers or Wi-Fi.

**Disadvantages and limits**

- GPS is weak indoors

**Where it is used**

- Maps, taxis, emergency calls

### GPRS and SMS: the basics

SMS: short texts up to 160 characters, stored and passed on. GPRS: packets over GSM; you pay for data and not for time.

**Advantages**

- **SMS:** works on every phone
- **GPRS:** always connected

**Disadvantages and limits**

- **SMS:** short, no guarantee of time
- **GPRS:** slow by today's standards

**Where it is used**

- One-time passwords, alerts, card machines

### Wireless transmission

Data travels as electromagnetic waves. Low frequencies go far and through walls; high ones carry more but go in straight lines. Waves are reflected, bent and weakened, and arrive by several ways (multipath).

**Advantages**

- No cable; reaches moving users

**Disadvantages and limits**

- Noise, weak signal, open to listeners

**Where it is used**

- Radio, Wi-Fi, microwave links, infrared remote controls

## Lesson

### First walk-through

Mobile networks divide an area into **cells**, each with a tower. Far cells can use the same frequencies again. This is **frequency reuse**.

**Handoff** passes your call from one tower to the next as you travel. **Hard:** leave, then join. **Soft:** join the new one before leaving the old (CDMA).

**Worked example.** Cluster size N = i² + ij + j². For i = 2, j = 1: 4 + 2 + 1 = 7 cells. With 490 channels in total, each cell gets 70.

**GSM parts:** **mobile station** (phone + **SIM**), **BTS** (tower), **BSC** (controls towers), **MSC** (the switch), **HLR** (your home record), **VLR** (visitors in this area), **AuC** (checks identity), **EIR** (phone list).

**Sharing the air:** **FDMA** (different frequencies), **TDMA** (turns), **CDMA** (everyone together, with different codes), **OFDMA** (many thin frequencies; 4G and 5G).

**Worked example.** CDMA idea: people in one room speak different languages at the same time, and you follow only yours.

**Generations:** 1G analog voice, 2G digital voice and SMS, 3G mobile data, 4G (LTE) all-IP and fast, 5G very fast with short delay.

**SMS** is stored and passed on by an **SMSC**, so it works when the phone is off for a while. It carries 160 characters of 7 bits.

**Mobile IP** keeps your address while you move. The **home agent** receives your data and sends it through a **tunnel** to the **foreign agent** at your **care-of address**.

**Ad hoc network (MANET):** phones or laptops connect directly with no tower. Routing: **DSDV** (keeps tables ready), **AODV** and **DSR** (find a route when needed). **Sensor networks** use many small, low-power devices.

**Hidden terminal:** two senders cannot hear each other but clash at the receiver. **RTS/CTS** messages help.

**Exam tip.** GSM mixes FDMA and TDMA: 200 kHz channels with 8 time slots each.

**Quick check.** Which GSM database stores a subscriber's permanent record?

<details>
<summary>Show the answer</summary>

HLR.

</details>

### Cellular ideas, worked

**Worked example.** 1001 channels, cluster of 7: each cell gets 143.

**Co-channel distance:** D/R = √(3N). For N = 7 it is 4.58. A larger cluster means less interference but fewer channels in each cell. **Cell splitting** and **sectoring** (120° antennas) raise the capacity.

### Mobile generations

```mermaid
flowchart TD
  N0["1G: analog voice"] --> N1
  N1["2G: digital voice, SMS"] --> N2
  N2["3G: mobile internet"] --> N3
  N3["4G: fast, all IP"] --> N4
  N4["5G: very fast, low delay"]
```

| | System | Voice | Notes |
|---|---|---|---|
| 1G | AMPS | Analog, FDMA | Calls only |
| 2G | GSM (TDMA), IS-95 (CDMA) | Digital | SMS |
| 2.5G | GPRS, EDGE | Digital | Packet data |
| 3G | W-CDMA (UMTS), CDMA2000 | Digital | 5 MHz carriers in W-CDMA |
| 4G | LTE | Over IP | OFDMA |
| 5G | NR | Over IP | Millimetre waves, very low delay |

### GSM architecture

```mermaid
flowchart LR
  M[Phone + SIM] --> B[BTS: tower] --> C[BSC] --> S[MSC: switch] --> P[Other networks]
  S --- H[HLR]
  S --- V[VLR]
  S --- A[AuC]
  S --- E[EIR]
```

**Three subsystems:** radio (BTS, BSC), network and switching (MSC, HLR, VLR), operation support (AuC, EIR and management in some books).

**Services:** **bearer** (carry data), **tele** (voice, SMS), **supplementary** (call waiting, forwarding).

**IMSI** identifies the SIM. **IMEI** identifies the phone (dial \*#06# to see it).

**An incoming call:** the caller's network asks the HLR → the HLR asks the VLR → the MSC **pages** the phone in its area → it rings.

### CDMA and soft handoff

All users share one frequency at the same time with different codes. **Near-far problem:** a near phone drowns a far one, so **power control** adjusts each phone many times a second. **Soft handoff:** talk to two towers for a while. **Rake receiver:** adds up echoes of the signal.

### GPRS and SMS

GSM voice holds a line for the whole call. **GPRS** (2.5G) adds packets: always on, pay by data, up to about 171 kbps in theory. Two new nodes: **SGSN** (serves the phone) and **GGSN** (the door to the internet). **EDGE** made it faster.

**SMS** goes phone → SMSC → phone, over the signalling channel, so it can arrive during a call.

### Mobile computing, middleware and gateways

**Problems:** weak and changing links, battery, small screen, security, moving between networks.

**Middleware** is software between apps and networks. It hides differences and helps with going offline, messages and transactions. A **gateway** changes one protocol to another. **WAP** was an early example: it turned web pages into a small form for old phones.

### Mobile IP, step by step

```mermaid
flowchart TD
  S["Sender"] --> H["Home agent"]
  H -->|"tunnel to care-of address"| F["Foreign agent"]
  F --> M["Mobile phone, now visiting"]
  M --> S
```

1. The phone finds an agent in the new network (**agent discovery**).
2. It tells its home agent the new **care-of address** (**registration**).
3. Mail for its home address reaches the **home agent**, which sends it through a **tunnel**.
4. The phone answers the sender directly. The path makes a triangle, so this is **triangular routing**.

### Communication satellites

| Orbit | Height | Delay | Use |
|---|---|---|---|
| LEO | About 500 to 2000 km | Small | Phones, internet, many satellites needed |
| MEO | About 5000 to 20,000 km | Medium | GPS |
| GEO | 35,786 km | About 250 ms up and down | TV; looks fixed in the sky; 3 cover most of the Earth |

**Uplink** and **downlink** use different frequencies, so that they do not disturb each other. **Footprint:** the area it covers.

### Ad hoc networks and geolocation

| Protocol | Type | Idea |
|---|---|---|
| DSDV | Table-driven | Keep all routes ready |
| AODV | On demand | Ask when needed; each node keeps the next hop |
| DSR | On demand | The whole route travels in the packet |

**Exposed terminal:** a node stays silent although its sending would harm nobody. **Hidden terminal:** two senders clash at a receiver without hearing each other.

**Finding a place:** **GPS** needs 4 satellites (three for the position, one for the clock error). Others: cell ID, **time of arrival**, **time difference**, **angle of arrival**, signal strength.

### Wireless numbers, MANET and satellites

| Standard | Network |
|---|---|
| IEEE 802.3 | Ethernet |
| IEEE 802.11 | Wi-Fi |
| IEEE 802.15 | Bluetooth, small personal nets |
| IEEE 802.16 | WiMAX |

**MANET (mobile ad hoc network):** devices move, organise themselves and pass on packets for each other. There is **no** fixed base and no centre. **AODV** finds a route only when needed.

**Iridium:** 66 satellites in low orbit, phone service everywhere.

**Piconet:** one master, up to 7 active slaves.

## Examples

### Cells, clusters and reuse distance

N = i² + ij + j², so N can be 3, 4, 7, 9, 12 and so on.

**1.** 840 channels are shared in a cluster of 4 cells, and the cluster is used 3 times. Find the channels in each cell and the total capacity.

<details><summary>Show the working</summary>

- 840 ÷ 4 = **210 channels in each cell**
- 840 × 3 = **2,520 calls at one time**

</details>

**2.** The cell radius is 2 km and the cluster size is 19. How far apart are two cells that use the same channels?

<details><summary>Show the working</summary>

- D = R × √(3N)
- 2 × √57 = **15.1 km**

</details>

**3.** The cell radius is 2 km and the cluster size is 9. How far apart are two cells that use the same channels?

<details><summary>Show the working</summary>

- D = R × √(3N)
- 2 × √27 = **10.39 km**

</details>

**4.** The cell radius is 1 km and the cluster size is 27. How far apart are two cells that use the same channels?

<details><summary>Show the working</summary>

- D = R × √(3N)
- 1 × √81 = **9 km**

</details>

**5.** The cell radius is 1 km and the cluster size is 19. How far apart are two cells that use the same channels?

<details><summary>Show the working</summary>

- D = R × √(3N)
- 1 × √57 = **7.55 km**

</details>

**6.** What is the cluster size for i = 2, j = 1 in a hexagonal cell plan?

<details><summary>Show the working</summary>

- N = i² + ij + j²
- 4 + 2 + 1 = **7**

</details>

**7.** The cell radius is 5 km and the cluster size is 13. How far apart are two cells that use the same channels?

<details><summary>Show the working</summary>

- D = R × √(3N)
- 5 × √39 = **31.22 km**

</details>

**8.** 840 channels are shared in a cluster of 7 cells, and the cluster is used 3 times. Find the channels in each cell and the total capacity.

<details><summary>Show the working</summary>

- 840 ÷ 7 = **120 channels in each cell**
- 840 × 3 = **2,520 calls at one time**

</details>

**9.** 560 channels are shared in a cluster of 7 cells, and the cluster is used 3 times. Find the channels in each cell and the total capacity.

<details><summary>Show the working</summary>

- 560 ÷ 7 = **80 channels in each cell**
- 560 × 3 = **1,680 calls at one time**

</details>

**10.** What is the cluster size for i = 0, j = 2 in a hexagonal cell plan?

<details><summary>Show the working</summary>

- N = i² + ij + j²
- 0 + 0 + 4 = **4**

</details>

**11.** What is the cluster size for i = 2, j = 2 in a hexagonal cell plan?

<details><summary>Show the working</summary>

- N = i² + ij + j²
- 4 + 4 + 4 = **12**

</details>

**12.** 420 channels are shared in a cluster of 7 cells, and the cluster is used 10 times. Find the channels in each cell and the total capacity.

<details><summary>Show the working</summary>

- 420 ÷ 7 = **60 channels in each cell**
- 420 × 10 = **4,200 calls at one time**

</details>

**13.** The cell radius is 2 km and the cluster size is 12. How far apart are two cells that use the same channels?

<details><summary>Show the working</summary>

- D = R × √(3N)
- 2 × √36 = **12 km**

</details>

**14.** What is the cluster size for i = 1, j = 2 in a hexagonal cell plan?

<details><summary>Show the working</summary>

- N = i² + ij + j²
- 1 + 2 + 4 = **7**

</details>

**15.** What is the cluster size for i = 1, j = 3 in a hexagonal cell plan?

<details><summary>Show the working</summary>

- N = i² + ij + j²
- 1 + 3 + 9 = **13**

</details>

**16.** What is the cluster size for i = 0, j = 3 in a hexagonal cell plan?

<details><summary>Show the working</summary>

- N = i² + ij + j²
- 0 + 0 + 9 = **9**

</details>

**17.** The cell radius is 2 km and the cluster size is 27. How far apart are two cells that use the same channels?

<details><summary>Show the working</summary>

- D = R × √(3N)
- 2 × √81 = **18 km**

</details>

**18.** The cell radius is 1 km and the cluster size is 3. How far apart are two cells that use the same channels?

<details><summary>Show the working</summary>

- D = R × √(3N)
- 1 × √9 = **3 km**

</details>

**19.** The cell radius is 3 km and the cluster size is 3. How far apart are two cells that use the same channels?

<details><summary>Show the working</summary>

- D = R × √(3N)
- 3 × √9 = **9 km**

</details>

**20.** What is the cluster size for i = 3, j = 1 in a hexagonal cell plan?

<details><summary>Show the working</summary>

- N = i² + ij + j²
- 9 + 3 + 1 = **13**

</details>

## Remember

### Cellular idea

**Start here.** One tall tower for a city could serve only a few hundred calls. Instead, divide the city into small *cells*. Cells that are far apart use the **same frequencies** again.

- Cells are drawn as **hexagons**: they cover the plane with no gaps.
- **Cluster size** N = i² + ij + j²: 1, 3, 4, 7, 9, 12.
- **Reuse distance** D = R√(3N). For N = 7 and R = 2 km: 2 × 4.58 = **9.17 km**.

*Example.* 490 channels and N = 7 give **70** channels per cell. Smaller N means more channels per cell but more interference.

**More capacity:** cell splitting, sectors (three of 120°), microcells.

| Handoff | |
|---|---|
| Hard | Break, then make (GSM) |
| Soft | Make, then break (CDMA) |

| Generation | Technology | Gives |
|---|---|---|
| 1G | Analog, FDMA | Voice |
| 2G | GSM, CDMA (IS-95) | Digital voice, SMS |
| 2.5G | GPRS; EDGE after it | Packet data |
| 3G | WCDMA, CDMA2000 | Mobile internet |
| 4G | LTE, OFDMA | All-IP broadband |
| 5G | New Radio | Very high speed, about 1 ms latency aim, many devices |

### GSM

GSM uses FDMA **and** TDMA: carriers of 200 kHz, each with **8** time slots.

```mermaid
flowchart LR
  subgraph MS[Mobile station]
    ME[Phone] --- SIM[SIM]
  end
  subgraph BSS[Base station subsystem]
    BTS[BTS: tower] --- BSC[BSC: controls towers]
  end
  subgraph NSS[Network subsystem]
    MSC[MSC: switch] --- HLR[(HLR)]
    MSC --- VLR[(VLR)]
    MSC --- AUC[(AuC)]
    MSC --- EIR[(EIR)]
  end
  MS -->|Um| BSS -->|A| NSS
  MSC --- P[Phone network]
```

| Database | Holds |
|---|---|
| **HLR** | Permanent data of the home subscribers |
| **VLR** | Temporary data of visitors in this area |
| AuC | Secret keys |
| EIR | List of handsets by **IMEI** (blocks stolen ones) |

| Number | Identifies |
|---|---|
| IMSI | The subscriber (in the SIM) |
| IMEI | The handset |
| TMSI | A temporary name, to hide the IMSI |

**Services:** *bearer* (data), *teleservices* (speech, SMS, emergency), *supplementary* (call forwarding, caller identity).

**SMS:** up to 160 characters of 7 bits, through a store-and-forward centre (SMSC), on *signalling* channels. That is why it can arrive during a call.

**GPRS** adds packets to GSM. **SGSN** serves the mobile (location, delivery). **GGSN** is the door to the Internet. You pay for data, not for time, and are always connected.

**CDMA** needs exact *power control*, because of the **near-far** problem.

### Mobile computing

Problems: moving users, weak links, small batteries, small screens. **Middleware** hides these: it stores, queues and adapts data between the mobile and the server. A **gateway** translates protocols; the old WAP gateway turned WAP into HTTP.

#### Mobile IP

**Start here.** Your IP address belongs to your home network. If you move, letters still go to the old house. So the old house forwards them.

```mermaid
sequenceDiagram
  participant C as Sender
  participant H as Home agent
  participant F as Foreign agent
  participant M as Mobile
  M->>F: I am here
  F->>H: Register care-of address
  C->>H: Packet to the home address
  H->>F: Tunnel (packet inside a packet)
  F->>M: Packet
  M->>C: Direct reply
```

Three steps: **agent discovery, registration, tunnelling**. The detour through home is *triangle routing*. Mobile IPv6 needs no foreign agent.

#### TCP over wireless

TCP thinks that each loss is congestion, and slows down. But wireless losses are often just noise. Answers: indirect TCP (split the connection), snooping TCP, mobile TCP.

### Ad hoc networks

A MANET has no base station; each device also acts as a router. The topology changes all the time.

| Routing | Finds paths | Example |
|---|---|---|
| Proactive | Always ready | DSDV, OLSR |
| Reactive | When needed | AODV, DSR |
| Hybrid | Both | ZRP |

**Hidden terminal:** two senders cannot hear each other and collide at the receiver. **Exposed terminal:** a station stays silent without need. RTS/CTS helps with the first.

### Satellites and location

| Orbit | Height (about) | Use |
|---|---|---|
| **GEO** | 35,786 km | TV; seems fixed; 3 cover most of the Earth; delay about 250 ms one way |
| MEO | 2,000 to 35,786 km | GPS (about 20,200 km) |
| LEO | Under 2,000 km | Iridium, Starlink; small delay |

**GPS** needs **4** satellites: three for the place, one more for the clock error. Other methods: cell identity, angle of arrival, time of arrival, signal strength. India's own system is **NavIC**.

## Recall

**A system has 336 channels and cluster size 4. How many channels per cell?**

**84**.

---

**Which GSM database stores visitors?**

**VLR**.

---

**Is 10 a possible cluster size?**

**No**. No whole numbers i, j give i² + ij + j² = 10.
