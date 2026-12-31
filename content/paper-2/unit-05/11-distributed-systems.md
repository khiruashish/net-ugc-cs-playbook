# Distributed systems

Many computers acting as one: network operating systems, clocks, remote calls, distributed files

## Start

### The idea in one minute

Ten friends in ten cities write one book. They need messages, common rules, and a plan if one falls ill. A distributed system is computers in this situation.

### Words you need first

| Word | Meaning |
|---|---|
| **Node** | one computer |
| **Transparency** | the user does not notice the distribution |
| **Fault tolerance** | working in spite of failures |
| **Scalable** | can grow |
| **Stateless** | the server remembers nothing about clients |

### The whole picture

```mermaid
flowchart LR
U[User] --> N((Network))
N --- A[Computer A]
N --- B[Computer B]
N --- C[Computer C]
```

### What a distributed system is

Independent computers that look like one to the user.

**Advantages**

- Sharing
- Speed
- Works if one fails
- Grows easily

**Disadvantages and limits**

- No common clock
- Network trouble
- Harder security

**Where it is used**

- Search engines, cloud, banking

### Types of network-based operating systems

Network OS: you know the other machines and log in. Distributed OS: you see one system, and it may move data, work or processes.

**Advantages**

- **Network OS:** simple
- **Distributed OS:** comfortable

**Disadvantages and limits**

- **Network OS:** the user must know where things are
- **Distributed OS:** hard to build

### Network structure

LAN: small area, fast. WAN: large area, slower. Topologies differ in cost, speed and safety.

**Where it is used**

- LAN inside a site, WAN between sites

### Communication structure and protocols

Naming, routing, connection and conflict handling. Protocols come in layers (OSI, TCP/IP).

**Advantages**

- Common rules let different machines work together

### Robustness: the basics

Detect a failure with regular "I am alive" messages, change the arrangement, and bring the machine back.

**Where it is used**

- Services that must run all day and night

> **Common mistake:** Silence does not tell whether the machine or the line is dead.

### Design issues: the basics

Transparency, fault tolerance, scalability, heterogeneity, security, order of events.

**Main points**

- **Lamport clock:** numbers that give events an order

**Disadvantages and limits**

- **You cannot have everything:** more copies are safer but harder to keep equal

### Distributed file systems: the basics

Files on other machines look like your own: NFS, AFS.

**Advantages**

- Same files everywhere

**Disadvantages and limits**

- Copies in caches may be old
- Stateless servers recover easily, stateful ones are quicker

## Lesson

### First walk-through

A **distributed system** is many computers that work together and look like one. Web search and online banking are examples.

**Why?** Share resources, work faster, and keep running if one machine fails. **Difficulties:** no shared clock, messages may be late, parts fail on their own.

**Network OS:** you know there are many machines and log in to each. **Distributed OS:** it feels like a single machine.

**Remote procedure call (RPC):** call a function on another computer as if it were local. A **stub** packs (**marshals**) the inputs and unpacks the result.

**Time.** Clocks differ, so we care about order. **Lamport's clock:** add 1 for each event; send the number with a message; the receiver sets its clock to max(own, received) + 1.

**Worked example.** A's clock is 5 and it sends a message at 6. B's clock is 3. On receiving, B becomes max(3, 6) + 1 = 7.

**Vector clocks** can also tell when two events are unrelated.

**Mutual exclusion:** **centralised** (ask one leader, 3 messages), **Ricart-Agrawala** (ask everyone, 2(n − 1) messages), **token ring** (only the token holder may enter).

**Choosing a leader:** the **bully algorithm** (highest ID wins) or the **ring algorithm**.

**Distributed files:** **NFS** and **AFS** let you use far files as if they were near. **Caching** gives speed; keeping copies equal is the hard part.

**Transparency** hides location, copies, movement and failure from users.

**Exam tip.** If a → b then L(a) &lt; L(b). The reverse is not always true for Lamport clocks.

**Quick check.** In the bully algorithm, who becomes leader?

<details>
<summary>Show the answer</summary>

The running process with the highest ID.

</details>

### Network OS and distributed OS compared

```mermaid
flowchart TD
  N["Network OS"] --> A["You know which machine you use"]
  D["Distributed OS"] --> B["Many machines look like one"]
```

| | Network OS | Distributed OS |
|---|---|---|
| You see | Many machines | One system |
| To use another machine | Log in to it | Happens by itself |
| Work can move | You copy files | **Data, computation or process migration** |

### Network and communication structure

**LAN:** small area, fast. **WAN:** large area, slower. **Naming:** a name becomes an address through DNS. **Routing:** fixed, virtual (chosen for each session) or dynamic (for each message). **Connection:** circuit, message or packet switching. **Clashes** on a shared line are handled by CSMA/CD or tokens. The protocols are layered; see [network models](/content/paper-2/unit-09/03-network-models.md).

### Robustness

A strong system must notice failure, continue and recover.

- **Finding failure:** machines send "I am alive" (heartbeat). No answer may mean a dead machine, a broken link or a lost message; it is hard to know which.
- **Reconfiguration:** tell the others and choose a new leader if needed.
- **Recovery:** tell everyone when it returns, and update its data.

### Design issues

- **Transparency:** of access, location, movement, copies, failure.
- **Fault tolerance:** keep working, perhaps slower.
- **Scalability:** growing should not break it; avoid a single central machine.

### Clocks and ordering, worked

```mermaid
sequenceDiagram
  participant A
  participant B
  Note over A: 1
  A->>B: message with 2
  Note over B: max(0, 2) + 1 = 3
  B->>A: message with 4
  Note over A: max(2, 4) + 1 = 5
```

**Vector clock:** each process keeps one count for every process. (2, 0) and (0, 1) cannot be ordered, so those events are **concurrent**.

**Physical clocks:** **Cristian's method** asks a time server and adds half the travel time. The **Berkeley method** takes the average of all.

### Distributed file systems

| | NFS | AFS |
|---|---|---|
| Unit of caching | Blocks | Whole files (large chunks in later versions) |
| Server remembers clients | No in versions 2 and 3 | Yes |
| Fresh copy | Client checks from time to time | Server **calls back** when a file changes |

**Naming:** **location transparent** means the name does not show where the file is. **Location independent** means the name stays the same even if the file moves. **Stateless** servers recover easily after a crash; **stateful** ones are quicker.

**Consensus:** to agree in spite of f lying (**Byzantine**) machines, you need at least 3f + 1 machines.

### Three words about growth and failure

**Scalability:** can take more load by adding machines. **Fault tolerance:** goes on after a failure. **Transparency:** hides that there are many machines.

A **distributed operating system** makes many computers look like **one**, with no shared memory between them.

## Examples

### Lamport logical clocks

Add 1 for each event. When a message comes, take the larger of the two clocks, then add 1.

**1.** Lamport clocks of A, B and C start at 0. In order: C sends m1 to A; A receives m1; B sends m2 to A; B sends m3 to A; A receives m2; B sends m4 to C. Find the final clocks.

<details><summary>Show the working</summary>

- C sends m1: 1
- A receives m1: max(0, 1) + 1 = 2
- B sends m2: 1
- B sends m3: 2
- A receives m2: max(2, 1) + 1 = 3
- B sends m4: 3
- **A = 3, B = 3, C = 1**

</details>

**2.** Lamport clocks of A, B and C start at 0. In order: A sends m1 to C; C receives m1; B does a local step; A sends m2 to B; B receives m2; B sends m3 to A. Find the final clocks.

<details><summary>Show the working</summary>

- A sends m1: 1
- C receives m1: max(0, 1) + 1 = 2
- B local step: 1
- A sends m2: 2
- B receives m2: max(1, 2) + 1 = 3
- B sends m3: 4
- **A = 2, B = 4, C = 2**

</details>

**3.** Lamport clocks of A, B and C start at 0. In order: C sends m1 to A; B sends m2 to C; A receives m1; B sends m3 to A; C receives m2; B does a local step. Find the final clocks.

<details><summary>Show the working</summary>

- C sends m1: 1
- B sends m2: 1
- A receives m1: max(0, 1) + 1 = 2
- B sends m3: 2
- C receives m2: max(1, 1) + 1 = 2
- B local step: 3
- **A = 2, B = 3, C = 2**

</details>

**4.** Lamport clocks of A, B and C start at 0. In order: B sends m1 to C; B sends m2 to A; B sends m3 to C; A receives m2; C receives m1; B sends m4 to C. Find the final clocks.

<details><summary>Show the working</summary>

- B sends m1: 1
- B sends m2: 2
- B sends m3: 3
- A receives m2: max(0, 2) + 1 = 3
- C receives m1: max(0, 1) + 1 = 2
- B sends m4: 4
- **A = 3, B = 4, C = 2**

</details>

**5.** Lamport clocks of A, B and C start at 0. In order: C sends m1 to B; A sends m2 to C; C receives m2; A does a local step; B receives m1; A sends m3 to C. Find the final clocks.

<details><summary>Show the working</summary>

- C sends m1: 1
- A sends m2: 1
- C receives m2: max(1, 1) + 1 = 2
- A local step: 2
- B receives m1: max(0, 1) + 1 = 2
- A sends m3: 3
- **A = 3, B = 2, C = 2**

</details>

**6.** Lamport clocks of A, B and C start at 0. In order: B sends m1 to C; B sends m2 to A; C receives m1; A receives m2; A sends m3 to C; A sends m4 to B. Find the final clocks.

<details><summary>Show the working</summary>

- B sends m1: 1
- B sends m2: 2
- C receives m1: max(0, 1) + 1 = 2
- A receives m2: max(0, 2) + 1 = 3
- A sends m3: 4
- A sends m4: 5
- **A = 5, B = 2, C = 2**

</details>

**7.** Lamport clocks of A, B and C start at 0. In order: C sends m1 to B; A sends m2 to C; B receives m1; C receives m2; A sends m3 to C; C receives m3. Find the final clocks.

<details><summary>Show the working</summary>

- C sends m1: 1
- A sends m2: 1
- B receives m1: max(0, 1) + 1 = 2
- C receives m2: max(1, 1) + 1 = 2
- A sends m3: 2
- C receives m3: max(2, 2) + 1 = 3
- **A = 2, B = 2, C = 3**

</details>

**8.** Lamport clocks of A, B and C start at 0. In order: A sends m1 to C; C receives m1; A sends m2 to C; A sends m3 to B; B receives m3; C receives m2. Find the final clocks.

<details><summary>Show the working</summary>

- A sends m1: 1
- C receives m1: max(0, 1) + 1 = 2
- A sends m2: 2
- A sends m3: 3
- B receives m3: max(0, 3) + 1 = 4
- C receives m2: max(2, 2) + 1 = 3
- **A = 3, B = 4, C = 3**

</details>

**9.** Lamport clocks of A, B and C start at 0. In order: C sends m1 to B; B sends m2 to A; C does a local step; A receives m2; C sends m3 to B; B receives m1. Find the final clocks.

<details><summary>Show the working</summary>

- C sends m1: 1
- B sends m2: 1
- C local step: 2
- A receives m2: max(0, 1) + 1 = 2
- C sends m3: 3
- B receives m1: max(1, 1) + 1 = 2
- **A = 2, B = 2, C = 3**

</details>

**10.** Lamport clocks of A, B and C start at 0. In order: B does a local step; B sends m1 to C; B sends m2 to C; C receives m1; C sends m3 to B; C receives m2. Find the final clocks.

<details><summary>Show the working</summary>

- B local step: 1
- B sends m1: 2
- B sends m2: 3
- C receives m1: max(0, 2) + 1 = 3
- C sends m3: 4
- C receives m2: max(4, 3) + 1 = 5
- **A = 0, B = 3, C = 5**

</details>

**11.** Lamport clocks of A, B and C start at 0. In order: A sends m1 to B; B sends m2 to C; C sends m3 to B; C receives m2; B receives m1; A sends m4 to C. Find the final clocks.

<details><summary>Show the working</summary>

- A sends m1: 1
- B sends m2: 1
- C sends m3: 1
- C receives m2: max(1, 1) + 1 = 2
- B receives m1: max(1, 1) + 1 = 2
- A sends m4: 2
- **A = 2, B = 2, C = 2**

</details>

**12.** Lamport clocks of A, B and C start at 0. In order: C sends m1 to B; B receives m1; B sends m2 to C; B sends m3 to A; C receives m2; C sends m4 to A. Find the final clocks.

<details><summary>Show the working</summary>

- C sends m1: 1
- B receives m1: max(0, 1) + 1 = 2
- B sends m2: 3
- B sends m3: 4
- C receives m2: max(1, 3) + 1 = 4
- C sends m4: 5
- **A = 0, B = 4, C = 5**

</details>

**13.** Lamport clocks of A, B and C start at 0. In order: B does a local step; A sends m1 to B; B receives m1; B sends m2 to A; A sends m3 to C; C receives m3. Find the final clocks.

<details><summary>Show the working</summary>

- B local step: 1
- A sends m1: 1
- B receives m1: max(1, 1) + 1 = 2
- B sends m2: 3
- A sends m3: 2
- C receives m3: max(0, 2) + 1 = 3
- **A = 2, B = 3, C = 3**

</details>

**14.** Lamport clocks of A, B and C start at 0. In order: B sends m1 to A; C does a local step; B does a local step; A receives m1; A sends m2 to C; C receives m2. Find the final clocks.

<details><summary>Show the working</summary>

- B sends m1: 1
- C local step: 1
- B local step: 2
- A receives m1: max(0, 1) + 1 = 2
- A sends m2: 3
- C receives m2: max(1, 3) + 1 = 4
- **A = 3, B = 2, C = 4**

</details>

**15.** Lamport clocks of A, B and C start at 0. In order: B does a local step; C sends m1 to A; B sends m2 to A; A receives m1; B sends m3 to C; C receives m3. Find the final clocks.

<details><summary>Show the working</summary>

- B local step: 1
- C sends m1: 1
- B sends m2: 2
- A receives m1: max(0, 1) + 1 = 2
- B sends m3: 3
- C receives m3: max(1, 3) + 1 = 4
- **A = 2, B = 3, C = 4**

</details>

**16.** Lamport clocks of A, B and C start at 0. In order: B sends m1 to C; C sends m2 to A; A receives m2; C sends m3 to B; C receives m1; C does a local step. Find the final clocks.

<details><summary>Show the working</summary>

- B sends m1: 1
- C sends m2: 1
- A receives m2: max(0, 1) + 1 = 2
- C sends m3: 2
- C receives m1: max(2, 1) + 1 = 3
- C local step: 4
- **A = 2, B = 1, C = 4**

</details>

**17.** Lamport clocks of A, B and C start at 0. In order: A sends m1 to B; A does a local step; C sends m2 to B; B receives m1; A sends m3 to C; C receives m3. Find the final clocks.

<details><summary>Show the working</summary>

- A sends m1: 1
- A local step: 2
- C sends m2: 1
- B receives m1: max(0, 1) + 1 = 2
- A sends m3: 3
- C receives m3: max(1, 3) + 1 = 4
- **A = 3, B = 2, C = 4**

</details>

**18.** Lamport clocks of A, B and C start at 0. In order: A sends m1 to C; B sends m2 to A; C receives m1; A receives m2; C sends m3 to A; A receives m3. Find the final clocks.

<details><summary>Show the working</summary>

- A sends m1: 1
- B sends m2: 1
- C receives m1: max(0, 1) + 1 = 2
- A receives m2: max(1, 1) + 1 = 2
- C sends m3: 3
- A receives m3: max(2, 3) + 1 = 4
- **A = 4, B = 1, C = 3**

</details>

**19.** Lamport clocks of A, B and C start at 0. In order: B sends m1 to C; C receives m1; C sends m2 to B; B receives m2; A sends m3 to B; A does a local step. Find the final clocks.

<details><summary>Show the working</summary>

- B sends m1: 1
- C receives m1: max(0, 1) + 1 = 2
- C sends m2: 3
- B receives m2: max(1, 3) + 1 = 4
- A sends m3: 1
- A local step: 2
- **A = 2, B = 4, C = 3**

</details>

**20.** Lamport clocks of A, B and C start at 0. In order: C sends m1 to A; B sends m2 to C; C receives m2; C does a local step; A receives m1; C sends m3 to B. Find the final clocks.

<details><summary>Show the working</summary>

- C sends m1: 1
- B sends m2: 1
- C receives m2: max(1, 1) + 1 = 2
- C local step: 3
- A receives m1: max(0, 1) + 1 = 2
- C sends m3: 4
- **A = 2, B = 1, C = 4**

</details>

## Remember

### Distributed systems

**Start here.** Many independent computers work together and look like one. Reasons: sharing, speed, reliability, communication.

| | Network OS | Distributed OS |
|---|---|---|
| User sees | Several machines; logs in to each | One system |
| Example | Remote login, file transfer | Data, computation or process migration done by the system |

**Design issues:** transparency, scalability, fault tolerance, no global clock.

**Robustness:** *detect* a failure by heartbeat, *reconfigure* routes and roles, *recover* and rejoin. A missing heartbeat cannot tell a dead site from a broken link.

#### Order without a clock

**Lamport:** add 1 at each event; on receiving a message, take max(own, received) + 1.

```mermaid
sequenceDiagram
  participant P as P
  participant Q as Q
  Note over P: 1
  P->>Q: message sent at 2
  Note over Q: had 1, now max(1, 2) + 1 = 3
  Q->>P: message sent at 4
  Note over P: max(2, 4) + 1 = 5
```

If a happened before b, then L(a) < L(b). The reverse is not certain; *vector clocks* give it.

**Mutual exclusion, messages per entry:** centralised 3; Ricart-Agrawala 2(n − 1); token ring 1 or more. **Election:** *bully* (the highest number wins) and *ring*.

#### Distributed file systems

| | NFS | AFS |
|---|---|---|
| Server | Stateless (up to version 3) | Remembers callbacks |
| Client cache | Blocks | Whole files |

*Location transparency:* the name does not show the place. *Location independence:* the name stays even if the file moves. A **stateless** server recovers easily; a **stateful** one is faster.

## Recall

**Lamport clock of Q is 7. It receives a message stamped 4. What is the new value?**

**8**.
