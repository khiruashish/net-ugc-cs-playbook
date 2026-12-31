# Network models

Layers that share the job: OSI’s 7 layers and TCP/IP

## Start

### The idea in one minute

To send a parcel you pack it, write an address, and hand it over; workers sort it, load it, drive it. Each does one job and trusts the next. Network layers work so.

### Words you need first

| Word | Meaning |
|---|---|
| **Layer** | one job in the whole |
| **Protocol** | rules between equal layers |
| **Header** | extra information put in front |
| **Encapsulation** | packing |
| **PDU** | the packet of one layer |

### The whole picture

```mermaid
flowchart TD
N0["Application"]
N1["Presentation"]
N2["Session"]
N3["Transport"]
N4["Network"]
N5["Data link"]
N6["Physical"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
N5 --> N6
```

### Layered architecture

Divide the work into layers. Each uses the one below and serves the one above.

**Advantages**

- One layer can be changed alone
- Easy to learn and to standardise

**Disadvantages and limits**

- Extra headers
- Some work is done twice

### OSI reference model

Seven layers, a model for understanding.

**Main points**

- **7 Application:** services
- **6 Presentation:** form, encryption
- **5 Session:** dialogue
- **4 Transport:** process to process
- **3 Network:** way through networks
- **2 Data link:** to the neighbour
- **1 Physical:** bits

**Advantages**

- Clear for teaching

**Disadvantages and limits**

- Came late; hardly used as it is

### TCP/IP protocol suite

The real internet: application, transport, internet, network access.

**Advantages**

- Works everywhere, open

**Disadvantages and limits**

- Layers are less clearly separated

### Four kinds of address

Physical (MAC): the card, 48 bits. Logical (IP): the host. Port: the program, 16 bits. Specific: friendly names such as an e-mail address or URL.

**Picture it:** Person's face, house address, room number, nickname.

**Where it is used**

- **Each layer finds its own target:** card, host, program, person

> **Common mistake:** MAC addresses change at each hop, IP addresses stay (without NAT).

### Circuit switching

A path is reserved before talking, like an old phone call.

**Advantages**

- Steady quality

**Disadvantages and limits**

- The line is wasted in silence

### Packet switching

Data is cut into packets. Datagram: each finds its own way. Virtual circuit: all follow one agreed way.

**Advantages**

- Lines are well used
- Goes round a failure

**Disadvantages and limits**

- Delays vary
- Packets may come in wrong order

### Message switching

The whole message is stored and passed on.

**Disadvantages and limits**

- Long delay, large memory

## Lesson

### First walk-through

Sending a letter needs many people: writer, postman, sorting office, driver. Networks also split the job into **layers**. Each layer serves the one above.

**OSI model, 7 layers** from top to bottom:

- **7 Application:** what the user's program uses (HTTP, email).
- **6 Presentation:** format, encryption, compression.
- **5 Session:** starts, keeps and ends a conversation.
- **4 Transport:** delivery from program to program (TCP, UDP). Unit: **segment**.
- **3 Network:** finds the route using IP addresses. Unit: **packet**.
- **2 Data link:** safe delivery to the next device using MAC addresses. Unit: **frame**.
- **1 Physical:** the actual signals. Unit: **bit**.

Memory line from top to bottom: "All People Seem To Need Data Processing".

**TCP/IP model** is what the internet uses: **application** (OSI 5, 6, 7), **transport**, **internet**, and **network access** (OSI 1, 2).

**Encapsulation:** each layer adds its own **header**, like putting a letter in an envelope, then in a bag, then in a truck. The receiver opens them in reverse.

**Worked example.** A 1000-byte message with a 20-byte TCP header, 20-byte IP header and 18 bytes for Ethernet: 1058 bytes are sent. Efficiency = 1000/1058 ≈ 94.5%.

**Three addresses:** **port** (which program, layer 4), **IP** (which computer, layer 3), **MAC** (which network card, layer 2, 48 bits).

**Exam tip.** Data link delivers hop to hop, network delivers host to host, transport delivers process to process.

**Quick check.** Which layer does encryption and compression in OSI?

<details>
<summary>Show the answer</summary>

Presentation.

</details>

### Protocols, interfaces and services

A **protocol** is the agreement between the same layers of two computers. An **interface** is the agreement between neighbouring layers of one computer. Three parts of a protocol: **syntax** (format), **semantics** (meaning), **timing**.

**Connection-oriented** service is like a phone call: set up, use, close. **Connectionless** is like posting letters: each goes alone.

### What each OSI layer does

![Encapsulation: each layer adds its own header, and the data link layer also adds a trailer](/assets/diagrams/encapsulation.svg)

*On the way in, each layer removes its own header.*

| Layer | Main jobs | Unit | Examples |
|---|---|---|---|
| 7 Application | Services for the user | Data | HTTP, SMTP, FTP |
| 6 Presentation | Format, encrypt, compress | Data | JPEG, TLS (often placed here) |
| 5 Session | Dialogue, checkpoints | Data | RPC, NetBIOS |
| 4 Transport | Process to process, reliability | Segment | TCP, UDP |
| 3 Network | Route, logical address | Packet | IP, ICMP |
| 2 Data link | Framing, errors, access | Frame | Ethernet, PPP, HDLC |
| 1 Physical | Bits on the medium | Bit | Cables, hubs |

### OSI and TCP/IP compared

```mermaid
flowchart TD
  A["Application, presentation, session"] --> B["Application"]
  C["Transport"] --> D["Transport"]
  E["Network"] --> F["Internet"]
  G["Data link, physical"] --> H["Network access"]
```

| | OSI | TCP/IP |
|---|---|---|
| Layers | 7 | 4 (some books draw 5) |
| Came | Model first, then protocols | Protocols first |
| Network layer | Both kinds of service | Connectionless only |
| Transport layer | Connection-oriented | Both |

### Header overhead and which layer does what

**Worked example.** Send a 60-byte message through 3 layers, each adding a 20-byte header: 120 bytes in all. Overhead 50%.

**Worked example.** A 100-byte message cut into 20 packets with 4-byte headers: 100 + 80 = 180 bytes.

| Job | Layer |
|---|---|
| Process to process (end to end) | Transport |
| Host to host, routing | Network |
| Hop to hop, frames | Data link |
| Dialogue control | Session |
| Encryption, compression | Presentation |

A packet for another network goes to the **default gateway** (a router). A **virtual circuit** keeps the order; a datagram network does not.

### Layer order questions

**From the bottom:** physical, data link, network, transport, session, presentation, application.

| Phrase | Layer |
|---|---|
| Bits on the channel | Physical |
| Packets into frames | Data link |
| Controls the subnet, routing | Network |
| Connection-oriented or not, end to end | Transport |
| Dialogue control | Session |
| Encryption, format | Presentation |
| User's program | Application |

**Protocols:** PPP: data link. BGP: used for routing, so listed under network (it runs on top of TCP). TCP: transport. SMTP: application.

**Units:** segment (transport), datagram or packet (internet), frame (data link).

### Four kinds of addresses

| Address | Layer | Size | Example |
|---|---|---|---|
| Physical (MAC) | Data link | 48 bits | 00:1A:2B:3C:4D:5E |
| Logical (IP) | Network | 32 or 128 bits | 192.168.1.5 |
| Port | Transport | 16 bits | 80 |
| Specific | Application | Varies | asha@example.com |

On the way, the **MAC address changes at every hop**, but the source and destination IP addresses stay the same (without NAT).

### Connecting devices by layer

| Device | Layer | Decides by |
|---|---|---|
| Hub, repeater | 1 | Nothing; repeats to all |
| Bridge, switch | 2 | MAC address |
| Router, layer-3 switch | 3 | IP address |
| Gateway | Up to 7 | Changes between protocols |

### Switching techniques, worked

```mermaid
flowchart LR
  R["Switching"] --> N0["Circuit: a fixed path is kept"]
  R --> N1["Packet, datagram: each packet finds its way"]
  R --> N2["Packet, virtual circuit: same path, shared"]
  R --> N3["Message: store all, then forward"]
```

| | Circuit | Datagram packet | Virtual circuit |
|---|---|---|---|
| Set-up | Yes | No | Yes |
| Path | Fixed, reserved | May differ | Fixed, shared |
| Order kept | Yes | Not surely | Yes |
| Example | Old phone | Internet | ATM, Frame Relay |

**Worked example.** Send 8000 bits through 3 links of 1 Mbps, ignoring travel time. **Message switching:** 3 × 8 = 24 ms. **Packets of 1000 bits:** 8 packets: (3 + 8 − 1) × 1 = **10 ms**. Pieces overlap, as in a pipeline.

## Examples

### Which layer does this work?

OSI from the bottom: Physical, Data link, Network, Transport, Session, Presentation, Application.

**1.** It changes bits into electric signals.

<details><summary>Show the working</summary>

- It deals with voltage, cable and pins.
- **Physical (1)**

</details>

**2.** It adds a MAC address and a check for errors to a frame.

<details><summary>Show the working</summary>

- It works between two neighbours.
- **Data link (2)**

</details>

**3.** It chooses the path through many networks.

<details><summary>Show the working</summary>

- Routers work here.
- **Network (3)**

</details>

**4.** It gives a port number and joins the segments in order.

<details><summary>Show the working</summary>

- It works from program to program.
- **Transport (4)**

</details>

**5.** It puts checkpoints in a long transfer.

<details><summary>Show the working</summary>

- After a break, it goes on from the last checkpoint.
- **Session (5)**

</details>

**6.** It encrypts, compresses or changes the form of data.

<details><summary>Show the working</summary>

- It looks after the form of the data.
- **Presentation (6)**

</details>

**7.** It gives email and web services to the user’s program.

<details><summary>Show the working</summary>

- HTTP and SMTP work here.
- **Application (7)**

</details>

**8.** A repeater or a hub.

<details><summary>Show the working</summary>

- They only repeat bits.
- **Physical (1)**

</details>

**9.** A switch or a bridge.

<details><summary>Show the working</summary>

- They read MAC addresses.
- **Data link (2)**

</details>

**10.** A router.

<details><summary>Show the working</summary>

- It reads IP addresses.
- **Network (3)**

</details>

**11.** TCP and UDP.

<details><summary>Show the working</summary>

- TCP is reliable, and UDP is quick.
- **Transport (4)**

</details>

**12.** IP and ICMP.

<details><summary>Show the working</summary>

- ping uses ICMP.
- **Network (3)**

</details>

**13.** What is the unit of data at the transport layer?

<details><summary>Show the working</summary>

- Network: packet. Data link: frame. Physical: bit.
- **Segment (for UDP, datagram)**

</details>

**14.** Which OSI layers does the TCP/IP application layer cover?

<details><summary>Show the working</summary>

- TCP/IP joins 5, 6 and 7.
- **Session, presentation and application**

</details>

**15.** Who controls the flow between two neighbours, and who controls it from end to end?

<details><summary>Show the working</summary>

- Both layers have flow control.
- **Data link, and transport**

</details>

**16.** A 100-byte message gets headers of 20, 20 and 18 bytes and a trailer of 4. How big is the frame?

<details><summary>Show the working</summary>

- 100 + 20 + 20 + 18 + 4.
- **162 bytes**

</details>

**17.** For the same frame, what share is the message itself?

<details><summary>Show the working</summary>

- 100 ÷ 162.
- **About 61.7%**

</details>

**18.** Each layer adds its own header on the way down.

<details><summary>Show the working</summary>

- It is removed on the way up.
- **Encapsulation**

</details>

**19.** Which address changes at each router: MAC or IP?

<details><summary>Show the working</summary>

- The IP address stays the same, if there is no NAT.
- **MAC address**

</details>

**20.** Which protocol finds the MAC address from an IP address?

<details><summary>Show the working</summary>

- It asks everybody on the local network.
- **ARP**

</details>

## Remember

### Layers

**Start here.** Two managers in different countries write letters. Each gives the letter to a translator, who gives it to a secretary, who posts it. Each level talks to its equal on the other side, but really passes the work down.

```mermaid
flowchart LR
  subgraph S[Sender]
    A1[Application: data] --> T1[Transport: + port] --> N1[Network: + IP] --> D1[Data link: + MAC, trailer] --> P1[Physical: bits]
  end
  P1 --> P2
  subgraph R[Receiver]
    P2[Physical] --> D2[Data link] --> N2[Network] --> T2[Transport] --> A2[Application]
  end
```

Adding a header at each level is **encapsulation**.

| OSI layer | Work | Unit | Examples |
|---|---|---|---|
| 7 Application | Services for the user | Data | HTTP, SMTP, DNS |
| 6 Presentation | Translation, encryption, compression | Data | TLS (partly), JPEG |
| 5 Session | Dialogue, checkpoints | Data | RPC |
| 4 Transport | **Process to process** | Segment | TCP, UDP |
| 3 Network | **Source to destination**, routing | Packet | IP, ICMP |
| 2 Data link | **Hop to hop**, framing | Frame | Ethernet, PPP |
| 1 Physical | Bits on the medium | Bit | Cable, voltage |

**Memory aid (7 to 1):** All People Seem To Need Data Processing.

**TCP/IP** has four layers: application (OSI 5 to 7), transport, internet, network access. Many books draw five. OSI came as a *model*; TCP/IP came from working *protocols*.

### Four addresses

| Address | Layer | Size | Changes on the way? |
|---|---|---|---|
| Physical (MAC) | 2 | 48 bits | **At every hop** |
| Logical (IP) | 3 | 32 or 128 bits | No (except with NAT) |
| Port | 4 | 16 bits | No (except with NAT) |
| Specific | 7 | Text | No: an e-mail address or URL |

Ports: 0 to 1023 well known, 1024 to 49151 registered, the rest dynamic.

### Switching

| | Circuit | Datagram packet | Virtual circuit |
|---|---|---|---|
| Set-up | Yes | No | Yes |
| Path | Fixed, reserved | Each packet alone | Fixed, not always reserved |
| Order kept | Yes | No | Yes |
| Address in each packet | No | Full | Short number |
| Example | Old telephone | **Internet** | ATM, MPLS |

**Message switching** stores the whole message at each node.

**Store and forward.** A message of M bits over k links of rate R needs k × M/R. Cut into packets of P bits, it needs (M/P + k − 1) × P/R. For 10,000 bits, 3 links, 10 kbps: as one message **3 s**; as 1,000-bit packets 12 × 0.1 = **1.2 s** (without headers and propagation).

### Devices

| Device | Layer | Uses | Collision domains | Broadcast domains |
|---|---|---|---|---|
| Repeater, hub | 1 | Bits | One for all | One |
| Bridge, **switch** | 2 | MAC | **One per port** | One |
| **Router** | 3 | IP | One per port | **One per port** |
| Gateway | Up to 7 | Translates protocols | – | – |

**A switch learns.** It notes the *source* address and port of each frame. If the destination is unknown, it floods. **Spanning tree protocol** switches off extra links so that frames do not circle for ever.

**Backbone:** *bus* backbone, *star* (collapsed) backbone, or remote bridges joined by point-to-point links.

## Recall

**Which layer does a frame belong to?**

**Data link**.

---

**A router with 3 ports joins three switches of 8 PCs. How many broadcast domains are there?**

**3**.

---

**Which address changes at each router?**

**MAC**.
