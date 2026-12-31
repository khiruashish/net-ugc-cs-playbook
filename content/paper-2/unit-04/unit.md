# Database Management Systems

### Syllabus checklist

- [ ] Database concepts and architecture: data models, schemas, instances, three-schema architecture, data independence
- [ ] Data modelling: ER diagram, relational model constraints, relational algebra, relational calculus, Codd rules
- [ ] SQL: DDL, DML, constraints, queries, views, triggers, PL/SQL, cursors
- [ ] Normalization: functional dependencies, normal forms, decompositions
- [ ] Query processing and optimization, transactions, concurrency control, recovery
- [ ] File structures, hashing and indexing
- [ ] Object and object-relational databases, security and authorisation
- [ ] Enhanced models: temporal, multimedia, deductive, XML, mobile, GIS, genome, distributed
- [ ] Data warehousing and data mining
- [ ] Big data systems: characteristics, HDFS, MapReduce, Hadoop, YARN, NoSQL
- [ ] Further topics named in the official syllabus (section 2.15)

Compared with the official UGC NET syllabus PDF (code 87) on 26 December 2026.

### Concept notes

#### Basics

A **DBMS** reduces redundancy, controls sharing, enforces integrity and gives recovery and security.

**Schema:** the design (rarely changes). **Instance:** data at a moment.

```mermaid
flowchart TD
  E1[External view 1] --> C[Conceptual schema]
  E2[External view 2] --> C
  C --> I[Internal schema]
  I --> D[(Stored data)]
```

- **Logical data independence:** change the conceptual schema without changing external views. Harder.
- **Physical data independence:** change the internal schema without changing the conceptual one. Easier.

Two-tier: client and server. Three-tier: client, application server, database server.

#### ER model

| Concept | Symbol (Chen) |
|---|---|
| Entity set | Rectangle; weak entity: double rectangle |
| Relationship | Diamond; identifying: double diamond |
| Attribute | Ellipse; key: underlined; multivalued: double ellipse; derived: dashed ellipse |
| Total participation | Double line |

**Weak entity:** has no key of its own; identified by its owner's key plus its **partial key** (discriminator). It participates totally.

**ER to tables**

| Situation | Result |
|---|---|
| Strong entity | One table |
| Weak entity | Table with owner's key + partial key |
| 1:N | Foreign key on the N side |
| 1:1 | Foreign key on either side, preferably the totally participating one |
| M:N | Separate table with both keys |
| Multivalued attribute | Separate table |

**EER:** specialisation (top-down), generalisation (bottom-up), aggregation (a relationship treated as an entity). Constraints: disjoint/overlapping, total/partial.

#### Relational model

**Relation** = set of tuples. *Degree* = number of attributes; *cardinality* = number of tuples.

- **Super key:** identifies a tuple. **Candidate key:** a minimal super key. **Primary key:** the chosen one; no NULL. **Alternate:** the remaining ones. **Foreign key:** refers to a candidate key of another (or the same) relation.
- **Entity integrity:** primary key not NULL. **Referential integrity:** a foreign key matches an existing key or is NULL.

**Codd's rules:** 13 rules numbered 0 to 12.

**Relational algebra**

| Operator | Meaning |
|---|---|
| σ | Select rows |
| π | Project columns, removes duplicates |
| × | Cartesian product |
| ∪, −, ∩ | Need union-compatible relations |
| ⋈ | Join |
| ÷ | "for all" queries |
| ρ | Rename |

**Basic (fundamental):** σ, π, ∪, −, ×, ρ. Join, intersection and division are derived.

R(A,B) ÷ S(B) = π_A(R) − π_A((π_A(R) × S) − R).

**Calculus:** *tuple* (variables are tuples) and *domain* (variables are values). Safe calculus has the same power as basic relational algebra. Neither can compute transitive closure.

#### SQL

| Group | Commands |
|---|---|
| DDL | CREATE, ALTER, DROP, TRUNCATE |
| DML | SELECT, INSERT, UPDATE, DELETE |
| DCL | GRANT, REVOKE |
| TCL | COMMIT, ROLLBACK, SAVEPOINT |

**Logical order:** FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.

- WHERE filters rows before grouping; HAVING filters groups.
- **NULL:** comparisons give UNKNOWN. Use IS NULL. `COUNT(*)` counts rows, `COUNT(col)` ignores NULLs. `NOT IN` with a NULL in the list gives no rows.
- UNION removes duplicates; UNION ALL keeps them.
- **Joins:** inner, left/right/full outer, natural, cross, self.
- **Correlated subquery** refers to the outer query and is conceptually run for each outer row.
- `x > ALL(...)` greater than each; `x > ANY(...)` greater than at least one.
- **View:** a stored query. Simple single-table views are normally updatable; those with aggregation are not.
- **DELETE** removes rows, can use WHERE; **TRUNCATE** empties the table; **DROP** removes the table itself.
- **ON DELETE** CASCADE, SET NULL, RESTRICT/NO ACTION.
- **Trigger:** runs automatically on an event (BEFORE/AFTER, row/statement). **Cursor:** processes a result row by row. *Implicit* cursors are made by the system; *explicit* ones are declared, opened, fetched and closed.

```sql
SELECT dept, AVG(salary)
FROM emp
WHERE active = 1
GROUP BY dept
HAVING COUNT(*) >= 3;
```

#### Functional dependencies

X → Y: equal X values force equal Y values.

**Armstrong's axioms:** reflexivity, augmentation, transitivity. They are sound and complete. Derived: union, decomposition, pseudotransitivity.

**Closure X⁺:** everything X determines. X is a super key if X⁺ contains all attributes. **To find keys:** an attribute that never appears on a right side must be in every key.

**Minimal cover:** single attribute on the right, no extra attributes on the left, no redundant dependency.

#### Normal forms

| NF | Condition | Removes |
|---|---|---|
| 1NF | Atomic values | Repeating groups |
| 2NF | No *partial* dependency of a non-prime attribute on part of a candidate key | Partial dependency |
| 3NF | For each non-trivial X → A: X is a super key **or** A is prime | Transitive dependency |
| BCNF | For each non-trivial X → A: X is a super key | Remaining FD anomalies |
| 4NF | For each non-trivial X →→ Y: X is a super key | Multivalued dependency |
| 5NF | Every join dependency is implied by candidate keys | Join dependency |

- BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF.
- If every candidate key is a single attribute, the relation (in 1NF) is in 2NF.
- If all attributes are prime, it is at least in 3NF.
- Every two-attribute relation is in BCNF.

**Decomposition** must be **lossless** and should preserve dependencies. R into R1, R2 is lossless if R1 ∩ R2 → R1 or R1 ∩ R2 → R2. 3NF can always be reached with both properties. BCNF always lossless, but dependency preservation may fail.

#### Transactions

**ACID:** Atomicity (all or nothing; recovery), Consistency, Isolation (concurrency control), Durability (recovery).

**States:** active, partially committed, committed, failed, aborted.

**Problems:** dirty read (reads uncommitted data), unrepeatable read, phantom, lost update.

| Isolation level | Dirty read | Non-repeatable read | Phantom |
|---|---|---|---|
| Read uncommitted | Possible | Possible | Possible |
| Read committed | No | Possible | Possible |
| Repeatable read | No | No | Possible |
| Serializable | No | No | No |

**Conflict:** two operations of different transactions on the same item, at least one a write.

**Conflict serializable** if and only if the **precedence graph** has no cycle. View serializable is a larger class; a schedule that is view but not conflict serializable has a *blind write*.

| Schedule | Meaning |
|---|---|
| Recoverable | If Tj reads from Ti, Ti commits before Tj commits |
| Cascadeless (ACA) | Reads only committed data |
| Strict | No read or write of an item until its last writer commits or aborts |

Strict ⊂ cascadeless ⊂ recoverable.

#### Concurrency control

- **2PL:** growing phase, then shrinking phase. Guarantees conflict serializability; **deadlock is possible**.
- **Strict 2PL:** holds exclusive locks until the end (avoids cascading rollback). **Rigorous:** holds all locks until the end. **Conservative:** takes all locks at the start (no deadlock).
- S lock is compatible only with S.
- **Timestamp ordering:** no deadlock. T reads X: reject if TS(T) < W-TS(X). T writes X: reject if TS(T) < R-TS(X) or TS(T) < W-TS(X). **Thomas write rule:** ignore an outdated write in the last case.
- **Deadlock prevention**

| | Older requests from younger | Younger requests from older |
|---|---|---|
| **Wait-die** | Older waits | Younger dies |
| **Wound-wait** | Older wounds (aborts) younger | Younger waits |

- **Optimistic (validation):** read, validate, write. Good when conflicts are rare.
- **MVCC:** keeps versions, so readers do not block writers.

#### Recovery

**Write-ahead logging:** the log goes to disk before the data page.

| Technique | Undo | Redo |
|---|---|---|
| Deferred update | No | Yes |
| Immediate update (general) | Yes | Yes |
| Immediate, all writes forced before commit | Yes | No |
| Shadow paging | No | No |

**Checkpoint** limits how much of the log is scanned. After a crash: transactions committed after the checkpoint are **redone**; those uncommitted are **undone**. **ARIES:** analysis, redo, undo.

#### Files and indexes

| Index | Ordered file? | Built on |
|---|---|---|
| Primary | Yes | Key (sparse, one entry for each block) |
| Clustering | Yes | Non-key |
| Secondary | No | Key or non-key; dense |

A file can have only **one** primary or clustering index, but many secondary ones.

| B-tree | B+ tree |
|---|---|
| Data pointers in all nodes | Data pointers only in leaves |
| No repeated keys | Keys repeated in internal nodes |
| Range search is awkward | Leaves linked: good for ranges |
| | Higher fan-out, less height |

**B+ tree of order p:** internal nodes have ⌈p/2⌉ to p children (the root at least 2).

**Hashing:** static (overflow chains); *extendible* (directory doubles, global and local depth); *linear* (no directory).

#### Query processing

Parse, translate to algebra, optimise, execute. **Heuristics:** do selections early, projections early, the most restrictive joins first, and avoid Cartesian products.

**Join cost in block transfers** (b_r, b_s blocks; n_r tuples; r is outer):

- Nested loop: n_r × b_s + b_r
- Block nested loop: b_r × b_s + b_r
- Hash join: about 3(b_r + b_s)

#### Enhanced models

| Model | Point |
|---|---|
| Object-oriented | Objects with identity (OID), classes, methods |
| Object-relational | Relational plus user-defined types and inheritance |
| Temporal | *Valid time* (true in the world), *transaction time* (stored); both: bitemporal |
| Deductive | Facts and rules (Datalog); can express recursion |
| Spatial/GIS | R-tree index |
| Multimedia | Content-based retrieval |
| Mobile | Disconnection, limited power, caching |
| Genome | Complex, fast-changing biological data |
| XML | Semi-structured; XPath, XQuery |

**Distributed databases:** *horizontal* fragmentation (rows; rebuild by union), *vertical* (columns with key; rebuild by join), replication, transparency. **Two-phase commit:** prepare/vote, then commit/abort; it can *block* if the coordinator fails.

**Security:** *discretionary* (GRANT/REVOKE), *mandatory* (labels; Bell-LaPadula: no read up, no write down), *role-based*. **SQL injection** is prevented mainly with parameterised queries.

#### Warehousing and mining

**Data warehouse (Inmon):** subject-oriented, integrated, time-variant, non-volatile. **ETL:** extract, transform, load. **Data mart:** for one department.

| OLTP | OLAP |
|---|---|
| Daily transactions | Analysis |
| Current, detailed, normalised | Historical, summarised, often denormalised |
| Short updates | Complex reads |

**Schemas:** *star* (fact table with denormalised dimensions), *snowflake* (normalised dimensions), *fact constellation* (several fact tables).

**OLAP operations:** roll-up (more summary), drill-down (more detail), slice (fix one dimension), dice (range on several), pivot (rotate).

n dimensions without hierarchies: **2ⁿ** cuboids.

**KDD steps:** cleaning, integration, selection, transformation, mining, evaluation, presentation.

| Task | Algorithms |
|---|---|
| Association | Apriori, FP-growth |
| Classification (supervised) | Decision tree (ID3: information gain; C4.5: gain ratio; CART: Gini), naive Bayes, k-NN, SVM |
| Clustering (unsupervised) | k-means, k-medoids, hierarchical, DBSCAN |
| Prediction | Regression |

**Apriori property:** every subset of a frequent itemset is frequent.

#### Big data and NoSQL

**Hadoop:** **HDFS** (NameNode holds metadata, DataNodes hold blocks; default block 128 MB, replication 3), **YARN** (resource management), **MapReduce** (map, shuffle and sort, reduce).

| NoSQL type | Example |
|---|---|
| Key-value | Redis, DynamoDB |
| Document | MongoDB, CouchDB |
| Column-family | Cassandra, HBase |
| Graph | Neo4j |

**CAP theorem:** when a network **partition** occurs, a distributed system must choose between consistency and availability. **BASE:** basically available, soft state, eventual consistency.

#### Further topics named in the official syllabus

**Update operations and violations:** *insert* can violate domain, key, entity and referential integrity. *Delete* can violate only referential integrity. *Update* of a primary key acts like a delete plus an insert.

**Languages and interfaces:** DDL, storage definition, view definition and DML. *Procedural* DML says how; *declarative* DML (SQL) says what.

**Stored procedures and functions:** named code kept in the database. A function returns a value and can be used in an expression; a procedure is called and may return through OUT parameters. A trigger is started by an event, not by a call.

**SQL injection:** user text becomes part of a command, such as `' OR '1'='1`. Defences: parameterised queries first, then input validation and least privilege.

**Concept hierarchy:** levels of detail, such as day < month < quarter < year or city < state < country. Roll-up climbs it, drill-down descends.

**More mining methods**

| Method | Idea |
|---|---|
| **Support vector machine** | Finds the separating hyperplane with the **maximum margin**. The nearest points are *support vectors*. *Kernels* handle data that are not linearly separable |
| **k-nearest neighbour** | "Lazy" learner: assigns the majority class of the k closest points. Small k is sensitive to noise; scale the features |
| **Hidden Markov model** | Hidden states produce visible symbols. Parameters: transition, emission, initial probabilities. *Forward* algorithm: probability of a sequence; **Viterbi**: most likely state path; **Baum-Welch**: learning |
| **Regression** | Predicts a number. Least squares line y = a + bx; *logistic* regression is for classes |
| **Summarisation** | Compact description: averages, reports |
| **Dependency modelling** | Finds dependencies among variables, for example a Bayesian network |
| **Link analysis** | Uses links among items: **PageRank**, HITS (hubs and authorities) |
| **Sequence analysis** | Ordered patterns: "phone, then case, then charger" (GSP, PrefixSpan) |
| **Social network analysis** | *Degree*, *closeness* and *betweenness* centrality; communities |

*k-NN example.* The three nearest neighbours of a point have classes A, B, A. With k = 3 it is **A**.

**Types of big data:** structured (tables), semi-structured (JSON, XML, logs), unstructured (text, images, video). **Architecture:** sources, ingestion, storage, processing (*batch* or *stream*), analysis, presentation. The *Lambda* architecture has batch, speed and serving layers; *Kappa* uses streams only.

**MapReduce word count:** map sends (word, 1) for every word; shuffle groups equal words; reduce adds them. A *combiner* does a local reduce to save network traffic.

**NoSQL practice:** design tables by the *queries* expected, denormalise, and avoid joins. **Indexing:** partition key (which node), sort/clustering key (order within a partition), secondary index. Many stores use **LSM trees** (fast writes) with *Bloom filters* (may give a false positive, never a false negative). **Sharding** splits data by range or hash; *consistent hashing* moves few keys when a node joins. **In the cloud:** managed services such as DynamoDB, Bigtable, Cosmos DB.

**Quorum:** with N replicas, reads see the latest write if **R + W > N**. Example: N = 3, W = 2, R = 2 works, since 4 > 3.

### Comparison to remember

| 3NF | BCNF |
|---|---|
| Allows X → A if A is prime | Never allows it unless X is a super key |
| Always dependency preserving possible | Not always |

### Formulas

- Support(A ⇒ B) = P(A ∪ B together); confidence = support(A and B)/support(A); lift = confidence/support(B).
- Entropy = −Σ pᵢ log₂ pᵢ; Gini = 1 − Σ pᵢ².
- Blocking factor = ⌊block size/record size⌋. Blocks = ⌈records/bfr⌉.
- Serial schedules of n transactions: n!. Schedules of transactions with n₁, n₂ operations: (n₁ + n₂)!/(n₁! n₂!).

### Solved examples

**1. Candidate key.** R(A,B,C,D,E); A→B, BC→D, D→E. A and C never appear on the right. (AC)⁺ = A,C,B,D,E. The only key is **AC**. A→B is a partial dependency, so R is only in **1NF**.

**2. 3NF but not BCNF.** R(S,T,C): ST→C, C→T. Keys ST and SC. In C→T, C is not a super key but T is prime. So **3NF, not BCNF**.

**3. Lossless?** R(A,B,C), A→B. Into (A,B), (A,C): common attribute A determines AB. **Lossless**.

**4. Serializability.** r1(X) w2(X) w1(X). T1 reads X before T2 writes (T1→T2), T2 writes before T1 writes (T2→T1). Cycle: **not conflict serializable**.

**5. B+ tree order.** Block 1024 B, key 12 B, block pointer 8 B. p pointers and p − 1 keys: 8p + 12(p − 1) ≤ 1024, so p ≤ 1036/20 = 51.8. **p = 51**.

**6. Primary index.** 30,000 records of 100 B, block 1024 B, unspanned: bfr 10, 3000 blocks. Index entry 15 B: 68 per block, so ⌈3000/68⌉ = 45 blocks. Binary search ⌈log₂45⌉ = 6, plus 1 = **7 accesses**.

**7. Association.** 100 baskets; 40 have bread, 30 butter, 24 both. bread ⇒ butter: support **24%**, confidence 24/40 = **60%**, lift 0.6/0.3 = **2**.

**8. Division.** Enrolled = {(s1,c1),(s1,c2),(s2,c1)}, Courses = {c1,c2}. Enrolled ÷ Courses = **{s1}**.

**9. Entropy.** 4 yes and 4 no: **1 bit**. All yes: **0**.

**10. NULL.** Column values 10, NULL, 20. COUNT(*) = 3, COUNT(col) = 2, AVG(col) = **15**, not 10.

### Common traps

- 2NF concerns *non-prime* attributes and *any* candidate key.
- 2PL ensures serializability, not freedom from deadlock.
- In wait-die and wound-wait, the *younger* transaction is always the one rolled back.
- HAVING without GROUP BY treats all rows as one group.
- π removes duplicates; SELECT does not unless DISTINCT is used.
- CAP does not mean "choose any two at all times"; the choice arises during a partition.

### Memory aids

- 3NF: "the key, the whole key, and nothing but the key."
- Wait-**die**: young **dies**. **Wound**-wait: old **wounds**.

### Quick revision

- Logical independence is harder than physical.
- Weak entity: owner's key + partial key.
- Closure finds keys.
- Acyclic precedence graph = conflict serializable.
- Strict ⊂ cascadeless ⊂ recoverable.
- B+ tree: data at leaves, linked.
- Star: denormalised dimensions. Snowflake: normalised.
- HDFS: NameNode metadata, DataNode data.
