# Big data and NoSQL

Data too large for ordinary databases: Hadoop, MapReduce, CAP, key-value, document and graph stores

## Start

### The idea in one minute

A library with one librarian works for a village. For a whole country you need thousands of rooms, copies of books and many helpers. Big data systems are that kind of library.

### Words you need first

| Word | Meaning |
|---|---|
| **Cluster** | many computers that work together |
| **Node** | one of them |
| **Block** | a piece of a file |
| **Replica** | a copy |
| **Shard** | a part of the data on one node |
| **Unstructured** | without fixed fields |

### The whole picture

```mermaid
flowchart LR
A[Big file] --> M1[Map 1]
A --> M2[Map 2]
A --> M3[Map 3]
M1 --> S[Shuffle: same keys together]
M2 --> S
M3 --> S
S --> R1[Reduce]
S --> R2[Reduce]
```

### Characteristics of big data

The V words: volume (amount), velocity (speed), variety (kinds), veracity (trust), value (use).

**Advantages**

- Better decisions, new services

**Disadvantages and limits**

- Privacy
- Cost
- Bad data in, bad results out

### Types of big data

Structured: tables. Semi-structured: JSON, XML, logs. Unstructured: text, pictures, video.

**Advantages**

- **Structured:** easy to search
- **Unstructured:** rich in meaning

**Disadvantages and limits**

- **Unstructured:** hard to search

### Big data architecture

Collect → store → process → analyse → show. Batch works on stored data. Stream works on data as it arrives.

**Example:** Monthly bill: batch. Card fraud alarm: stream.

**Advantages**

- **Batch:** exact, cheap
- **Stream:** immediate

**Disadvantages and limits**

- **Batch:** late
- **Stream:** harder to build

### MapReduce

Map: each helper counts in its own part. Shuffle: equal keys come together. Reduce: add up.

**Picture it:** Counting votes in every village and then adding the results.

**Advantages**

- Runs on cheap machines
- Failed tasks are repeated

**Disadvantages and limits**

- Slow for repeated or immediate work, because it writes to disk

### Hadoop: the basics

Open-source system: HDFS stores, YARN manages the machines, MapReduce processes.

```mermaid
flowchart TD
M[MapReduce: processes] --> Y[YARN: manages machines] --> H[HDFS: stores]
```

**Advantages**

- Grows by adding machines

**Disadvantages and limits**

- Poor with many small files
- Not for quick single lookups

### Distributed file system and HDFS

A file is cut into blocks (often 128 MB) kept in three copies. The NameNode knows where they are and the DataNodes keep them.

```mermaid
flowchart TD
N[NameNode: knows where] --> D1[DataNode 1: blocks A, B]
N --> D2[DataNode 2: blocks B, C]
N --> D3[DataNode 3: blocks A, C]
```

**Advantages**

- Survives failed disks

**Disadvantages and limits**

- Files are written once and not edited in the middle

### NoSQL: the basics

"Not only SQL": databases without fixed tables, made to grow over many machines.

**Advantages**

- Flexible
- Fast
- Scales out

**Disadvantages and limits**

- Weaker consistency in many of them
- Few joins
- No common language

### NoSQL products

Four families.

**Main points**

- **Key-value (Redis):** a dictionary
- **Document (MongoDB):** JSON papers
- **Column family (Cassandra):** wide rows
- **Graph (Neo4j):** dots and links

**Where it is used**

- **Key-value:** login sessions
- **Document:** product pages
- **Column:** sensor data
- **Graph:** friends

### Querying and managing NoSQL

Decide the questions first, then store data in the form that answers them, even with repetition.

**Advantages**

- Very quick for planned questions

**Disadvantages and limits**

- Slow or impossible for unplanned ones

> **Common mistake:** CAP: when the network breaks, choose consistency or availability.

### Indexing and ordering data sets

A partition key says which machine. A sort key says the order inside. Secondary indexes help other questions.

**Disadvantages and limits**

- A bad partition key sends all work to one machine

### NoSQL in the cloud

The provider runs the machines and you pay for use: DynamoDB, Bigtable, Cosmos DB.

**Advantages**

- No machines to manage

**Disadvantages and limits**

- Hard to move away
- Costs can surprise

## Lesson

### First walk-through

**Big data** is too large, too fast or too mixed for ordinary databases. The usual description is **V words**: **volume** (size), **velocity** (speed), **variety** (tables, text, video), and often **veracity** (trust) and **value**.

**Hadoop** spreads the work over many cheap computers.

- **HDFS** stores files in large blocks (128 MB by default) and keeps 3 copies. The **NameNode** knows where the blocks are; the **DataNodes** hold them.
- **MapReduce** does the work. **Map** breaks it up, **shuffle** groups it, **reduce** adds it up.
- **YARN** shares out the computers. **Hive** gives SQL-like queries and **Pig** gives scripts.

**Worked example.** Word count of "tea milk tea": map gives (tea,1), (milk,1), (tea,1). Shuffle gives tea [1,1] and milk [1]. Reduce gives tea 2, milk 1.

**NoSQL** databases do not need fixed tables.

- **Key-value** (Redis): like a locker number and its contents.
- **Document** (MongoDB): each record is a flexible document.
- **Column-family** (Cassandra, HBase): suited to very large tables.
- **Graph** (Neo4j): for links, such as friends of friends.

**CAP theorem:** a distributed store cannot promise all three of **consistency** (everyone sees the latest), **availability** (always answers) and **partition tolerance** (works when the network splits). When the network splits, you must choose between consistency and availability.

**BASE** (basically available, soft state, eventually consistent) is the relaxed partner of ACID.

**Exam tip.** Sharding splits data across machines. Replication copies it.

**Quick check.** Which NoSQL type best fits a social network's friend links?

<details>
<summary>Show the answer</summary>

Graph.

</details>

### Characteristics and types of big data

| V | Question it answers | Example |
|---|---|---|
| Volume | How much? | Billions of records |
| Velocity | How fast? | Live payments |
| Variety | How many forms? | Tables, photos, voice |
| Veracity | Can we trust it? | Fake reviews |
| Value | Is it useful? | Better decisions |

**Batch processing** works on stored data later (Hadoop). **Stream processing** works as data arrives (Spark Streaming, Flink).

**Layers of a big data system:** sources → collection → storage → processing → analysis → display.

### HDFS in detail

```mermaid
flowchart TD
  C[Client] -->|Where are the blocks?| N[NameNode: list of blocks]
  C -->|Read or write| D1[DataNode 1]
  C --> D2[DataNode 2]
  C --> D3[DataNode 3]
```

**Worked example.** A 500 MB file with 128 MB blocks: 4 blocks (the last holds 116 MB). With 3 copies it uses 1500 MB of disk.

Files are written once and read many times. Each DataNode sends a **heartbeat**; if it stops, its blocks are copied elsewhere. The **secondary NameNode** joins logs; it is not a live backup.

### MapReduce, worked

Find the highest temperature for each city from (Delhi, 30), (Pune, 28), (Delhi, 35), (Pune, 31).

```mermaid
flowchart TD
  N0["Split the text"] --> N1
  N1["Map: (word, 1)"] --> N2
  N2["Shuffle: bring the same words together"] --> N3
  N3["Reduce: add them"] --> N4
  N4["Result"]
```

1. **Map:** send out (city, temperature).
2. **Shuffle and sort:** Delhi [30, 35], Pune [28, 31].
3. **Reduce:** Delhi 35, Pune 31.

A **combiner** is a small reduce on each machine, to send less. It is safe for max and sum but not for a plain average. **Spark** keeps data in memory, so repeated work is much quicker than with MapReduce.

### NoSQL types with examples

```mermaid
flowchart LR
  R["NoSQL"] --> N0["Key-value: Redis"]
  R --> N1["Document: MongoDB"]
  R --> N2["Column family: Cassandra"]
  R --> N3["Graph: Neo4j"]
```

| Type | Looks like | Good for | Product |
|---|---|---|---|
| Key-value | "cart:42" → list | Sessions, cache | Redis, DynamoDB |
| Document | A JSON document | Catalogues, profiles | MongoDB, CouchDB |
| Column-family | Row key → many columns | Logs, time data | Cassandra, HBase |
| Graph | Dots and links | Friends, fraud | Neo4j |

```text
{ "_id": 7, "name": "Asha", "phones": ["98...", "80..."] }
```

Another document in the same collection may have different fields.

### Querying, indexing and scaling NoSQL

MongoDB: db.students.find({marks: {$gt: 80}}). Cassandra uses CQL, which looks like SQL but has no joins. Data is arranged for the questions you will ask, so the same fact may be stored twice.

**Sharding** splits data by a **shard key**. **Consistent hashing** places data on a ring, so adding a machine moves only a small part. **Indexes** work as in SQL: quicker reads, slower writes.

**In the cloud** these are offered as ready services: DynamoDB, Bigtable, Cosmos DB.

### CAP theorem with an example

Two machines hold copies of your balance, and the link between them breaks. A withdrawal arrives at one.

```mermaid
flowchart TD
  C["Consistency"] --- A["Availability"]
  A --- P["Partition tolerance"]
  P --- C
  N["When the network breaks, keep P and choose C or A"]
```

- **Choose consistency (CP):** refuse until the link returns. Example: HBase.
- **Choose availability (AP):** accept now and agree later. Example: Cassandra.

**Eventual consistency:** if nothing new is written, all copies become equal after some time. Likes on a post can wait; a bank balance usually cannot.

### Tools around Hadoop

| Tool | Job |
|---|---|
| Hive | SQL-like questions |
| Pig | Data-flow scripts |
| HBase | Column store on HDFS |
| Sqoop | Moves data between SQL databases and Hadoop |
| Flume | Collects logs |
| ZooKeeper | Keeps machines in agreement |
| Oozie | Runs jobs in order |
| Mahout | Machine learning |

**Order in MapReduce:** split the input → map → shuffle and sort → reduce. **HDFS** has a master (NameNode, metadata) and workers (DataNodes, blocks).

### More names to match

| Name | What it is |
|---|---|
| Kafka | Message stream system, began at LinkedIn |
| Hive | Began at Facebook |
| Pig (language: Pig Latin) | Began at Yahoo |
| Memcached, Redis | Key-value stores |
| MongoDB, CouchDB | Document stores |
| Cassandra, HBase | Column stores |
| Neo4j, InfiniteGraph | Graph stores |

**Veracity** = can we trust the data? **Hadoop roles:** NameNode is the master, DataNodes are workers.

## Examples

### Big data: name it or work it out

Vs of big data, HDFS numbers, MapReduce and NoSQL types.

**1.** A site gets 10,000 posts each second.

<details><summary>Show the working</summary>

- The speed at which data comes.
- **Velocity**

</details>

**2.** Data comes as tables, videos, emails and sensor logs.

<details><summary>Show the working</summary>

- Many forms.
- **Variety**

</details>

**3.** A company has 5 petabytes of logs.

<details><summary>Show the working</summary>

- The size.
- **Volume**

</details>

**4.** Many reviews are false, so you cannot fully trust the data.

<details><summary>Show the working</summary>

- How true the data is.
- **Veracity**

</details>

**5.** A 1 GB file is stored in HDFS with 128 MB blocks. How many blocks?

<details><summary>Show the working</summary>

- 1024 ÷ 128 = 8.
- **8 blocks**

</details>

**6.** A 300 MB file is stored with 128 MB blocks. How many blocks?

<details><summary>Show the working</summary>

- The last block uses only the space it needs.
- **3 blocks: 128, 128 and 44 MB**

</details>

**7.** A 300 MB file is stored with replication 3. How much disk space is used?

<details><summary>Show the working</summary>

- 300 × 3.
- **900 MB**

</details>

**8.** With replication 3, how many copies of a block can be lost without losing data?

<details><summary>Show the working</summary>

- One good copy is enough.
- **2 copies**

</details>

**9.** Which HDFS node keeps the names and places of the blocks?

<details><summary>Show the working</summary>

- It holds the metadata.
- **NameNode**

</details>

**10.** Which HDFS node keeps the blocks themselves?

<details><summary>Show the working</summary>

- It also sends a heartbeat to the NameNode.
- **DataNode**

</details>

**11.** Map output for "to be or not to be".

<details><summary>Show the working</summary>

- Map makes one pair for each word.
- **(to,1) (be,1) (or,1) (not,1) (to,1) (be,1)**

</details>

**12.** Reduce output for "to be or not to be".

<details><summary>Show the working</summary>

- Pairs with the same key are added.
- **(be,2) (not,1) (or,1) (to,2)**

</details>

**13.** What happens between map and reduce?

<details><summary>Show the working</summary>

- Pairs with the same key are brought together.
- **Shuffle and sort**

</details>

**14.** A shopping basket is stored and read only by user id.

<details><summary>Show the working</summary>

- One key, one value, very quick.
- **Key-value store, such as Redis**

</details>

**15.** Each product has different fields, kept as JSON.

<details><summary>Show the working</summary>

- The shape can change from one document to the next.
- **Document store, such as MongoDB**

</details>

**16.** Billions of rows, and queries read only a few columns.

<details><summary>Show the working</summary>

- Columns that are used together are kept together.
- **Column-family store, such as Cassandra or HBase**

</details>

**17.** You ask for friends of friends of friends.

<details><summary>Show the working</summary>

- The links are stored directly.
- **Graph database, such as Neo4j**

</details>

**18.** During a network split, a shop keeps selling even if the counts differ for a while.

<details><summary>Show the working</summary>

- It chooses availability over consistency.
- **AP in the CAP theorem**

</details>

**19.** During a network split, a bank refuses to answer rather than show a wrong balance.

<details><summary>Show the working</summary>

- It chooses consistency over availability.
- **CP in the CAP theorem**

</details>

**20.** Copies differ for a moment but become the same later.

<details><summary>Show the working</summary>

- BASE is the softer rule set beside ACID.
- **Eventual consistency (the E of BASE)**

</details>

## Remember

### Big data

**The Vs:** volume, velocity, variety; also veracity and value. **Types:** structured (tables), semi-structured (JSON, XML), unstructured (video, text).

#### Hadoop

| Part | Job |
|---|---|
| **HDFS** | Stores files in large blocks (128 MB by default), 3 copies |
| **YARN** | Shares out CPU and memory |
| **MapReduce** | Batch processing |

The **NameNode** knows *where* the blocks are. The **DataNodes** hold them. A 500 MB file needs **4** blocks, and 1,500 MB of disk with 3 copies. The last block uses only what it needs.

```mermaid
flowchart LR
  I1["a b a"] --> M1["Map: a1 b1 a1"]
  I2["b c"] --> M2["Map: b1 c1"]
  M1 --> S["Shuffle: a[1,1] b[1,1] c[1]"]
  M2 --> S
  S --> R["Reduce: a2 b2 c1"]
```

"Move the program to the data" saves network. HDFS suits *write once, read many*; it is poor for many small files. **Spark** keeps data in memory, so repeated steps are faster.

### NoSQL

**Start here.** NoSQL gives up some relational features (joins, strict consistency) to gain scale and flexible records.

| Type | Think | Example | Use |
|---|---|---|---|
| Key-value | A huge HashMap | Redis, DynamoDB | Sessions, cache |
| Document | JSON files | MongoDB, CouchDB | Catalogues |
| Column family | Wide rows | Cassandra, HBase | Logs, time series |
| Graph | Nodes and edges | Neo4j | Friends, fraud |

**CAP.** When the network splits (P), choose **C**onsistency or **A**vailability. Without a split you can have both. **BASE:** basically available, soft state, eventual consistency.

**Quorum:** with N copies, a read surely meets the latest write if **R + W > N**. N = 3, R = 2, W = 2 works.

**Querying and ordering:** design tables from the queries. The *partition key* chooses the node, the *sort key* orders rows inside it. Secondary indexes cost extra writes. **Sharding** splits data; *consistent hashing* moves few keys when a node is added. **LSM trees** make writes fast; a *Bloom filter* says "surely not here" or "perhaps here".

**In the cloud:** managed services such as DynamoDB, Bigtable, Firestore and Cosmos DB; you pay for use, and scaling is automatic.

## Recall

**How many HDFS blocks does a 1 GB file need at 128 MB?**

**8**.

---

**N = 5 and W = 3. What is the least R for a strong read?**

**3**.
