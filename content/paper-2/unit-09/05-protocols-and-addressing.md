# Protocols and addressing

The rules and addresses: IPv4, IPv6, subnetting, TCP, UDP, DNS, HTTP, email

## Start

### The idea in one minute

A letter needs a house number, a post office that knows the way, and perhaps registered post with a receipt. IP is the address and the way; TCP is the registered post; UDP is the plain postcard.

### Words you need first

| Word | Meaning |
|---|---|
| **IP address** | number of a host |
| **Mask** | shows which bits are the network |
| **Router** | passes packets on |
| **TTL** | how many hops are left |
| **Port** | the door of a program |
| **Handshake** | greeting before talking |

### The whole picture

```mermaid
sequenceDiagram
participant C as Client
participant S as Server
C->>S: SYN: may I talk?
S-->>C: SYN + ACK: yes, and may I?
C->>S: ACK: yes
Note over C,S: Now data flows
```

### IPv4 structure and address space

32 bits written as four numbers from 0 to 255, about 4.3 billion addresses.

**Advantages**

- Known everywhere

**Disadvantages and limits**

- Too few addresses

### Classful and classless addressing

Classes A, B, C had fixed sizes. Classless (CIDR) lets the network part have any length.

**Example:** 192.168.1.0/26: 32 − 26 = 6 host bits, 64 addresses, 62 for hosts.

**Advantages**

- **CIDR:** less waste, smaller routing tables

### Datagram, fragmentation, checksum

If a packet is too large for a link it is cut. The parts are joined only at the destination. The checksum guards only the header.

**Disadvantages and limits**

- If one fragment is lost, the whole datagram is useless

### IPv6 packet format

128-bit addresses and a simple 40-byte header; no checksum, routers do not cut packets.

**Advantages**

- Endless addresses, quick routers

**Disadvantages and limits**

- Not directly compatible with IPv4

### ARP

"Who has this IP address? Tell me your MAC address." The question goes to all, the answer to one.

**Disadvantages and limits**

- Believes every answer, so it can be deceived

### Direct and indirect delivery

Same network: straight to the host. Other network: to the router first.

**Where it is used**

- The mask tells the host which case it is

### Routing algorithms

Distance vector: tell your neighbours all you know (RIP). Link state: tell everyone about your neighbours (OSPF). Path vector: between large networks (BGP).

**Advantages**

- **Distance vector:** simple
- **Link state:** quick and exact

**Disadvantages and limits**

- **Distance vector:** slow to notice failures (count to infinity)
- **Link state:** more memory

### TCP

A connection with order, receipts and repeats.

**Advantages**

- Reliable, adapts to traffic

**Disadvantages and limits**

- Slower start, larger header

**Where it is used**

- Web, e-mail, files

### UDP

Just send: 8-byte header, no receipt.

**Advantages**

- Fast, small, also to many at once

**Disadvantages and limits**

- May lose or reorder

**Where it is used**

- Calls, games, DNS

### SCTP: the basics

Reliable like TCP, message-based like UDP, with several streams and several addresses.

**Advantages**

- One lost packet does not stop the other streams
- Continues if one path fails

**Disadvantages and limits**

- Little used outside telephone networks

### Flow and congestion control

Flow: protect the receiver (window size). Congestion: protect the network. TCP begins small, doubles (slow start), then grows slowly, and shrinks after a loss.

**Picture it:** Driving: speed up on a free road, brake in a jam.

**Advantages**

- The network does not collapse under load

**Disadvantages and limits**

- On radio links, a loss from noise looks like a jam, and TCP slows down without need

### WWW and URL

The web is linked pages. A URL has protocol, host, port, path.

**Example:** https://example.org:443/notes/a.html

**Advantages**

- Any document, one simple address

**Disadvantages and limits**

- Links break when pages move

### DNS: the basics

The telephone book of the internet: name → address, and also back.

```mermaid
sequenceDiagram
participant Y as You
participant R as Resolver
participant D as DNS servers
Y->>R: Where is example.org?
R->>D: Ask root, then .org, then example.org
D-->>R: IP address
R-->>Y: IP address
```

**Advantages**

- People remember names, not numbers

**Disadvantages and limits**

- A failure or false answer sends you nowhere or to the wrong place

### Electronic mail

SMTP sends. POP3 fetches and usually removes from the server. IMAP leaves the mail there, so that all devices see the same.

```mermaid
flowchart LR
N0["Your program"]
N1["Your mail server"]
N2["Friend's mail server"]
N3["Friend's program"]
N0 --> N1
N1 --> N2
N2 --> N3
```

**Advantages**

- Cheap, quick, with files

**Disadvantages and limits**

- Spam, false senders, viruses

### TELNET and FTP

TELNET: work on a distant machine. FTP: move files, with one connection for commands and one for data.

**Disadvantages and limits**

- Both send passwords unprotected; use SSH and SFTP

### Error control in TCP and SCTP

Both use a checksum, receipts (ACK) and repeats. TCP repeats after a time-out or three duplicate ACKs. SCTP adds selective receipts (SACK), so that only missing pieces are sent again; TCP can use SACK as an option.

**Advantages**

- Data arrives complete and in order

**Disadvantages and limits**

- Repeats cause delay, which harms live calls

## Lesson

### First walk-through

**IPv4 address:** 32 bits, written as four numbers, such as 192.168.1.10. One part names the network, the rest names the device.

**Classes by first number:** **A** 1–126, **B** 128–191, **C** 192–223, **D** 224–239 (multicast), **E** 240–255 (reserved). 127 is for testing your own machine.

**CIDR** writes the network length after a slash. /24 means 24 network bits, leaving 8 for devices: 2⁸ − 2 = 254 usable. Two are kept: the network address and the broadcast address.

**Worked example.** 192.168.1.0/26: 6 device bits, 64 addresses, 62 usable. Blocks start at 0, 64, 128, 192. The address 192.168.1.100 is in block 64: network .64, broadcast .127.

**Private addresses:** 10.x.x.x, 172.16–31.x.x, 192.168.x.x. **NAT** lets many of them share one public address.

**IPv6:** 128 bits, written in hexadecimal. A simpler header, no broadcast.

**Transport:**

- **TCP:** careful. Connection first (**3-way handshake**: SYN, SYN-ACK, ACK), in order, resends lost data. For web, email, files.
- **UDP:** quick, no promise. For live video, games, DNS. Header 8 bytes; TCP's is at least 20.

**Helpers:** **ARP** (IP to MAC), **DHCP** (gives you an IP address), **ICMP** (error messages, ping), **DNS** (names to IP).

**Application:** HTTP 80, HTTPS 443, FTP 20 and 21, SSH 22, Telnet 23, SMTP 25 (send mail), DNS 53, POP3 110, IMAP 143.

**Exam tip.** SMTP pushes mail out. POP3 and IMAP bring it in; IMAP keeps it on the server.

**Quick check.** How many usable hosts are in a /28?

<details>
<summary>Show the answer</summary>

2⁴ − 2 = 14.

</details>

### The IPv4 header

| Field | Bits | Use |
|---|---|---|
| Version | 4 | 4 |
| Header length | 4 | In units of 4 bytes; 5 to 15 |
| Service type | 8 | Priority |
| Total length | 16 | Up to 65,535 bytes |
| Identification, flags, offset | 16 + 3 + 13 | Fragments |
| Time to live | 8 | Falls by 1 at each router; at 0 the packet is dropped |
| Protocol | 8 | TCP 6, UDP 17, ICMP 1 |
| Header checksum | 16 | Checks the header only |
| Source, destination | 32 + 32 | Addresses |

The header has 20 to 60 bytes. The TTL stops packets from travelling for ever.

### Reading IPv4 header numbers, worked

Header begins 45 00 02 58 … 40 06 …

- 4 = IPv4. 5 = header of 5 × 4 = **20 bytes**.
- 0258 in hex = **600** bytes in all, so 580 bytes of data. Efficiency = 580/600 = 96.7%.
- 40 in hex = 64: it may pass at most **64** more routers.
- 06 = **TCP** (17 = UDP, 1 = ICMP, 2 = IGMP).

**MTU:** the largest packet a link carries. If the **DF** ("do not fragment") bit is 1 and the packet is too large, the router drops it and sends an ICMP message.

**What may change on the way?** TTL, checksum (because the TTL changed), fragment fields. The source and destination stay, without NAT.

**Special addresses:** 127.x.x.x is the **loopback**: your own machine. **IGMP** manages multicast groups. ICMP reports to the **sender**, not the receiver. IP itself is **unreliable** and connectionless.

**Class B with mask 255.255.240.0:** 12 host bits, so 4094 hosts.

### Fragmentation, worked

A packet of 4000 bytes (20 header + 3980 data) must cross a link that allows 1500.

| Piece | Data | Offset (÷ 8) | More pieces? |
|---|---|---|---|
| 1 | 1480 | 0 | Yes |
| 2 | 1480 | 185 | Yes |
| 3 | 1020 | 370 | No |

The data of each piece except the last must be a multiple of 8. In IPv4 only the final receiver joins them.

### Binary addresses and largest sizes

**Worked example.** 11000000 10101000 00000101 00001010 = 192.168.5.10. Turn each group of 8 separately.

**MAC address:** 48 bits in every kind of Ethernet, Gigabit too.

An IP packet holds at most 65,535 bytes. Minus 20 (IP) and 20 (TCP) leaves **65,495** bytes of TCP data in one segment. The application itself may hand TCP any amount; TCP cuts it into segments.

### How much of IPv4 has each class?

| Class | First bits | Share of all addresses |
|---|---|---|
| A | 0 | 50% |
| B | 10 | 25% |
| C | 110 | 12.5% |
| D | 1110 | 6.25% |
| E | 1111 | 6.25% |

Each further fixed bit halves the share. Class A has few networks, but they are huge.

**Kinds of delivery:** **unicast** (one receiver), **multicast** (a group), **broadcast** (all in the network), **anycast** (the nearest of a group).

### Subnetting, worked

**Worked example.** Divide 200.10.20.0/24 into 4 equal subnets. 4 = 2², so borrow 2 bits: /26. Mask 255.255.255.192. Each has 64 addresses and 62 usable.

| Subnet | Usable | Broadcast |
|---|---|---|
| .0 | .1 to .62 | .63 |
| .64 | .65 to .126 | .127 |
| .128 | .129 to .190 | .191 |
| .192 | .193 to .254 | .255 |

**Worked example.** Which network is 172.16.45.14/20 in? The mask is 255.255.240.0. 45 AND 240 = 32. Network **172.16.32.0**, broadcast 172.16.47.255.

**Supernetting** joins blocks: four /24 blocks starting at a multiple of 4 make one /22. Routers use the **longest matching prefix**.

### Longest prefix match

A router chooses the matching line with the **longest** mask.

**Worked example.** Lines: 10.1.0.0/16 → R1, 10.1.8.0/21 → R2, otherwise R3. Packet to 10.1.9.5: it fits /16, and also /21 (10.1.8.0 to 10.1.15.255). It goes to **R2**.

**Which subnet mask?** = Need 200 subnets from a class B: 8 bits (256): mask 255.255.255.0.

**Two hosts, each with its own mask,** may disagree about being in the same network. Test with **each** mask.

### IPv6

Its header has a fixed 40 bytes: version, traffic class, flow label, payload length, next header, hop limit and two 128-bit addresses.

| | IPv4 | IPv6 |
|---|---|---|
| Address | 32 bits | 128 bits |
| Header checksum | Yes | No |
| Routers may fragment | Yes | No, only the sender |
| Broadcast | Yes | No; multicast and anycast |

**Shortening:** drop leading zeros, and replace one run of zero groups with ::. Example: 2001:0db8:0000:0000:0000:0000:0000:0001 becomes 2001:db8::1.

**Moving over:** dual stack, tunnelling, translation.

### ARP, ICMP and delivery

**ARP** asks everyone on the LAN, "Who has 192.168.1.5?". The owner answers with its MAC address, which is stored for a while. The question is a broadcast and the answer goes to one.

```mermaid
flowchart TD
  A["I know the IP address"] -->|"ARP asks all"| B["Owner answers with its MAC address"]
  C["I know my MAC address"] -->|"DHCP"| D["Server gives an IP address"]
```

**Direct delivery:** the receiver is on my network, so send straight to it. **Indirect:** it is not, so send to the **router**: the router's MAC, but the final IP address.

**ICMP** reports problems: destination unreachable, time exceeded, echo (ping). **traceroute** uses growing TTLs to find each router.

### UDP and TCP segments

**UDP header (8 bytes):** source port, destination port, length, checksum.

**TCP header (20 to 60 bytes):** ports, sequence number, acknowledgement number, flags (SYN, ACK, FIN, RST, PSH, URG), window, checksum. Numbers count **bytes**, not segments.

```mermaid
sequenceDiagram
  Client->>Server: SYN, seq = 100
  Server->>Client: SYN + ACK, seq = 300, ack = 101
  Client->>Server: ACK, seq = 101, ack = 301
```

Closing takes four steps: FIN, ACK, FIN, ACK.

### TCP flow, error and congestion control

**Flow control:** the receiver tells how much room it has (**window**). **Error control:** checksum, acknowledgements, timers; three repeated ACKs mean a loss (**fast retransmit**).

```mermaid
flowchart TD
  N0["Slow start: window doubles"] --> N1
  N1["Threshold: grows by 1 each round"] --> N2
  N2["Loss seen"] --> N3
  N3["Cut the window"] --> N4
  N4["Grow again"]
```

**Congestion, worked.** Threshold 8, start 1:

| Round | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Window | 1 | 2 | 4 | 8 | 9 | 10 |

Doubling up to 8, then +1. **If a timer ends** at window 10: threshold = 5 and the window goes back to 1. **If three repeated ACKs come** (Reno): threshold = 5 and it continues from 5.

**Silly window syndrome:** sending tiny pieces. **Nagle** (sender) and **Clark** (receiver) cure it.

### When a TCP partner disappears

The server crashes and starts again. It knows nothing about the old connection.

- **The client sends something:** the server answers with **RST**, and the client learns that the connection is gone.
- **The client only waits:** nothing arrives, so it may wait for ever.

The **keepalive timer** solves the second case: after a long silence TCP sends a small test message. With no answer after several tries, the connection is closed.

### SCTP

**Stream Control Transmission Protocol** takes good points of both: reliable like TCP, keeps message borders like UDP.

| | UDP | TCP | SCTP |
|---|---|---|---|
| Unit | Message | Bytes | Message (chunks) |
| Reliable | No | Yes | Yes |
| Streams in one connection | | One | Many |
| Several addresses (multihoming) | No | No | Yes |
| Start | None | 3 steps | 4 steps with a cookie, which resists SYN floods |

A loss in one stream does not hold up the others. It is used in telephone signalling.

### DHCP step by step, and booting

```mermaid
sequenceDiagram
  New PC->>Everyone: DISCOVER (from 0.0.0.0)
  DHCP server->>New PC: OFFER 192.168.1.20
  New PC->>Everyone: REQUEST that one
  DHCP server->>New PC: ACK, yours for 24 hours
```

Remember **DORA**. A computer with no address yet writes **0.0.0.0** ("this host"). **255.255.255.255** means everyone on this network. Older helpers: **RARP** (MAC to IP) and **BOOTP** (fixed list).

### DNS

Names are a tree: root → .com → example → www.

```mermaid
sequenceDiagram
  You->>Local DNS: www.example.com?
  Local DNS->>Root: ask
  Root->>Local DNS: ask .com
  Local DNS->>.com server: ask
  .com server->>Local DNS: ask example.com
  Local DNS->>example.com server: ask
  example.com server->>Local DNS: 93.184.x.x
  Local DNS->>You: the address
```

**Recursive:** "find it for me". **Iterative:** "tell me whom to ask next". Records: **A** (name to IPv4), **AAAA** (IPv6), **MX** (mail), **CNAME** (other name), **PTR** (address to name). DNS mostly uses UDP port 53.

### WWW: URL and HTTP

**URL parts:** https://www.example.com:443/shop/item?id=5#price: protocol, host, port, path, query, fragment.

HTTP is **stateless**: it forgets you after each request, so cookies help. **Methods:** GET, POST, PUT, DELETE. **Codes:** 200 OK, 301 moved, 404 not found, 500 server error. **Persistent** connections (HTTP/1.1) reuse one TCP connection for many files.

**Worked example.** A page with 10 pictures and a round trip of 100 ms, ignoring sending time. Without reuse: 11 files × 2 round trips = 2.2 s. With one reused connection: 1 + 11 = 12 round trips = 1.2 s.

### E-mail, TELNET and FTP

```mermaid
flowchart LR
  A[Asha's app] -->|SMTP| B[Her mail server] -->|SMTP| C[Ravi's mail server] -->|POP3 or IMAP| D[Ravi's app]
```

**MIME** lets text-only mail carry pictures and Hindi.

| | POP3 | IMAP |
|---|---|---|
| Mail stays on the server | Usually not | Yes |
| Folders, many devices | No | Yes |

**TELNET** (port 23) logs in to a far computer but sends everything openly. Use **SSH** (22). **FTP** uses two connections: 21 for commands and 20 for data (active mode). It also sends passwords openly; SFTP is safe.

### SMTP reply codes, and a DNS question in order

```mermaid
flowchart TD
  N0["Browser cache"] --> N1
  N1["Local DNS server"] --> N2
  N2["Root server"] --> N3
  N3["TLD server: .com"] --> N4
  N4["Authoritative server"] --> N5
  N5["IP address"]
```

| First digit | Means | Example |
|---|---|---|
| 2 | Success | 220 ready, 250 done, 221 closing, 214 help |
| 3 | Go on | 354 send the text |
| 4 | Problem now, try later | 421 not available, 450 mailbox busy |
| 5 | Permanent failure | 550 no such mailbox, 554 transaction failed |

**DNS order:** your local server looks in its memory → root server → TLD server (.com) → the server that owns the name.

**If a TCP server crashes and restarts,** it has forgotten the connection. When old data arrives it answers with **RST** (reset).

### DHCP, mail access, sockets and names

**DHCP, new address:** Discover → Offer → Request → Acknowledge (DORA). **Renewal:** at half of the lease time the client sends a Request; the server acknowledges.

**POP3** has a delete mode and a keep mode. **IMAP** leaves mail on the server with folders. **MIME** lets mail carry pictures and sound. **SMTP** pushes mail.

| Socket call | Does |
|---|---|
| SOCKET | Makes an end point |
| BIND | Gives it an address |
| LISTEN | Ready for callers, sets the queue length |
| ACCEPT | Waits until a caller arrives |
| CONNECT | Calls the server |

**ICANN:** Internet Corporation for Assigned Names and Numbers.

**MAC address:** if the first byte is odd, it is a **group** (multicast) address. Example: 4B:… : B = 1011, last bit 1: group. FF:FF:FF:FF:FF:FF is broadcast.

**UDP header in hex:** source port, destination port, length, checksum: 4 hex digits each. Example: 0035…: port 53.

## Examples

### Subnet of an IPv4 address

Block size = 256 − the mask number that is not 255. The network is the start of the block and the broadcast is its end.

**1.** For 172.154.92.90/20, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.240.0**
- The third number moves in blocks of 256 − 240 = 16. 92 is in the block 80 to 95.
- Network: **172.154.80.0**
- Broadcast: **172.154.95.255**
- Hosts: 2¹² − 2 = **4,094**

</details>

**2.** For 150.156.2.20/19, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.224.0**
- The third number moves in blocks of 256 − 224 = 32. 2 is in the block 0 to 31.
- Network: **150.156.0.0**
- Broadcast: **150.156.31.255**
- Hosts: 2¹³ − 2 = **8,190**

</details>

**3.** For 172.240.213.163/28, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.255.240**
- The fourth number moves in blocks of 256 − 240 = 16. 163 is in the block 160 to 175.
- Network: **172.240.213.160**
- Broadcast: **172.240.213.175**
- Hosts: 2⁴ − 2 = **14**

</details>

**4.** For 192.150.80.126/18, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.192.0**
- The third number moves in blocks of 256 − 192 = 64. 80 is in the block 64 to 127.
- Network: **192.150.64.0**
- Broadcast: **192.150.127.255**
- Hosts: 2¹⁴ − 2 = **16,382**

</details>

**5.** For 200.73.25.72/19, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.224.0**
- The third number moves in blocks of 256 − 224 = 32. 25 is in the block 0 to 31.
- Network: **200.73.0.0**
- Broadcast: **200.73.31.255**
- Hosts: 2¹³ − 2 = **8,190**

</details>

**6.** For 150.219.14.229/28, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.255.240**
- The fourth number moves in blocks of 256 − 240 = 16. 229 is in the block 224 to 239.
- Network: **150.219.14.224**
- Broadcast: **150.219.14.239**
- Hosts: 2⁴ − 2 = **14**

</details>

**7.** For 172.82.32.15/26, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.255.192**
- The fourth number moves in blocks of 256 − 192 = 64. 15 is in the block 0 to 63.
- Network: **172.82.32.0**
- Broadcast: **172.82.32.63**
- Hosts: 2⁶ − 2 = **62**

</details>

**8.** For 150.44.192.120/23, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.254.0**
- The third number moves in blocks of 256 − 254 = 2. 192 is in the block 192 to 193.
- Network: **150.44.192.0**
- Broadcast: **150.44.193.255**
- Hosts: 2⁹ − 2 = **510**

</details>

**9.** For 150.17.246.51/27, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.255.224**
- The fourth number moves in blocks of 256 − 224 = 32. 51 is in the block 32 to 63.
- Network: **150.17.246.32**
- Broadcast: **150.17.246.63**
- Hosts: 2⁵ − 2 = **30**

</details>

**10.** For 10.190.216.196/26, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.255.192**
- The fourth number moves in blocks of 256 − 192 = 64. 196 is in the block 192 to 255.
- Network: **10.190.216.192**
- Broadcast: **10.190.216.255**
- Hosts: 2⁶ − 2 = **62**

</details>

**11.** For 10.218.124.189/20, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.240.0**
- The third number moves in blocks of 256 − 240 = 16. 124 is in the block 112 to 127.
- Network: **10.218.112.0**
- Broadcast: **10.218.127.255**
- Hosts: 2¹² − 2 = **4,094**

</details>

**12.** For 200.120.207.155/22, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.252.0**
- The third number moves in blocks of 256 − 252 = 4. 207 is in the block 204 to 207.
- Network: **200.120.204.0**
- Broadcast: **200.120.207.255**
- Hosts: 2¹⁰ − 2 = **1,022**

</details>

**13.** For 150.139.234.136/27, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.255.224**
- The fourth number moves in blocks of 256 − 224 = 32. 136 is in the block 128 to 159.
- Network: **150.139.234.128**
- Broadcast: **150.139.234.159**
- Hosts: 2⁵ − 2 = **30**

</details>

**14.** For 192.189.36.26/26, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.255.192**
- The fourth number moves in blocks of 256 − 192 = 64. 26 is in the block 0 to 63.
- Network: **192.189.36.0**
- Broadcast: **192.189.36.63**
- Hosts: 2⁶ − 2 = **62**

</details>

**15.** For 200.133.94.117/17, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.128.0**
- The third number moves in blocks of 256 − 128 = 128. 94 is in the block 0 to 127.
- Network: **200.133.0.0**
- Broadcast: **200.133.127.255**
- Hosts: 2¹⁵ − 2 = **32,766**

</details>

**16.** For 172.230.176.164/26, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.255.192**
- The fourth number moves in blocks of 256 − 192 = 64. 164 is in the block 128 to 191.
- Network: **172.230.176.128**
- Broadcast: **172.230.176.191**
- Hosts: 2⁶ − 2 = **62**

</details>

**17.** For 172.149.57.131/23, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.254.0**
- The third number moves in blocks of 256 − 254 = 2. 57 is in the block 56 to 57.
- Network: **172.149.56.0**
- Broadcast: **172.149.57.255**
- Hosts: 2⁹ − 2 = **510**

</details>

**18.** For 150.184.163.240/20, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.240.0**
- The third number moves in blocks of 256 − 240 = 16. 163 is in the block 160 to 175.
- Network: **150.184.160.0**
- Broadcast: **150.184.175.255**
- Hosts: 2¹² − 2 = **4,094**

</details>

**19.** For 200.11.62.62/26, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.255.192**
- The fourth number moves in blocks of 256 − 192 = 64. 62 is in the block 0 to 63.
- Network: **200.11.62.0**
- Broadcast: **200.11.62.63**
- Hosts: 2⁶ − 2 = **62**

</details>

**20.** For 172.97.39.120/25, find the mask, network address, broadcast address and number of usable hosts.

<details><summary>Show the working</summary>

- Mask: **255.255.255.128**
- The fourth number moves in blocks of 256 − 128 = 128. 120 is in the block 0 to 127.
- Network: **172.97.39.0**
- Broadcast: **172.97.39.127**
- Hosts: 2⁷ − 2 = **126**

</details>

### Planning subnets, and address classes

Borrowed bits give subnets. The bits left over give hosts, and 2 of them are lost.

**1.** Which class is 117.126.89.121?

<details><summary>Show the working</summary>

- First number: A 1–126, B 128–191, C 192–223, D 224–239, E 240–255. 127 is for loopback.
- 117: **class A**

</details>

**2.** A subnet must hold 698 hosts. What is the smallest size, and its prefix?

<details><summary>Show the working</summary>

- We need 2ʰ − 2 ≥ 698. 2¹⁰ − 2 = 1022 is enough.
- 32 − 10 = **/22**, with 1022 usable hosts

</details>

**3.** Divide 172.16.0.0/16 into at least 7 equal subnets. Give the new prefix and the usable hosts in each.

<details><summary>Show the working</summary>

- 2³ = 8 ≥ 7, so borrow 3 bits
- New prefix: 16 + 3 = **/19**
- Hosts: 2¹³ − 2 = **8,190**

</details>

**4.** A subnet must hold 149 hosts. What is the smallest size, and its prefix?

<details><summary>Show the working</summary>

- We need 2ʰ − 2 ≥ 149. 2⁸ − 2 = 254 is enough.
- 32 − 8 = **/24**, with 254 usable hosts

</details>

**5.** Divide 172.16.0.0/16 into at least 26 equal subnets. Give the new prefix and the usable hosts in each.

<details><summary>Show the working</summary>

- 2⁵ = 32 ≥ 26, so borrow 5 bits
- New prefix: 16 + 5 = **/21**
- Hosts: 2¹¹ − 2 = **2,046**

</details>

**6.** Divide 172.16.0.0/16 into at least 53 equal subnets. Give the new prefix and the usable hosts in each.

<details><summary>Show the working</summary>

- 2⁶ = 64 ≥ 53, so borrow 6 bits
- New prefix: 16 + 6 = **/22**
- Hosts: 2¹⁰ − 2 = **1,022**

</details>

**7.** Divide 172.16.0.0/16 into at least 35 equal subnets. Give the new prefix and the usable hosts in each.

<details><summary>Show the working</summary>

- 2⁶ = 64 ≥ 35, so borrow 6 bits
- New prefix: 16 + 6 = **/22**
- Hosts: 2¹⁰ − 2 = **1,022**

</details>

**8.** Which class is 17.154.89.63?

<details><summary>Show the working</summary>

- First number: A 1–126, B 128–191, C 192–223, D 224–239, E 240–255. 127 is for loopback.
- 17: **class A**

</details>

**9.** A subnet must hold 255 hosts. What is the smallest size, and its prefix?

<details><summary>Show the working</summary>

- We need 2ʰ − 2 ≥ 255. 2⁹ − 2 = 510 is enough.
- 32 − 9 = **/23**, with 510 usable hosts

</details>

**10.** A subnet must hold 792 hosts. What is the smallest size, and its prefix?

<details><summary>Show the working</summary>

- We need 2ʰ − 2 ≥ 792. 2¹⁰ − 2 = 1022 is enough.
- 32 − 10 = **/22**, with 1022 usable hosts

</details>

**11.** Divide 192.168.1.0/24 into at least 37 equal subnets. Give the new prefix and the usable hosts in each.

<details><summary>Show the working</summary>

- 2⁶ = 64 ≥ 37, so borrow 6 bits
- New prefix: 24 + 6 = **/30**
- Hosts: 2² − 2 = **2**

</details>

**12.** Which class is 164.99.78.106?

<details><summary>Show the working</summary>

- First number: A 1–126, B 128–191, C 192–223, D 224–239, E 240–255. 127 is for loopback.
- 164: **class B**

</details>

**13.** A subnet must hold 585 hosts. What is the smallest size, and its prefix?

<details><summary>Show the working</summary>

- We need 2ʰ − 2 ≥ 585. 2¹⁰ − 2 = 1022 is enough.
- 32 − 10 = **/22**, with 1022 usable hosts

</details>

**14.** Which class is 196.46.93.128?

<details><summary>Show the working</summary>

- First number: A 1–126, B 128–191, C 192–223, D 224–239, E 240–255. 127 is for loopback.
- 196: **class C**

</details>

**15.** Which class is 84.230.210.105?

<details><summary>Show the working</summary>

- First number: A 1–126, B 128–191, C 192–223, D 224–239, E 240–255. 127 is for loopback.
- 84: **class A**

</details>

**16.** A subnet must hold 863 hosts. What is the smallest size, and its prefix?

<details><summary>Show the working</summary>

- We need 2ʰ − 2 ≥ 863. 2¹⁰ − 2 = 1022 is enough.
- 32 − 10 = **/22**, with 1022 usable hosts

</details>

**17.** A subnet must hold 730 hosts. What is the smallest size, and its prefix?

<details><summary>Show the working</summary>

- We need 2ʰ − 2 ≥ 730. 2¹⁰ − 2 = 1022 is enough.
- 32 − 10 = **/22**, with 1022 usable hosts

</details>

**18.** Divide 192.168.1.0/24 into at least 33 equal subnets. Give the new prefix and the usable hosts in each.

<details><summary>Show the working</summary>

- 2⁶ = 64 ≥ 33, so borrow 6 bits
- New prefix: 24 + 6 = **/30**
- Hosts: 2² − 2 = **2**

</details>

**19.** Which class is 201.15.38.198?

<details><summary>Show the working</summary>

- First number: A 1–126, B 128–191, C 192–223, D 224–239, E 240–255. 127 is for loopback.
- 201: **class C**

</details>

**20.** A subnet must hold 753 hosts. What is the smallest size, and its prefix?

<details><summary>Show the working</summary>

- We need 2ʰ − 2 ≥ 753. 2¹⁰ − 2 = 1022 is enough.
- 32 − 10 = **/22**, with 1022 usable hosts

</details>

### IPv4 fragmentation

Each fragment has its own 20-byte header. The offset is counted in units of 8 bytes.

**1.** An IPv4 packet of 1,720 bytes (20-byte header) goes over a link with an MTU of 576 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 1,700 bytes. Space for data = 576 − 20 = 556, cut to 552 so that it divides by 8
- Fragment 1: 552 bytes of data, offset 0, more fragments = 1
- Fragment 2: 552 bytes of data, offset 69, more fragments = 1
- Fragment 3: 552 bytes of data, offset 138, more fragments = 1
- Fragment 4: 44 bytes of data, offset 207, more fragments = 0
- **4 fragments**

</details>

**2.** An IPv4 packet of 5,220 bytes (20-byte header) goes over a link with an MTU of 576 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 5,200 bytes. Space for data = 576 − 20 = 556, cut to 552 so that it divides by 8
- Fragment 1: 552 bytes of data, offset 0, more fragments = 1
- Fragment 2: 552 bytes of data, offset 69, more fragments = 1
- Fragment 3: 552 bytes of data, offset 138, more fragments = 1
- Fragment 4: 552 bytes of data, offset 207, more fragments = 1
- Fragment 5: 552 bytes of data, offset 276, more fragments = 1
- Fragment 6: 552 bytes of data, offset 345, more fragments = 1
- Fragment 7: 552 bytes of data, offset 414, more fragments = 1
- Fragment 8: 552 bytes of data, offset 483, more fragments = 1
- Fragment 9: 552 bytes of data, offset 552, more fragments = 1
- Fragment 10: 232 bytes of data, offset 621, more fragments = 0
- **10 fragments**

</details>

**3.** An IPv4 packet of 2,120 bytes (20-byte header) goes over a link with an MTU of 620 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 2,100 bytes. Space for data = 620 − 20 = 600, which divides by 8
- Fragment 1: 600 bytes of data, offset 0, more fragments = 1
- Fragment 2: 600 bytes of data, offset 75, more fragments = 1
- Fragment 3: 600 bytes of data, offset 150, more fragments = 1
- Fragment 4: 300 bytes of data, offset 225, more fragments = 0
- **4 fragments**

</details>

**4.** An IPv4 packet of 1,620 bytes (20-byte header) goes over a link with an MTU of 1,020 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 1,600 bytes. Space for data = 1020 − 20 = 1000, which divides by 8
- Fragment 1: 1000 bytes of data, offset 0, more fragments = 1
- Fragment 2: 600 bytes of data, offset 125, more fragments = 0
- **2 fragments**

</details>

**5.** An IPv4 packet of 2,720 bytes (20-byte header) goes over a link with an MTU of 1,500 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 2,700 bytes. Space for data = 1500 − 20 = 1480, which divides by 8
- Fragment 1: 1480 bytes of data, offset 0, more fragments = 1
- Fragment 2: 1220 bytes of data, offset 185, more fragments = 0
- **2 fragments**

</details>

**6.** An IPv4 packet of 2,920 bytes (20-byte header) goes over a link with an MTU of 1,020 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 2,900 bytes. Space for data = 1020 − 20 = 1000, which divides by 8
- Fragment 1: 1000 bytes of data, offset 0, more fragments = 1
- Fragment 2: 1000 bytes of data, offset 125, more fragments = 1
- Fragment 3: 900 bytes of data, offset 250, more fragments = 0
- **3 fragments**

</details>

**7.** An IPv4 packet of 5,820 bytes (20-byte header) goes over a link with an MTU of 1,000 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 5,800 bytes. Space for data = 1000 − 20 = 980, cut to 976 so that it divides by 8
- Fragment 1: 976 bytes of data, offset 0, more fragments = 1
- Fragment 2: 976 bytes of data, offset 122, more fragments = 1
- Fragment 3: 976 bytes of data, offset 244, more fragments = 1
- Fragment 4: 976 bytes of data, offset 366, more fragments = 1
- Fragment 5: 976 bytes of data, offset 488, more fragments = 1
- Fragment 6: 920 bytes of data, offset 610, more fragments = 0
- **6 fragments**

</details>

**8.** An IPv4 packet of 3,420 bytes (20-byte header) goes over a link with an MTU of 1,500 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 3,400 bytes. Space for data = 1500 − 20 = 1480, which divides by 8
- Fragment 1: 1480 bytes of data, offset 0, more fragments = 1
- Fragment 2: 1480 bytes of data, offset 185, more fragments = 1
- Fragment 3: 440 bytes of data, offset 370, more fragments = 0
- **3 fragments**

</details>

**9.** An IPv4 packet of 1,820 bytes (20-byte header) goes over a link with an MTU of 1,020 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 1,800 bytes. Space for data = 1020 − 20 = 1000, which divides by 8
- Fragment 1: 1000 bytes of data, offset 0, more fragments = 1
- Fragment 2: 800 bytes of data, offset 125, more fragments = 0
- **2 fragments**

</details>

**10.** An IPv4 packet of 3,320 bytes (20-byte header) goes over a link with an MTU of 576 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 3,300 bytes. Space for data = 576 − 20 = 556, cut to 552 so that it divides by 8
- Fragment 1: 552 bytes of data, offset 0, more fragments = 1
- Fragment 2: 552 bytes of data, offset 69, more fragments = 1
- Fragment 3: 552 bytes of data, offset 138, more fragments = 1
- Fragment 4: 552 bytes of data, offset 207, more fragments = 1
- Fragment 5: 552 bytes of data, offset 276, more fragments = 1
- Fragment 6: 540 bytes of data, offset 345, more fragments = 0
- **6 fragments**

</details>

**11.** An IPv4 packet of 2,220 bytes (20-byte header) goes over a link with an MTU of 1,500 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 2,200 bytes. Space for data = 1500 − 20 = 1480, which divides by 8
- Fragment 1: 1480 bytes of data, offset 0, more fragments = 1
- Fragment 2: 720 bytes of data, offset 185, more fragments = 0
- **2 fragments**

</details>

**12.** An IPv4 packet of 5,220 bytes (20-byte header) goes over a link with an MTU of 1,020 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 5,200 bytes. Space for data = 1020 − 20 = 1000, which divides by 8
- Fragment 1: 1000 bytes of data, offset 0, more fragments = 1
- Fragment 2: 1000 bytes of data, offset 125, more fragments = 1
- Fragment 3: 1000 bytes of data, offset 250, more fragments = 1
- Fragment 4: 1000 bytes of data, offset 375, more fragments = 1
- Fragment 5: 1000 bytes of data, offset 500, more fragments = 1
- Fragment 6: 200 bytes of data, offset 625, more fragments = 0
- **6 fragments**

</details>

**13.** An IPv4 packet of 3,720 bytes (20-byte header) goes over a link with an MTU of 620 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 3,700 bytes. Space for data = 620 − 20 = 600, which divides by 8
- Fragment 1: 600 bytes of data, offset 0, more fragments = 1
- Fragment 2: 600 bytes of data, offset 75, more fragments = 1
- Fragment 3: 600 bytes of data, offset 150, more fragments = 1
- Fragment 4: 600 bytes of data, offset 225, more fragments = 1
- Fragment 5: 600 bytes of data, offset 300, more fragments = 1
- Fragment 6: 600 bytes of data, offset 375, more fragments = 1
- Fragment 7: 100 bytes of data, offset 450, more fragments = 0
- **7 fragments**

</details>

**14.** An IPv4 packet of 4,520 bytes (20-byte header) goes over a link with an MTU of 820 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 4,500 bytes. Space for data = 820 − 20 = 800, which divides by 8
- Fragment 1: 800 bytes of data, offset 0, more fragments = 1
- Fragment 2: 800 bytes of data, offset 100, more fragments = 1
- Fragment 3: 800 bytes of data, offset 200, more fragments = 1
- Fragment 4: 800 bytes of data, offset 300, more fragments = 1
- Fragment 5: 800 bytes of data, offset 400, more fragments = 1
- Fragment 6: 500 bytes of data, offset 500, more fragments = 0
- **6 fragments**

</details>

**15.** An IPv4 packet of 5,320 bytes (20-byte header) goes over a link with an MTU of 1,000 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 5,300 bytes. Space for data = 1000 − 20 = 980, cut to 976 so that it divides by 8
- Fragment 1: 976 bytes of data, offset 0, more fragments = 1
- Fragment 2: 976 bytes of data, offset 122, more fragments = 1
- Fragment 3: 976 bytes of data, offset 244, more fragments = 1
- Fragment 4: 976 bytes of data, offset 366, more fragments = 1
- Fragment 5: 976 bytes of data, offset 488, more fragments = 1
- Fragment 6: 420 bytes of data, offset 610, more fragments = 0
- **6 fragments**

</details>

**16.** An IPv4 packet of 3,820 bytes (20-byte header) goes over a link with an MTU of 1,500 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 3,800 bytes. Space for data = 1500 − 20 = 1480, which divides by 8
- Fragment 1: 1480 bytes of data, offset 0, more fragments = 1
- Fragment 2: 1480 bytes of data, offset 185, more fragments = 1
- Fragment 3: 840 bytes of data, offset 370, more fragments = 0
- **3 fragments**

</details>

**17.** An IPv4 packet of 5,920 bytes (20-byte header) goes over a link with an MTU of 1,020 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 5,900 bytes. Space for data = 1020 − 20 = 1000, which divides by 8
- Fragment 1: 1000 bytes of data, offset 0, more fragments = 1
- Fragment 2: 1000 bytes of data, offset 125, more fragments = 1
- Fragment 3: 1000 bytes of data, offset 250, more fragments = 1
- Fragment 4: 1000 bytes of data, offset 375, more fragments = 1
- Fragment 5: 1000 bytes of data, offset 500, more fragments = 1
- Fragment 6: 900 bytes of data, offset 625, more fragments = 0
- **6 fragments**

</details>

**18.** An IPv4 packet of 2,220 bytes (20-byte header) goes over a link with an MTU of 576 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 2,200 bytes. Space for data = 576 − 20 = 556, cut to 552 so that it divides by 8
- Fragment 1: 552 bytes of data, offset 0, more fragments = 1
- Fragment 2: 552 bytes of data, offset 69, more fragments = 1
- Fragment 3: 552 bytes of data, offset 138, more fragments = 1
- Fragment 4: 544 bytes of data, offset 207, more fragments = 0
- **4 fragments**

</details>

**19.** An IPv4 packet of 2,220 bytes (20-byte header) goes over a link with an MTU of 1,020 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 2,200 bytes. Space for data = 1020 − 20 = 1000, which divides by 8
- Fragment 1: 1000 bytes of data, offset 0, more fragments = 1
- Fragment 2: 1000 bytes of data, offset 125, more fragments = 1
- Fragment 3: 200 bytes of data, offset 250, more fragments = 0
- **3 fragments**

</details>

**20.** An IPv4 packet of 5,420 bytes (20-byte header) goes over a link with an MTU of 620 bytes. Show the fragments.

<details><summary>Show the working</summary>

- Data = 5,400 bytes. Space for data = 620 − 20 = 600, which divides by 8
- Fragment 1: 600 bytes of data, offset 0, more fragments = 1
- Fragment 2: 600 bytes of data, offset 75, more fragments = 1
- Fragment 3: 600 bytes of data, offset 150, more fragments = 1
- Fragment 4: 600 bytes of data, offset 225, more fragments = 1
- Fragment 5: 600 bytes of data, offset 300, more fragments = 1
- Fragment 6: 600 bytes of data, offset 375, more fragments = 1
- Fragment 7: 600 bytes of data, offset 450, more fragments = 1
- Fragment 8: 600 bytes of data, offset 525, more fragments = 1
- Fragment 9: 600 bytes of data, offset 600, more fragments = 0
- **9 fragments**

</details>

## Remember

### IPv4 addresses

**Start here.** An IP address is like a phone number with an area code. The first part names the *network*, the rest the *host*. The mask says where the cut is.

| Class | First byte | Default mask | Hosts per network |
|---|---|---|---|
| A | 0–127 (usable 1–126) | /8 | 2²⁴ − 2 |
| B | 128–191 | /16 | 65,534 |
| C | 192–223 | /24 | 254 |
| D | 224–239 | Multicast | – |
| E | 240–255 | Reserved | – |

**Special:** 127.x.x.x loopback; 0.0.0.0 "this host"; 255.255.255.255 local broadcast; 169.254.x.x automatic. **Private:** 10/8, 172.16/12, 192.168/16.

**Classless (CIDR)** allows any cut. /n leaves 2^(32 − n) addresses, 2 of them not for hosts.

**Worked example: 192.168.10.75/27**

1. Block size 2⁵ = 32. The blocks start at 0, 32, **64**, 96.
2. Network **192.168.10.64**, broadcast **.95**, hosts **.65 to .94** (30).
3. Mask 255.255.255.**224**.

**Subnetting.** 200.1.1.0/24 into 6 equal subnets: 3 bits, 8 subnets of /27, 30 hosts each.

**Supernetting.** 200.1.4.0/24 to 200.1.7.0/24 join to **200.1.4.0/22**. The number of blocks must be a power of 2, and the first must be divisible by it.

**Longest prefix match.** If a router has 10.0.0.0/8 and 10.1.0.0/16, then 10.1.2.3 follows the **/16**.

**NAT** lets many private hosts share one public address, using port numbers.

### IPv4 datagram

| Field | Bits | Note |
|---|---|---|
| Version, HLEN | 4, 4 | HLEN in 4-byte words: 5 to 15, so 20 to 60 bytes |
| Service type | 8 | Priority |
| Total length | 16 | At most 65,535 bytes |
| Identification, flags, offset | 16, 3, 13 | Fragmentation |
| **TTL** | 8 | Minus 1 at each router; 0 = dropped |
| Protocol | 8 | 1 ICMP, **6 TCP**, **17 UDP** |
| Header checksum | 16 | Header **only**; new at each router |
| Source, destination | 32, 32 | – |

#### Fragmentation

**Worked example.** 4,000-byte datagram (20 header + 3,980 data), MTU 1,500. Data per fragment ≤ 1,480, which is divisible by 8.

| Fragment | Data | Offset (÷ 8) | MF | Total length |
|---|---|---|---|---|
| 1 | 0–1479 | 0 | 1 | 1,500 |
| 2 | 1480–2959 | 185 | 1 | 1,500 |
| 3 | 2960–3979 | 370 | **0** | **1,040** |

Only the **destination** puts them together. The DF flag forbids fragmentation.

### IPv6

| | IPv4 | IPv6 |
|---|---|---|
| Address | 32 bits | **128 bits** |
| Header | 20 to 60 bytes | **40 fixed**, plus extension headers |
| Checksum | Yes | **No** |
| Fragments made by | Routers and source | **Source only** |
| Broadcast | Yes | No: multicast, anycast |
| Set-up | DHCP or by hand | Can configure itself |

2001:0db8:0000:0000:0000:0000:0000:0001 = **2001:db8::1**. `::` may appear only once. Moving over: dual stack, tunnelling, translation.

### Helpers and delivery

| Protocol | Job |
|---|---|
| **ARP** | IP → MAC. Request is **broadcast**, reply is unicast |
| RARP, BOOTP | MAC → IP (old) |
| **DHCP** | Gives IP, mask, router, DNS: Discover, Offer, Request, Acknowledge |
| ICMP | Error reports; ping, traceroute |
| IGMP | Multicast groups |

**Direct delivery:** the destination is on the same network, so ask ARP for *its* MAC. **Indirect:** ask for the *router's* MAC.

### UDP and TCP

| | UDP | TCP | SCTP |
|---|---|---|---|
| Connection | No | Yes | Yes (*association*) |
| Reliable, ordered | No | Yes | Yes, ordered inside each stream |
| Unit | Message | **Byte stream** | Message |
| Header | **8 bytes** | 20 to 60 | 12 + chunks |
| Special | Fast | Flow and congestion control | **Multistreaming, multihoming** |
| Used by | DNS, video calls, DHCP | Web, mail, files | Phone signalling |

#### TCP connection

```mermaid
sequenceDiagram
  participant C as Client
  participant S as Server
  C->>S: SYN, seq = 100
  S->>C: SYN + ACK, seq = 300, ack = 101
  C->>S: ACK, ack = 301
  Note over C,S: data
  C->>S: FIN
  S->>C: ACK
  S->>C: FIN
  C->>S: ACK, then TIME-WAIT of 2 MSL
```

SYN and FIN each use one sequence number. SCTP uses **four** messages with a *cookie*, which stops SYN flooding.

The **acknowledgement number** is the *next* byte expected. A segment with seq 1001 and 500 bytes brings ack **1501**.

**Flow control:** the receiver advertises its free buffer, *rwnd*. The sender may have at most **min(rwnd, cwnd)** bytes on the way. *Silly window syndrome:* tiny segments; cured by Nagle at the sender and Clark at the receiver.

**Error control:** checksum, acknowledgement, timer. **Three duplicate acknowledgements** cause a *fast retransmit*.

#### Congestion control

**Start here.** Flow control protects the *receiver*. Congestion control protects the *network*.

| Phase | cwnd |
|---|---|
| Slow start | Doubles each round trip until *ssthresh* |
| Congestion avoidance | + 1 MSS each round trip |
| Timeout | ssthresh = cwnd/2, cwnd = 1, slow start |
| 3 duplicate ACKs (Reno) | ssthresh = cwnd/2, cwnd = ssthresh, avoidance |

**Worked example.** ssthresh = 8: cwnd is 1, 2, 4, 8, 9, 10, 11, 12. A timeout at 12 sets ssthresh = **6**. Next: 1, 2, 4, 6, 7, 8.

**Tahoe** goes to 1 in both cases.

**Traffic shaping.** *Leaky bucket:* constant output. *Token bucket:* saves tokens, so it allows bursts. Longest burst S = C/(M − r), with bucket C, highest rate M and token rate r. For C = 1 MB, M = 25 MB/s and r = 5 MB/s: 1/20 s = **50 ms**.

**Timer (Jacobson):** RTO = smoothed RTT + 4 × deviation. **Karn:** ignore the RTT of repeated segments.

### URL and HTTP

`https://www.example.com:443/docs/page?id=5#top`

| Part | Example |
|---|---|
| Scheme | https |
| Host | www.example.com |
| Port | 443 |
| Path, query, fragment | /docs/page, id=5, top |

The fragment stays in the browser; it is not sent to the server.

**HTTP** is stateless; cookies add memory.

| Codes | Meaning |
|---|---|
| 2xx | Success (200) |
| 3xx | Redirect (301 permanent, 304 not modified) |
| 4xx | Client error (401 not authenticated, 403 forbidden, 404 not found) |
| 5xx | Server error (500) |

**Non-persistent:** 2 round trips per object. **Persistent** (HTTP/1.1 default): one connection for many objects. HTTP/2 multiplexes on one TCP connection; HTTP/3 runs on QUIC over UDP.

### DNS

**Start here.** You remember names; machines use numbers. DNS is the phone book, split over many servers.

```mermaid
sequenceDiagram
  participant H as Your computer
  participant L as Local server
  participant R as Root
  participant T as .com server
  participant A as example.com server
  H->>L: www.example.com?
  L->>R: ?
  R->>L: ask .com
  L->>T: ?
  T->>L: ask example.com
  L->>A: ?
  A->>L: 93.0.0.1 (sample)
  L->>H: 93.0.0.1
```

Your request to the local server is **recursive** ("give me the final answer"). The local server's requests are **iterative**. Answers are kept in a cache for their TTL.

| Record | Gives |
|---|---|
| A, AAAA | IPv4, IPv6 address |
| CNAME | Alias |
| **MX** | Mail server |
| NS | Name server |
| PTR | Name for an address |

DNS uses UDP port 53, and TCP for zone transfers and long answers.

### E-mail

```mermaid
flowchart LR
  U1[Sender's program] -->|SMTP| M1[Sender's mail server]
  M1 -->|SMTP| M2[Receiver's mail server]
  M2 -->|POP3 or IMAP| U2[Receiver's program]
```

**SMTP pushes; POP3 and IMAP pull.** UA is the user agent, MTA the transfer agent.

| | POP3 | IMAP |
|---|---|---|
| Mail stays | Usually downloaded and deleted | On the server |
| Folders, several devices | No | Yes |
| Port | 110 (995 secure) | 143 (993 secure) |

**MIME** lets text-only mail carry pictures and other scripts. *Base64* turns 3 bytes into 4 characters, so files grow by a third.

### TELNET, FTP and ports

- **TELNET** (23): remote login in plain text. **SSH** (22) replaces it.
- **FTP** uses **two** connections: control on **21** (stays open), data on **20** in active mode (one for each file). In *passive* mode the client opens the data connection too, which helps with firewalls. TFTP (UDP 69) is a tiny version.

| Port | Service | Port | Service |
|---|---|---|---|
| 20, 21 | FTP | 80 | HTTP |
| 22 | SSH | 110 | POP3 |
| 23 | TELNET | 143 | IMAP |
| 25 | SMTP | 161 | SNMP |
| 53 | DNS | 443 | HTTPS |
| 67, 68 | DHCP | 3306 | MySQL |

## Recall

**How many usable hosts has a /29?**

**6**.

---

**HLEN = 8 and total length = 1,000. How many data bytes are there?**

**968**. 1000 − 32.

---

**A fragment has offset 100, HLEN 5 and total length 420. What is the number of its last byte?**

**1199**. It starts at 800 and has 400 bytes.

---

**cwnd = 20 when a timeout comes. What is the new ssthresh?**

**10**.

---

**Which protocol moves mail between two mail servers?**

**SMTP**.
