# Enhanced data models

Time-based, multimedia, deductive, XML, mobile, geographic and distributed databases

## Start

### The idea in one minute

Ordinary tables like names and numbers. But what about a film, a map, a history of prices, or a family rule such as "a parent's parent is a grandparent"? Enhanced models serve these.

### Words you need first

| Word | Meaning |
|---|---|
| **Valid time** | when the fact was true in the world |
| **Transaction time** | when it was stored |
| **Fragment** | a part of a table |
| **Replica** | a copy |
| **Rule** | if ... then knowledge |

### The whole picture

```mermaid
flowchart TD
R["Enhanced databases"]
R --> A0["Temporal"]
R --> A1["Multimedia"]
R --> A2["Deductive"]
R --> A3["XML"]
R --> A4["Mobile"]
R --> A5["Geographic"]
R --> A6["Genome"]
R --> A7["Distributed"]
```

### Temporal databases

Keep facts together with time, so that you can ask, "What was the salary in 2019?"

**Advantages**

- Full history

**Disadvantages and limits**

- More space and harder queries

**Where it is used**

- Payroll, insurance, medical history

### Multimedia databases

Store pictures, sound and video and search by content, such as "find similar faces".

**Disadvantages and limits**

- Very large data
- Meaning is hard to search

**Where it is used**

- Film libraries, medical images

### Deductive databases

Facts plus rules. The system finds new facts. The language is Datalog.

**Example:** parent(a, b), parent(b, c) and a rule give grandparent(a, c).

**Advantages**

- Easy recursive questions

**Disadvantages and limits**

- Little commercial use

### XML and internet databases: the basics

Store data as trees with tags; ask with XPath and XQuery.

**Advantages**

- Flexible structure
- Good for exchange

**Disadvantages and limits**

- Long texts, slower than tables

### Mobile databases

Data on moving devices that are often offline; changes are matched later.

**Advantages**

- Work anywhere

**Disadvantages and limits**

- Weak battery, weak network, conflicts

**Where it is used**

- Delivery staff, field workers

### Geographic information systems: the basics

Store places and shapes: raster (small squares) or vector (points, lines, areas).

**Where it is used**

- Maps, farming, disaster relief, city planning

### Genome data management

Stores very long DNA strings and what is known about them.

**Main points**

- Huge
- Changes often
- Searched by similarity, not exact match

**Where it is used**

- Medicine, plant breeding

### Distributed databases: the basics

One database spread over many sites that looks like one.

**Main points**

- **Horizontal fragment:** some rows
- **Vertical fragment:** some columns plus the key
- **Replication:** copies

```mermaid
flowchart TD
U[User sees one database] --> D[Distributed DBMS]
D --> A[(Delhi: north rows)]
D --> B[(Chennai: south rows)]
D --> C[(Mumbai: west rows)]
```

**Advantages**

- Near the users
- Continues if one site fails

**Disadvantages and limits**

- Hard to keep copies equal
- Two-phase commit needs many messages

### Client-server architecture

Clients ask and servers answer. Presentation, rules and data are kept apart.

**Advantages**

- Shared data, simple clients

**Disadvantages and limits**

- The server is a weak point

**Where it is used**

- Web shops, office systems

## Lesson

### First walk-through

Some data does not fit simple tables. These models extend the database.

- **Temporal:** keeps history. **Valid time** is when the fact was true in life. **Transaction time** is when it was entered.
- **Multimedia:** pictures, sound and video. Search by content, such as "find similar photos".
- **Spatial / geographic (GIS):** maps, points and areas. "Find hospitals within 5 km." Uses the **R-tree** index.
- **Deductive:** stores facts and rules, then works out new facts. Its language is **Datalog**.
- **Active:** reacts by itself using **event-condition-action** rules, as in triggers.
- **XML databases:** store tagged documents, and use **XPath** and **XQuery** to ask questions.
- **Mobile databases:** work while the connection comes and goes.
- **Object-oriented and object-relational:** store objects with inheritance.

**Distributed database:** one database kept in several cities.

- **Horizontal fragmentation:** split by rows (Mumbai customers in Mumbai). Rebuild with union.
- **Vertical fragmentation:** split by columns, keeping the key in each. Rebuild with join.
- **Replication:** keep copies, for speed and safety.
- **Transparency:** the user does not notice any of this.

**Two-phase commit (2PC):** the coordinator first asks "ready?". Only if all say yes does it say "commit".

**Worked example.** Deductive example: parent(Ram, Sita), parent(Sita, Gita). Rule: grandparent(X, Z) if parent(X, Y) and parent(Y, Z). The database works out grandparent(Ram, Gita).

**Exam tip.** In 2PC, if the coordinator fails after everyone votes yes, the others must wait. This is called **blocking**.

**Quick check.** Which fragmentation keeps the primary key in every part?

<details>
<summary>Show the answer</summary>

Vertical.

</details>

### Object and object-relational databases

A **relational** table holds simple values. An **object database** stores whole objects with methods, inheritance and an **object identity (OID)** that never changes. An **object-relational** database (PostgreSQL, Oracle) keeps tables but adds user-defined types, arrays, nested tables and inheritance.

### Temporal data, worked

| name | salary | valid from | valid to |
|---|---|---|---|
| Asha | 40000 | 2024-01-01 | 2025-03-31 |
| Asha | 50000 | 2025-04-01 | now |

"What was Asha's salary in June 2024?" is easy: 40000. If the April rise was typed in on 10 April, the **valid time** is 1 April and the **transaction time** is 10 April. A **bitemporal** table keeps both.

### Multimedia and spatial data

Pictures are searched by colour, texture and shape (**content-based retrieval**) or by tags. They need much space, so they are compressed.

**GIS** stores maps as **vector** (points, lines, areas) or **raster** (a grid of cells, such as satellite pictures). Spatial questions: range ("inside this area"), nearest neighbour, and overlay (put two maps on top of each other). Indexes: **R-tree** and **quadtree**.

### Deductive databases and Datalog

Facts are stored and rules add new facts, even through repetition.

```mermaid
flowchart TD
  N0["Facts: parent(a, b), parent(b, c)"] --> N1
  N1["Rule: ancestor through parent"] --> N2
  N2["Engine"] --> N3
  N3["New fact: ancestor(a, c)"]
```

```text
parent(ram, sita).  parent(sita, gita).
ancestor(X, Y) :- parent(X, Y).
ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).
```

Ask ancestor(ram, gita): yes. Plain relational algebra cannot do this for any depth, because it has no recursion.

### XML and internet databases

**Structured** data has a fixed plan (tables). **Semi-structured** data has tags but may vary (XML, JSON). **Unstructured** data has none (text, video).

**XPath** picks parts: /class/student[marks > 80]/name. **XQuery** asks full questions with FLWOR: for, let, where, order by, return.

### Mobile and genome databases

**Mobile databases** face weak signals, low battery and moving users. They keep a local copy, work offline and synchronise later. **Broadcast disks** send popular data to everyone repeatedly.

**Genome databases** hold very long sequences of the letters A, C, G and T. The data is huge, changes format often and needs approximate matching ("find something similar"). GenBank is a well-known one.

### Distributed databases in detail

**Horizontal fragment:** chosen rows. **Vertical fragment:** chosen columns plus the key. **Mixed:** both. A good split is **complete** (nothing lost), **can be rebuilt** and is **disjoint** (no repeats, except keys).

**Semijoin** saves sending: send only the joining column first, and return only the rows that match.

**Worked example.** S has 10,000 rows of 100 bytes, but only 500 match. Sending all costs 1,000,000 bytes. With a semijoin you send 1000 keys of 4 bytes and get back 500 rows: 4000 + 50,000 = 54,000 bytes.

**Homogeneous:** all sites run the same DBMS. **Heterogeneous (federated):** different ones.

```mermaid
sequenceDiagram
  Coordinator->>Sites: Prepare?
  Sites->>Coordinator: Yes / No
  Coordinator->>Sites: Commit (only if all said yes)
  Sites->>Coordinator: Done
```

## Examples

### Which kind of database fits?

Look at what is special in the data.

**1.** A map system asks for all hospitals within 5 km.

<details><summary>Show the working</summary>

- It searches by place, often with an R-tree.
- **Spatial database**

</details>

**2.** An R-tree is used here in place of a B⁺ tree. Why?

<details><summary>Show the working</summary>

- A B⁺ tree orders along one line only.
- **Data has two or more dimensions**

</details>

**3.** An office wants the salary that was true on 1 May 2020.

<details><summary>Show the working</summary>

- Valid time is when the fact is true in the real world.
- **Temporal database, valid time**

</details>

**4.** An auditor asks what the system believed on 1 May 2020.

<details><summary>Show the working</summary>

- It is when the fact was stored in the database.
- **Transaction time**

</details>

**5.** A table keeps both kinds of time.

<details><summary>Show the working</summary>

- Valid time and transaction time together.
- **Bitemporal table**

</details>

**6.** A police system searches for pictures like this one.

<details><summary>Show the working</summary>

- It compares colour, shape and texture.
- **Multimedia database, content-based search**

</details>

**7.** Rows can hold types and methods made by the user, and SQL still works.

<details><summary>Show the working</summary>

- It adds object ideas to tables.
- **Object-relational database**

</details>

**8.** Java objects are stored as they are, with their links.

<details><summary>Show the working</summary>

- No change into tables is needed.
- **Object-oriented database**

</details>

**9.** An object keeps one identity even if all its values change.

<details><summary>Show the working</summary>

- It is not the same as a key.
- **Object identifier (OID)**

</details>

**10.** ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).

<details><summary>Show the working</summary>

- New facts come from rules, also by recursion.
- **Deductive database (Datalog)**

</details>

**11.** parent(ravi, asha). in Datalog.

<details><summary>Show the working</summary>

- It has no body and is always true.
- **Fact**

</details>

**12.** "When stock goes below 10, order more" runs by itself.

<details><summary>Show the working</summary>

- Event, condition, action.
- **Active database (trigger)**

</details>

**13.** Tags such as &lt;name>Asha&lt;/name> describe the data.

<details><summary>Show the working</summary>

- The structure travels with the data.
- **XML, semi-structured data**

</details>

**14.** You want all book titles from an XML file.

<details><summary>Show the working</summary>

- They search inside XML trees.
- **XPath or XQuery**

</details>

**15.** The rows of a table are split between Delhi and Pune by city.

<details><summary>Show the working</summary>

- Each part has some rows. Join them again with union.
- **Horizontal fragmentation**

</details>

**16.** Some columns are at one site and the rest at another, both with the key.

<details><summary>Show the working</summary>

- Join them again on the key.
- **Vertical fragmentation**

</details>

**17.** The same table is kept at three sites.

<details><summary>Show the working</summary>

- Reading is quick, but each update must reach all copies.
- **Replication**

</details>

**18.** Users do not know where the data is kept.

<details><summary>Show the working</summary>

- The query is the same as for one database.
- **Location transparency**

</details>

**19.** All sites must agree to commit, in two steps.

<details><summary>Show the working</summary>

- First vote, then decide.
- **Two-phase commit**

</details>

**20.** A phone works without a network and sends its changes later.

<details><summary>Show the working</summary>

- It needs a local copy and later synchronisation.
- **Mobile database**

</details>

## Remember

### Why go beyond plain tables?

**Start here.** Rows and columns suit bank accounts. They suit maps, videos, family trees and changing history less well. Each model below adds what one kind of data needs.

### Object and object-relational

| | Object-oriented (OODB) | Object-relational (ORDB) |
|---|---|---|
| Base | Objects | Tables with extra types |
| Identity | OID, separate from values | Primary key; references possible |
| Language | OQL, or the programming language | SQL (from SQL:1999) |
| Adds | Persistence for objects | User-defined types, arrays, inheritance |

*Impedance mismatch:* objects and tables do not fit each other well. Hibernate is a bridge, not an object database.

### Temporal

**Start here.** "Where did Asha live on 1 March?" and "What did our database *say* on 1 March?" are two questions.

| Time | Meaning |
|---|---|
| Valid time | When the fact was true in the real world |
| Transaction time | When the database stored it |
| Bitemporal | Both |

| Name | City | Valid from | Valid to |
|---|---|---|---|
| Asha | Mysuru | 2020 | 2023 |
| Asha | Bengaluru | 2023 | now |

### Multimedia

Images, audio and video are large, and are searched by **content**: colour, shape, melody. Metadata and feature vectors are indexed. Playing video also needs a steady data rate.

### Deductive

Facts and **rules** in Datalog. The system *derives* new facts, also recursively, which plain relational algebra cannot do.

```text
ancestor(X, Y) :- parent(X, Y).
ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).
```

From parent(a, b) and parent(b, c) it derives **ancestor(a, c)**.

### XML and internet databases

XML is **semi-structured**: the data carries its own labels, and records may differ.

| | Purpose |
|---|---|
| DTD, XML Schema | Describe the allowed structure |
| XPath | Points to parts: `/library/book[price>300]/title` |
| XQuery | Full queries (FLWOR: for, let, where, order by, return) |

*Well-formed* = correct syntax. *Valid* = also follows its DTD or schema.

### Mobile

Problems: weak links, small battery, moving users. Answers: a local copy with later synchronisation, *broadcast* of popular data, and queries that depend on location.

### Geographic information systems

**Vector** data holds points, lines and polygons. **Raster** data holds a grid of cells, such as a satellite image. Spatial queries ask what is near, inside or crossing. The usual index is the **R-tree**, which groups nearby objects in rectangles.

### Genome data

The data is complex, very large and often revised; most users only read it; and the meaning of a field can change with new research. So flexible schemas and versions matter.

### Distributed databases

**Start here.** One logical database, stored on several sites. The user should not notice.

```mermaid
flowchart TD
  G[Global schema] --> F[Fragmentation schema]
  F --> A[Allocation schema]
  A --> L1[(Bengaluru)]
  A --> L2[(Delhi)]
  A --> L3[(Mumbai)]
```

| Fragmentation | Cuts | Rebuild with |
|---|---|---|
| Horizontal | Rows (σ) | Union |
| Vertical | Columns, each with the key (π) | Join |
| Mixed | Both | Both |

**Correct fragments** are *complete*, can be *reconstructed*, and are *disjoint* (apart from the key in vertical ones).

**Transparency:** location, fragmentation, replication. **Replication** makes reading fast and safe, but every write must reach all copies.

**Semijoin.** Send only the join column, filter the other table, then send back only the rows that match. It saves network traffic.

#### Two-phase commit

```mermaid
sequenceDiagram
  participant C as Coordinator
  participant A as Site A
  participant B as Site B
  C->>A: Prepare
  C->>B: Prepare
  A->>C: Yes
  B->>C: Yes
  C->>A: Commit
  C->>B: Commit
```

If any site says No, all abort. **Weakness:** if the coordinator fails after the votes, the sites must wait (*blocking*). Three-phase commit reduces this but fails if the network splits. Microservices often use the *Saga* pattern instead.

| | Homogeneous | Heterogeneous (federated) |
|---|---|---|
| DBMS at the sites | Same | Different |

## Recall

**A salary change for last month is entered today. Which two times differ?**

**Valid time and transaction time**.

---

**How is a vertically fragmented table rebuilt?**

By a **join** on the key.

---

**An XML file has correct tags but breaks its DTD. What is it called?**

**Well-formed but not valid**.

---

**Which index suits "find all hospitals within this rectangle"?**

**R-tree**.
