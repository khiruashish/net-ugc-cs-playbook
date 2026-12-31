# Networks and topologies

How computers are joined: LAN, MAN, WAN, star, ring, bus, mesh, wireless

## Start

### The idea in one minute

At home one router joins your phones: a small network. Your city has a larger one, and the whole world has the internet. Size and shape decide how a network behaves.

### Words you need first

| Word | Meaning |
|---|---|
| **Topology** | the shape of the connections |
| **LAN** | one building |
| **MAN** | a city |
| **WAN** | countries |
| **Node** | any device |
| **Link** | a connection |

### The whole picture

```mermaid
flowchart TD
S[Switch] --- A[PC 1]
S --- B[PC 2]
S --- C[PC 3]
S --- D[Printer]
S --- R[Router] --- I((Internet))
```

### Computer networks

Connected devices that share data, printers, programs and internet access.

**Advantages**

- Sharing
- Communication
- Central backup

**Disadvantages and limits**

- Viruses travel too
- A failure affects many

### Bus topology

All on one cable.

```mermaid
flowchart LR
A[PC] --- B[PC] --- C[PC] --- D[PC]
```

**Advantages**

- Cheap, little cable

**Disadvantages and limits**

- One break stops all
- Slow when busy

### Star topology

All joined to one centre.

**Advantages**

- Easy to add and to find faults
- One broken cable harms one device

**Disadvantages and limits**

- If the centre fails, all fail

**Where it is used**

- Nearly every office and home

### Ring topology

Each joined to two neighbours; data goes round.

```mermaid
flowchart LR
A[PC 1] --> B[PC 2] --> C[PC 3] --> D[PC 4] --> A
```

**Advantages**

- No collisions, fair turns

**Disadvantages and limits**

- One break may stop it (a double ring helps)

### Mesh topology

Every one joined to every other: n(n − 1)/2 links.

```mermaid
flowchart LR
A[PC 1] --- B[PC 2]
A --- C[PC 3]
A --- D[PC 4]
B --- C
B --- D
C --- D
```

**Advantages**

- Very safe and fast

**Disadvantages and limits**

- **Costly:** 10 devices need 45 links

**Where it is used**

- Core of large networks

### Tree and hybrid topology

Stars joined in levels, or a mixture.

```mermaid
flowchart TD
R[Main switch] --- S1[Switch 1]
R --- S2[Switch 2]
S1 --- A[PC]
S1 --- B[PC]
S2 --- C[PC]
S2 --- D[PC]
```

**Advantages**

- Grows easily

**Disadvantages and limits**

- The top is a weak point

### LAN, MAN, WAN

LAN: fast, private, small. MAN: a city, such as cable television. WAN: long distance, rented lines, slower and with more delay.

**Where it is used**

- **LAN:** laboratory
- **MAN:** city offices
- **WAN:** bank branches

### Wireless networks

Radio in place of cables: Bluetooth (metres), Wi-Fi (building), mobile network (country), satellite (world).

**Advantages**

- Freedom to move

**Disadvantages and limits**

- Slower, disturbed, needs encryption

### The Internet

A network of networks without one owner. Data travels in packets that may take different ways.

**Advantages**

- Knowledge and contact worldwide

**Disadvantages and limits**

- False news, crime, loss of privacy

## Lesson

### First walk-through

A **network** is computers joined to share data.

**By size:** **PAN** (around you, Bluetooth), **LAN** (a building), **MAN** (a city), **WAN** (countries; the internet is the largest).

**Topology** is the shape:

- **Bus:** one main cable. Cheap, but a break stops all.
- **Star:** all joined to a central device. Easy to fix, but the centre is critical. The usual choice today.
- **Ring:** each joined to the next. A token can control turns.
- **Mesh:** everyone joined to everyone. Very safe, very costly.
- **Tree** and **hybrid** mix these.

**Worked example.** Full mesh with 6 devices: links = n(n − 1)/2 = 15. Each device needs 5 ports. A star with 6 devices needs only 6 links.

**Devices:**

- **Repeater / hub** (layer 1): repeats the signal to everyone.
- **Bridge / switch** (layer 2): sends to the right device using **MAC addresses**.
- **Router** (layer 3): joins networks using **IP addresses**.
- **Gateway:** joins different kinds of networks.

**Client-server:** one serves, others ask. **Peer-to-peer:** all are equal.

**Wireless:** **Wi-Fi (IEEE 802.11)** and **Bluetooth (802.15.1)**. Ethernet is **802.3**. Wi-Fi uses **CSMA/CA** (try to avoid clashes); wired shared Ethernet uses **CSMA/CD** (detect clashes and stop).

**Collision domain:** devices whose signals can clash. **Broadcast domain:** devices that hear a broadcast. Each switch port is its own collision domain. A router separates broadcast domains.

**Exam tip.** Hub: one collision domain, one broadcast domain. Switch with n ports: n collision domains, one broadcast domain.

**Quick check.** 5 devices in a full mesh. How many links?

<details>
<summary>Show the answer</summary>

10.

</details>

### LAN, MAN, WAN and the Internet

```mermaid
flowchart TD
  N0["PAN: around you"] --> N1
  N1["LAN: a building"] --> N2
  N2["MAN: a city"] --> N3
  N3["WAN: countries"] --> N4
  N4["Internet: the world"]
```

| | LAN | MAN | WAN |
|---|---|---|---|
| Area | Building | City | Country, world |
| Speed | Very high | High | Lower |
| Owner | One | One or few | Many |
| Example | Office Ethernet | City cable | Internet |

An **intranet** is a private internet for one organisation. An **extranet** opens part of it to partners. The Internet is a network of networks, joined through **ISPs** and exchange points.

### Topologies, with pictures

```mermaid
flowchart TD
  subgraph Star
    H[Switch] --- A1[PC]
    H --- A2[PC]
    H --- A3[PC]
  end
  subgraph Ring
    R1[PC] --- R2[PC] --- R3[PC] --- R1
  end
```

| Topology | Links for n | One break causes |
|---|---|---|
| Bus | 1 main cable | All stop |
| Star | n | Only that PC is cut off |
| Ring | n | May stop all (a dual ring helps) |
| Mesh | n(n − 1)/2 | Nothing |

### Ethernet and its frame

| Part | Bytes |
|---|---|
| Preamble and start | 8 |
| Destination address | 6 |
| Source address | 6 |
| Type or length | 2 |
| Data | 46 to 1500 |
| CRC | 4 |

Without the preamble the frame has 64 to 1518 bytes. **10Base-T:** 10 Mbps, baseband, twisted pair. **Fast Ethernet:** 100 Mbps. **Gigabit:** 1000 Mbps.

**Worked example.** Why at least 64 bytes? The sender must still be sending when a clash returns. At 10 Mbps, 512 bits take 51.2 µs, the longest round trip allowed.

### Token ring and bit length

**1-bit delay in metres** = speed ÷ bit rate. Example: 2 × 10⁸ m/s and 4 Mbps: 50 m. So one bit covers 50 m of cable.

**Propagation delay:** distance ÷ speed. Example: 6000 km at 2 × 10⁸ m/s: 30 ms.

**Star** needs a central device. **Mesh** needs the most cable.

**CSMA/CD order:** listen → send if free → notice a clash → wait a random time → try again.

### Wireless LANs

**IEEE 802.11 (Wi-Fi):** with an **access point** (infrastructure) or directly between devices (ad hoc). **Bluetooth:** a **piconet** has 1 master and up to 7 active slaves. Several piconets joined make a **scatternet**.

Wireless cannot detect clashes well while sending, so it avoids them: wait, listen, **RTS/CTS**, send, get an acknowledgement.

### Bridges, switches and loops

```mermaid
flowchart TD
  N0["Hub: repeats to all"] --> N1
  N1["Switch: sends by MAC address"] --> N2
  N2["Router: sends by IP address"] --> N3
  N3["Gateway: joins different systems"]
```

A switch **learns**: it notes which address came from which port. If it does not know the destination, it sends to all ports (**flooding**). Two switches joined twice would send frames round for ever, so the **spanning tree protocol** switches off extra links.

### Backbone networks and virtual LANs

A **backbone** joins several LANs. **Bus backbone:** LANs hang on one line through bridges. **Star backbone:** one central switch, the usual form today.

A **VLAN** groups computers by software, not by cable. Accounts staff on three floors can be one LAN. Only a router lets one VLAN talk to another. The **802.1Q** tag marks which VLAN a frame belongs to. Benefits: security, less broadcast traffic, easy moves.

### X.25, frame relay and ATM

| | X.25 | Frame relay | ATM |
|---|---|---|---|
| Type | Virtual circuits | Virtual circuits | Virtual circuits |
| Unit | Packet | Frame of changing size | Cell of 53 bytes |
| Errors | Repairs at every step | Only **detects** and drops | Little checking |

**Datagram network:** each packet finds its own way; routers keep no facts about connections. **Virtual circuit:** the path is set first and each router keeps a line for it; packets stay in order.

## Examples

### Counting cables and finding delay

Sending time depends on the frame size. Travel time depends on the distance.

**1.** How many cables does a star of 9 computers round one switch need?

<details><summary>Show the working</summary>

- One cable for each computer.
- **9**

</details>

**2.** How many cables does a star of 29 computers round one switch need?

<details><summary>Show the working</summary>

- One cable for each computer.
- **29**

</details>

**3.** How many cables does a star of 37 computers round one switch need?

<details><summary>Show the working</summary>

- One cable for each computer.
- **37**

</details>

**4.** 25 computers are in a ring. How many links are there, and what is the longest shortest path if data can go both ways?

<details><summary>Show the working</summary>

- **25 links**
- Half the way round: ⌊25 ÷ 2⌋ = **12 steps**

</details>

**5.** 2 star networks, each with 8 computers and one switch, are joined by a full mesh of the switches. How many cables are there?

<details><summary>Show the working</summary>

- Inside the stars: 2 × 8 = 16
- Between the switches: 2 × 1 ÷ 2 = 1
- **17**

</details>

**6.** How many cables does a star of 31 computers round one switch need?

<details><summary>Show the working</summary>

- One cable for each computer.
- **31**

</details>

**7.** 5 star networks, each with 5 computers and one switch, are joined by a full mesh of the switches. How many cables are there?

<details><summary>Show the working</summary>

- Inside the stars: 5 × 5 = 25
- Between the switches: 5 × 4 ÷ 2 = 10
- **35**

</details>

**8.** A 1000-byte frame goes over 2 km at 1 Mbps. Signals travel at 2 × 10⁸ m/s. Find the sending time and the travel time.

<details><summary>Show the working</summary>

- Sending: 8000 bits ÷ 1 Mbps = **8,000 µs**
- Travel: 2,000 m ÷ (2 × 10⁸ m/s) = **10 µs**
- Total = 8,010 µs

</details>

**9.** 2 star networks, each with 5 computers and one switch, are joined by a full mesh of the switches. How many cables are there?

<details><summary>Show the working</summary>

- Inside the stars: 2 × 5 = 10
- Between the switches: 2 × 1 ÷ 2 = 1
- **11**

</details>

**10.** 6 star networks, each with 6 computers and one switch, are joined by a full mesh of the switches. How many cables are there?

<details><summary>Show the working</summary>

- Inside the stars: 6 × 6 = 36
- Between the switches: 6 × 5 ÷ 2 = 15
- **51**

</details>

**11.** 15 computers are in a ring. How many links are there, and what is the longest shortest path if data can go both ways?

<details><summary>Show the working</summary>

- **15 links**
- Half the way round: ⌊15 ÷ 2⌋ = **7 steps**

</details>

**12.** 2 star networks, each with 4 computers and one switch, are joined by a full mesh of the switches. How many cables are there?

<details><summary>Show the working</summary>

- Inside the stars: 2 × 4 = 8
- Between the switches: 2 × 1 ÷ 2 = 1
- **9**

</details>

**13.** 4 star networks, each with 5 computers and one switch, are joined by a full mesh of the switches. How many cables are there?

<details><summary>Show the working</summary>

- Inside the stars: 4 × 5 = 20
- Between the switches: 4 × 3 ÷ 2 = 6
- **26**

</details>

**14.** A 1500-byte frame goes over 2 km at 1 Mbps. Signals travel at 2 × 10⁸ m/s. Find the sending time and the travel time.

<details><summary>Show the working</summary>

- Sending: 12000 bits ÷ 1 Mbps = **12,000 µs**
- Travel: 2,000 m ÷ (2 × 10⁸ m/s) = **10 µs**
- Total = 12,010 µs

</details>

**15.** 6 star networks, each with 3 computers and one switch, are joined by a full mesh of the switches. How many cables are there?

<details><summary>Show the working</summary>

- Inside the stars: 6 × 3 = 18
- Between the switches: 6 × 5 ÷ 2 = 15
- **33**

</details>

**16.** How many cables does a star of 38 computers round one switch need?

<details><summary>Show the working</summary>

- One cable for each computer.
- **38**

</details>

**17.** How many cables does a star of 17 computers round one switch need?

<details><summary>Show the working</summary>

- One cable for each computer.
- **17**

</details>

**18.** How many cables does a star of 4 computers round one switch need?

<details><summary>Show the working</summary>

- One cable for each computer.
- **4**

</details>

**19.** How many cables does a star of 28 computers round one switch need?

<details><summary>Show the working</summary>

- One cable for each computer.
- **28**

</details>

**20.** A 500-byte frame goes over 100 km at 100 Mbps. Signals travel at 2 × 10⁸ m/s. Find the sending time and the travel time.

<details><summary>Show the working</summary>

- Sending: 4000 bits ÷ 100 Mbps = **40 µs**
- Travel: 100,000 m ÷ (2 × 10⁸ m/s) = **500 µs**
- Total = 540 µs

</details>

## Remember

### Topologies

| | Links for n devices | Good | Bad |
|---|---|---|---|
| Mesh | **n(n − 1)/2** | Private, very robust | Costly |
| Star | n | Easy to manage | Centre fails, all fail |
| Bus | 1 backbone + n drops | Cheap | A break stops all |
| Ring | n | Fair, simple | A break stops it (a double ring helps) |
| Tree, hybrid | – | Scales | – |

A mesh of 8 has **28** links, and each device has 7 ports.

| | LAN | MAN | WAN |
|---|---|---|---|
| Area | Building | City | Country, world |
| Speed | High | Medium | Varies |
| Owner | One organisation | Often a provider | Many |

**Internet** (capital I) is the world network of networks. An *intranet* is private; an *extranet* lets partners in.

### Virtual LANs

**Start here.** Sales and Accounts sit mixed on three floors, on the same switches. A VLAN groups them by *software*, not by cable.

- Each VLAN is its own **broadcast domain**. Traffic between VLANs needs a router (or a layer 3 switch).
- Membership by port, MAC address, IP address or a mix.
- **IEEE 802.1Q** adds a 4-byte tag with a 12-bit VLAN number: up to **4,094** usable.
- Benefits: less broadcast traffic, more security, moves without new cable.

## Recall

**How many links has a full mesh of 10 devices?**

**45**.
