# Database concepts and architecture

A database is an organised store of facts: schemas, instances, three levels, data independence

## Start

### The idea in one minute

A shopkeeper writes sales in a notebook. When the shop grows to ten branches, notebooks get lost and do not agree. A database is one shared, careful notebook, and the DBMS is the clerk who guards it.

### Words you need first

| Word | Meaning |
|---|---|
| **Data** | recorded facts |
| **Database** | organised related data |
| **DBMS** | the software that manages it |
| **Schema** | the plan |
| **Instance** | the data at this moment |
| **Query** | a question to the database |

### The whole picture

```mermaid
flowchart TD
U1[View of the student] --> C[Conceptual level: all tables]
U2[View of the accounts office] --> C
C --> I[Internal level: files and indexes]
I --> D[(Disk)]
```

### Database system concepts

A DBMS stores, finds, changes and protects data for many users at once.

**Main points**

- Little repetition
- Rules for correct data
- Many users
- Security
- Backup

**Advantages**

- One true copy of each fact
- Quick search
- Safe sharing

**Disadvantages and limits**

- Cost, trained staff
- If it stops, everything stops
- Too much for a tiny list

**Where it is used**

- Banks, railways, colleges, shops

### Data models: the basics

A model is a way to picture data.

**Main points**

- **Hierarchical:** a tree
- **Network:** a graph
- **Relational:** tables
- **Entity-relationship:** a drawing for design
- **Object-oriented:** objects

**Advantages**

- **Relational:** simple and flexible

**Disadvantages and limits**

- **Hierarchical and network:** the program must know the path

### Schemas and instances

The schema is the empty form and the instance is the form filled in today. The schema changes seldom and the instance all the time.

**Where it is used**

- Planning first, filling later

### Three-schema architecture: the basics

External level (what each user sees), conceptual level (the whole), internal level (how it is stored).

**Advantages**

- Users need not know about storage

**Disadvantages and limits**

- Mapping between levels takes some time

### Data independence

Change one level without disturbing the one above. Physical: change files or indexes. Logical: change tables.

**Advantages**

- Storage can be improved without rewriting programs

> **Common mistake:** Logical independence is harder to get, because programs depend on tables.

### Database languages and interfaces: the basics

DDL defines (CREATE), DML works with data (SELECT, INSERT), DCL gives rights (GRANT), TCL ends work (COMMIT). Interfaces are menus, forms, apps or typed commands.

**Where it is used**

- Managers use forms, analysts type SQL, programmers call it from programs

### Centralised and client/server architecture

Centralised: everything on one machine. Two-tier: the client talks to the database. Three-tier: an application server stands between them.

```mermaid
flowchart LR
N0["Client: screen"]
N1["Application server: rules"]
N2["Database server: data"]
N0 --> N1
N1 --> N2
```

**Advantages**

- **Three-tier:** safer, serves many users

**Disadvantages and limits**

- **Three-tier:** more parts to look after

**Where it is used**

- Every banking app is three-tier

## Lesson

### First walk-through

A **database** is an organised store of related facts, like a well-kept register. A **DBMS** is the software that manages it, such as Oracle or MySQL.

**Why not ordinary files?** Files repeat the same facts, disagree with each other, are hard to search, and are unsafe when many people edit together. A DBMS solves these.

- **Schema:** the design (column names and types). It rarely changes.
- **Instance:** the data in it right now. It changes often.

**Three levels:**

- **External (view):** what one user sees. A student sees only their own marks.
- **Conceptual (logical):** all tables and their links.
- **Internal (physical):** how it is stored on disk.

**Data independence** means changing one level without disturbing the one above. **Physical:** change the storage, tables stay the same. **Logical:** change the tables, users' views stay the same. Logical is harder.

**Languages:** **DDL** defines tables, **DML** works with data, **DCL** gives permissions.

**DBA** is the person in charge: access, backup, speed.

**Architecture:** **2-tier** means app and database. **3-tier** adds a middle server, as in most websites.

**Worked example.** A bank adds an index to make searching faster. The app does not change. That is physical data independence.

**Exam tip.** Schema is like a class; an instance is like the values at one moment.

**Quick check.** Which level describes how data is stored on disk?

<details>
<summary>Show the answer</summary>

Internal (physical).

</details>

### Data models

A **data model** is a way of describing data.

```mermaid
flowchart LR
  R["Data models"] --> N0["Hierarchical: tree"]
  R --> N1["Network: graph"]
  R --> N2["Relational: tables"]
  R --> N3["Object-oriented: objects"]
```

| Model | Data looks like | Example |
|---|---|---|
| Hierarchical | A tree, one parent each | Old IBM IMS |
| Network | A graph, many parents | CODASYL |
| Relational | Tables | MySQL, Oracle |
| Object-oriented | Objects | ObjectDB |
| ER (conceptual) | Entities and links | Used for planning |

### Three-schema architecture, with an example

```mermaid
flowchart TD
  V1[External view: student portal] --> C[Conceptual: all tables]
  V2[External view: accounts office] --> C
  C --> I[Internal: files and indexes on disk]
```

The student sees marks, the accounts office sees fees, and neither sees how the disk stores them. A question asked in a view is **mapped** down to the disk, and the answer is mapped back up.

### Database languages and interfaces

| Language | Job | Commands |
|---|---|---|
| DDL | Define | CREATE, ALTER, DROP |
| DML | Work with data | SELECT, INSERT, UPDATE, DELETE |
| DCL | Permissions | GRANT, REVOKE |
| TCL | Transactions | COMMIT, ROLLBACK, SAVEPOINT |

**Procedural** DML says what and how. **Declarative** DML, such as SQL, says only what. Interfaces include menus, forms, natural language and commands typed by the DBA.

### People who use a database

**DBA** manages it. **Designers** plan it. **Application programmers** write programs. **End users** may be casual, naive (using ready screens, like a bank clerk) or sophisticated (writing their own queries).

### Centralised and client-server architecture

```mermaid
flowchart TD
  N0["User"] --> N1
  N1["Client: screen"] --> N2
  N2["Application server: rules"] --> N3
  N3["Database server: data"]
```

- **Centralised:** everything on one computer; users have only screens.
- **Two-tier:** the client runs the program, the server the database. Joined by ODBC or JDBC.
- **Three-tier:** client → **application server** (rules) → database. Safer, and it handles many users.

**Inside a DBMS:** the query processor, transaction manager, buffer manager and storage manager. The **data dictionary (catalogue)** stores data about data (**metadata**).

### Phases of database design

```mermaid
flowchart LR
  A[Collect requirements] --> B[Conceptual design: ER diagram] --> C[Logical design: tables, normalise] --> D[Physical design: indexes, files] --> E[Security and application]
```

Conceptual design does not depend on any DBMS. Logical design depends on the **kind** (relational). Physical design depends on the product.

**In a hierarchical database (IMS)** the root record may be found by hashing, and the rest through the tree.

**If a DBMS leaves permission checks to the operating system,** control is coarse: the OS knows files, not rows or columns.

## Examples

### Name the database idea

Schema levels, independence, languages and people.

**1.** You add an index, and no program has to change.

<details><summary>Show the working</summary>

- The internal level changed, but the conceptual level did not.
- **Physical data independence**

</details>

**2.** You add a column to a table, and old programs still work.

<details><summary>Show the working</summary>

- The conceptual level changed, but the external views did not.
- **Logical data independence**

</details>

**3.** A clerk sees names and marks but not phone numbers.

<details><summary>Show the working</summary>

- Each user group sees its own part.
- **External level (view)**

</details>

**4.** The description of all tables and links for the whole college.

<details><summary>Show the working</summary>

- It has one description for the whole database.
- **Conceptual level**

</details>

**5.** Records are kept in blocks and reached by a B⁺ tree.

<details><summary>Show the working</summary>

- It says how data is stored.
- **Internal level**

</details>

**6.** CREATE TABLE and ALTER TABLE.

<details><summary>Show the working</summary>

- They change the structure.
- **DDL (data definition language)**

</details>

**7.** SELECT, INSERT, UPDATE and DELETE.

<details><summary>Show the working</summary>

- They work on the data.
- **DML (data manipulation language)**

</details>

**8.** GRANT and REVOKE.

<details><summary>Show the working</summary>

- They give and take rights.
- **DCL (data control language)**

</details>

**9.** COMMIT and ROLLBACK.

<details><summary>Show the working</summary>

- They end a transaction.
- **TCL (transaction control language)**

</details>

**10.** The design of the tables, which rarely changes.

<details><summary>Show the working</summary>

- It is the plan.
- **Schema (intension)**

</details>

**11.** The rows that are in the tables right now.

<details><summary>Show the working</summary>

- It changes with each insert.
- **Instance (extension)**

</details>

**12.** The person who gives rights, takes backups and tunes the system.

<details><summary>Show the working</summary>

- The DBA is responsible for the whole system.
- **Database administrator (DBA)**

</details>

**13.** A bank clerk who uses only ready-made screens.

<details><summary>Show the working</summary>

- No query is written.
- **Naive (parametric) user**

</details>

**14.** Data about data: names of tables, columns and types.

<details><summary>Show the working</summary>

- The DBMS reads it for each query.
- **Metadata, kept in the catalog (data dictionary)**

</details>

**15.** Data is a tree, and each child has only one parent.

<details><summary>Show the working</summary>

- IBM’s IMS is an example.
- **Hierarchical model**

</details>

**16.** Data is a graph, and a record may have many owners.

<details><summary>Show the working</summary>

- The CODASYL group described it.
- **Network model**

</details>

**17.** Data is in tables, linked by matching values.

<details><summary>Show the working</summary>

- E. F. Codd proposed it in 1970.
- **Relational model**

</details>

**18.** The screen program talks straight to the database server.

<details><summary>Show the working</summary>

- Client and server only.
- **Two-tier architecture**

</details>

**19.** Browser, web server with the rules, and database server.

<details><summary>Show the working</summary>

- The middle layer holds the business rules.
- **Three-tier architecture**

</details>

**20.** The same address is kept in two files, and only one is updated.

<details><summary>Show the working</summary>

- A DBMS tries to keep each fact once.
- **Inconsistency caused by redundancy**

</details>

## Remember

### Why a DBMS?

**Start here.** Imagine a college where fees, library and exams each keep their own file of students. An address changes in one file and not in the others. A *database management system* keeps one shared copy, with rules, security and recovery.

| Term | Meaning | Like |
|---|---|---|
| Data model | The way we describe data | Drawing style |
| Schema | The design | Java class |
| Instance | The data now | Objects in memory |

**Models over time:** hierarchical (tree) → network (graph) → relational (tables) → object and object-relational → NoSQL.

### Three-schema architecture

```mermaid
flowchart TD
  U1[Student view] --> C[Conceptual: all tables and rules]
  U2[Accounts view] --> C
  C --> I[Internal: files, indexes, blocks]
  I --> D[(Disk)]
```

| Independence | You can change | Without changing | Difficulty |
|---|---|---|---|
| Physical | Files, indexes | The conceptual schema | Easier |
| Logical | Tables, columns | The user views and programs | Harder |

**Languages:** DDL defines, DML works with data. A *procedural* language says **how** (relational algebra). A *declarative* one says **what** (SQL, calculus).

**Architectures:** centralised; two-tier (client ↔ database); three-tier (client ↔ application server ↔ database). A Spring Boot application with a browser and a database is three-tier.

## Recall

**Which independence protects programs when a new index is added?**

**Physical**.
