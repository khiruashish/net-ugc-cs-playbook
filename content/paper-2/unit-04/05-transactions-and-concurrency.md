# Transactions and concurrency

Many users at once without mistakes: ACID, serializability, locks, recovery

## Start

### The idea in one minute

You send ₹500 to a friend. The bank takes ₹500 from you and adds ₹500 to the friend. If power fails between the two steps, the money must not vanish. Both happen, or neither.

### Words you need first

| Word | Meaning |
|---|---|
| **Transaction** | steps that count as one unit |
| **Commit** | make permanent |
| **Rollback** | undo |
| **Schedule** | the order of steps of many transactions |
| **Lock** | permission to use an item |
| **Log** | diary of changes |

### The whole picture

```mermaid
stateDiagram-v2
[*] --> Active
Active --> PartiallyCommitted
PartiallyCommitted --> Committed
Active --> Failed
PartiallyCommitted --> Failed
Failed --> Aborted
```

### Transaction processing and ACID

Atomic: all or nothing. Consistent: rules stay true. Isolated: as if alone. Durable: stays after a crash.

**Advantages**

- Safe data with many users and failures

**Disadvantages and limits**

- Logs and locks take time

**Where it is used**

- Banks, ticket booking, online shops

### Problems when many work together

Lost update: one writes over another. Dirty read: reading what may be undone. Unrepeatable read: a second look gives another value. Phantom: new rows appear.

**Where it is used**

- Explains why isolation levels exist

### Serialisability

A mixed schedule is correct if it has the same effect as running the transactions one after another. Draw a precedence graph; no cycle means conflict serialisable.

**Advantages**

- A clear test for correct mixing

**Disadvantages and limits**

- Strict order lowers the number of transactions at one time

### Lock-based control

Shared lock for reading, exclusive lock for writing. Two-phase locking: first only take locks, then only release them.

```mermaid
flowchart LR
N0["Take locks"]
N1["Lock point: all locks held"]
N2["Release locks"]
N3["End"]
N0 --> N1
N1 --> N2
N2 --> N3
```

**Advantages**

- Guarantees serialisable schedules

**Disadvantages and limits**

- Waiting
- Deadlock

### Timestamp and optimistic control

Timestamps let the older one win and restart the loser. Optimistic control works freely and checks at the end.

**Advantages**

- No deadlock

**Disadvantages and limits**

- Restarts waste work when there are many conflicts

### Database recovery

The log is written before the data (write-ahead). After a crash: redo what was committed, undo what was not. A checkpoint shortens the work.

**Picture it:** Saving a game, so that you need not start at level one.

**Advantages**

- Survives power cuts

**Disadvantages and limits**

- The log takes space and time

### Object and object-relational databases

Object databases store objects of a language directly. Object-relational ones add new types, methods and inheritance to tables.

**Advantages**

- Good for drawings, maps and complex parts

**Disadvantages and limits**

- **Object databases:** few standards and tools

### Security and authorisation: the basics

Who are you (authentication) and what may you do (authorisation)? GRANT gives and REVOKE takes back.

**Main points**

- **Discretionary:** the owner decides
- **Mandatory:** by secrecy levels
- **Role-based:** by job

**Advantages**

- Each person sees only what is needed

**Disadvantages and limits**

- Too many separate rights become confusing; roles help

## Lesson

### First walk-through

A **transaction** is a group of steps that must all happen or none. Sending ₹500: take from A, add to B. If the power fails in between, both must be undone.

**ACID:**

- **Atomicity:** all or nothing.
- **Consistency:** the rules stay true.
- **Isolation:** transactions do not disturb each other.
- **Durability:** once saved, it stays saved.

**Problems when many run together:** **lost update** (one overwrites the other), **dirty read** (reading unsaved data), **unrepeatable read** (the value changes between two reads), **phantom** (new rows appear).

A **schedule** is the order of steps. It is **serializable** if the result equals running them one by one. **Test:** draw an arrow from Ti to Tj when an earlier step of Ti conflicts with a later step of Tj. Steps conflict if they are in different transactions, use the same item, and at least one writes. **No loop means conflict-serializable.**

**Worked example.** Schedule: R1(A), W2(A), W1(A). R1 before W2 gives T1→T2. W2 before W1 gives T2→T1. There is a loop, so it is not conflict-serializable.

**Locks:** **shared** for reading, **exclusive** for writing. **Two-phase locking (2PL):** first only take locks, then only release them. It ensures serializability, but deadlock can still happen. **Timestamp ordering** uses arrival time and has no deadlock.

**Recovery:** a **log** is written before the data. After a crash, **redo** finished work and **undo** unfinished work. A **checkpoint** shortens this.

**Exam tip.** Strict 2PL holds write locks until the end, which prevents cascading rollbacks.

**Quick check.** Which ACID property covers a crash after "payment successful"?

<details>
<summary>Show the answer</summary>

Durability.

</details>

### Transaction states

```mermaid
stateDiagram-v2
  [*] --> Active
  Active --> PartiallyCommitted: last step done
  PartiallyCommitted --> Committed: saved
  Active --> Failed
  PartiallyCommitted --> Failed
  Failed --> Aborted: undone
```

**Commit** makes the changes permanent. **Rollback** undoes them.

### Schedules: view and conflict serialisable

A **serial** schedule runs one transaction fully, then the next. A **conflict-serialisable** schedule can be turned into a serial one by swapping steps that do not conflict. **View-serialisable** is wider: each read sees the same value and the last writes match.

**Worked example.** The number of serial schedules of n transactions is n!. For 3 it is 6.

**Worked example.** The number of ways to mix T1 with 2 steps and T2 with 3 steps is 5!/(2! 3!) = 10.

### Drawing the precedence graph, worked

S: R1(X), R2(Y), W1(Y), W2(X).

```mermaid
flowchart TD
  N0["One node for each transaction"] --> N1
  N1["Find conflicting pairs"] --> N2
  N2["Draw an arrow from the earlier to the later"] --> N3
  N3["Cycle? Not serialisable"] --> N4
  N4["No cycle? Serialisable"]
```

- R2(Y) before W1(Y): T2 → T1.
- R1(X) before W2(X): T1 → T2.

A loop: **not** conflict-serialisable.

S′: R1(X), W1(X), R2(X), W2(X), R1(Y), W1(Y). The only conflicts are on X: T1 → T2. No loop: it equals T1, T2.

### Recoverable, cascadeless and strict

If T2 reads what T1 wrote and T1 then fails, T2 used a wrong value.

- **Recoverable:** T2 commits only after T1 commits.
- **Cascadeless:** T2 reads only committed data.
- **Strict:** T2 neither reads nor overwrites uncommitted data.

Strict is inside cascadeless, which is inside recoverable.

### Locking in detail

```mermaid
flowchart LR
  G["Growing phase: only take locks"] --> P["Lock point"]
  P --> S["Shrinking phase: only release locks"]
```

| Held → wanted | Shared | Exclusive |
|---|---|---|
| **Shared** | Yes | No |
| **Exclusive** | No | No |

- **Basic 2PL:** take all locks before releasing any.
- **Strict 2PL:** hold exclusive locks until commit. **Rigorous 2PL:** hold all locks until commit.
- **Conservative 2PL:** take all locks before starting, so there is no deadlock.

**Deadlock rules by age:** **wait-die:** an older one waits, a younger one is restarted. **Wound-wait:** an older one forces the younger to restart, and a younger one waits.

**Granularity:** you may lock a row, page, table or whole database. Small locks allow more users but need more bookkeeping.

### Intention locks

Locking one row should warn those who want the whole table. **Intention locks** are put on the bigger item first.

- **IS:** I will read some rows. **IX:** I will write some rows. **SIX:** I read all and write some.

| Held → wanted | IS | IX | S | SIX | X |
|---|---|---|---|---|---|
| **IS** | Yes | Yes | Yes | Yes | No |
| **IX** | Yes | Yes | No | No | No |
| **S** | Yes | No | Yes | No | No |
| **SIX** | Yes | No | No | No | No |
| **X** | No | No | No | No | No |

Lock from the top down (table, page, row) and release from the bottom up.

**Steps of write_item(X):** find the disk block → copy it to a buffer if it is not there → change X in the buffer → write the buffer to disk, now or later.

**Wait-for graph** finds deadlocks; **precedence graph** tests serialisability.

### Timestamp, optimistic and multiversion methods

**Timestamp ordering:** each transaction gets a number at the start. A read is refused if a younger one has already written the item. A write is refused if a younger one has already read or written it. **Thomas's write rule** simply ignores an outdated write.

**Optimistic (validation):** work freely on private copies, check for clashes at the end. Good when clashes are rare.

**Multiversion (MVCC):** keep old versions, so readers never wait for writers.

### The phantom problem and predicate locks

T1 counts all employees with salary above 50,000. T2 adds a new one. T1 counts again and finds one more: a **phantom**. Locking the rows that exist does not help, because the new row was not there to lock.

**Cures:** **predicate lock** (lock the condition "salary > 50,000"), **index locking** (lock that part of the index), or lock the whole table.

### The phantom, and Thomas's write rule

**Phantom:** you count the rows with "city = Pune", another transaction **inserts** one, and your second count is different. Locking the rows you saw does not help, because the new row was not there. Lock the index range.

**Timestamp ordering:** never a deadlock, because nobody waits. **Thomas's rule:** an old write that a newer write has already replaced is skipped. This allows some schedules that are not conflict serialisable.

**Conservative 2PL** takes all locks at the start: no deadlock. **Strict 2PL** keeps write locks to the end.

### Recovery with logs, worked

The log holds: T1 start; T1 A: 100 → 50; T1 commit; T2 start; T2 B: 20 → 70; **crash**.

```mermaid
flowchart TD
  C["Crash: read the log"] --> Q{"Is COMMIT in the log?"}
  Q -->|Yes| R["Redo it"]
  Q -->|No| U["Undo it"]
```

- T1 committed, so **redo** it: A = 50.
- T2 did not, so **undo** it: B = 20.

**Deferred update** writes data only after commit: only redo is needed. **Immediate update** may write earlier: both undo and redo are needed. **Shadow paging** keeps an old page table to return to. **ARIES** works in three phases: analysis, redo, undo.

### Isolation levels and security

| SQL level | Dirty read | Unrepeatable read | Phantom |
|---|---|---|---|
| Read uncommitted | Possible | Possible | Possible |
| Read committed | No | Possible | Possible |
| Repeatable read | No | No | Possible |
| Serializable | No | No | No |

**Security:** **discretionary** control uses GRANT and REVOKE. **Mandatory** control gives labels such as secret and top secret: no read up, no write down (**Bell-LaPadula**). **Role-based** control gives rights to jobs, not people. **Statistical database security** stops people from working out one person's data from totals.

## Examples

### Conflict serialisability

Two steps conflict when they are from different transactions, on the same item, and at least one is a write. Draw an arrow from the earlier to the later.

**1.** Is this schedule conflict serialisable? R₁(X), W₁(X), R₃(Y), W₂(X), R₃(X)

<details><summary>Show the working</summary>

- T₁ → T₂, because of R₁(X) before W₂(X)
- T₁ → T₃, because of W₁(X) before R₃(X)
- T₂ → T₃, because of W₂(X) before R₃(X)
- There is no cycle. **Yes**, same as T₁ then T₂ then T₃

</details>

**2.** Is this schedule conflict serialisable? W₃(Y), R₃(Y), W₁(X), W₂(Y), W₃(Y)

<details><summary>Show the working</summary>

- T₃ → T₂, because of W₃(Y) before W₂(Y)
- T₂ → T₃, because of W₂(Y) before W₃(Y)
- The arrows make a cycle. **No**

</details>

**3.** Is this schedule conflict serialisable? W₁(Y), R₂(X), R₃(X), W₁(Y), W₂(X), R₁(Y)

<details><summary>Show the working</summary>

- T₃ → T₂, because of R₃(X) before W₂(X)
- There is no cycle. **Yes**, same as T₁ then T₃ then T₂ or T₃ then T₁ then T₂ or T₃ then T₂ then T₁

</details>

**4.** Is this schedule conflict serialisable? W₁(X), R₁(Y), W₂(X), R₂(X), R₁(Y), W₂(Y), R₁(X)

<details><summary>Show the working</summary>

- T₁ → T₂, because of W₁(X) before W₂(X)
- T₂ → T₁, because of W₂(X) before R₁(X)
- The arrows make a cycle. **No**

</details>

**5.** Is this schedule conflict serialisable? R₁(X), W₂(X), R₁(X), W₂(X), R₃(Y)

<details><summary>Show the working</summary>

- T₁ → T₂, because of R₁(X) before W₂(X)
- T₂ → T₁, because of W₂(X) before R₁(X)
- The arrows make a cycle. **No**

</details>

**6.** Is this schedule conflict serialisable? R₁(X), W₁(Y), R₁(X), W₂(X), W₂(Y)

<details><summary>Show the working</summary>

- T₁ → T₂, because of R₁(X) before W₂(X)
- There is no cycle. **Yes**, same as T₁ then T₂

</details>

**7.** Is this schedule conflict serialisable? R₂(Y), W₂(Y), R₁(X), W₂(Y), R₁(Y), W₂(X), W₁(Y)

<details><summary>Show the working</summary>

- T₂ → T₁, because of R₂(Y) before W₁(Y)
- T₁ → T₂, because of R₁(X) before W₂(X)
- The arrows make a cycle. **No**

</details>

**8.** Is this schedule conflict serialisable? W₁(Y), R₂(X), W₁(X), W₂(X), R₁(X), R₂(Y), R₁(X)

<details><summary>Show the working</summary>

- T₁ → T₂, because of W₁(Y) before R₂(Y)
- T₂ → T₁, because of R₂(X) before W₁(X)
- The arrows make a cycle. **No**

</details>

**9.** Is this schedule conflict serialisable? W₂(X), W₁(X), W₂(X), W₂(Y), W₁(X), R₂(Y)

<details><summary>Show the working</summary>

- T₂ → T₁, because of W₂(X) before W₁(X)
- T₁ → T₂, because of W₁(X) before W₂(X)
- The arrows make a cycle. **No**

</details>

**10.** Is this schedule conflict serialisable? R₁(Y), R₃(Y), W₂(X), W₃(Y), R₂(Y), W₁(X), W₃(Y)

<details><summary>Show the working</summary>

- T₁ → T₃, because of R₁(Y) before W₃(Y)
- T₂ → T₁, because of W₂(X) before W₁(X)
- T₃ → T₂, because of W₃(Y) before R₂(Y)
- T₂ → T₃, because of R₂(Y) before W₃(Y)
- The arrows make a cycle. **No**

</details>

**11.** Is this schedule conflict serialisable? R₁(Y), R₃(Y), R₂(Y), R₂(X), W₂(Y)

<details><summary>Show the working</summary>

- T₁ → T₂, because of R₁(Y) before W₂(Y)
- T₃ → T₂, because of R₃(Y) before W₂(Y)
- There is no cycle. **Yes**, same as T₁ then T₃ then T₂ or T₃ then T₁ then T₂

</details>

**12.** Is this schedule conflict serialisable? W₁(Y), W₁(X), R₁(Y), R₁(X), R₁(Y), W₂(X), W₁(Y)

<details><summary>Show the working</summary>

- T₁ → T₂, because of W₁(X) before W₂(X)
- There is no cycle. **Yes**, same as T₁ then T₂

</details>

**13.** Is this schedule conflict serialisable? W₂(X), R₁(X), R₂(Y), W₂(X), W₁(X)

<details><summary>Show the working</summary>

- T₂ → T₁, because of W₂(X) before R₁(X)
- T₁ → T₂, because of R₁(X) before W₂(X)
- The arrows make a cycle. **No**

</details>

**14.** Is this schedule conflict serialisable? R₁(X), W₁(Y), R₁(Y), W₂(Y), W₁(Y), R₂(X)

<details><summary>Show the working</summary>

- T₁ → T₂, because of W₁(Y) before W₂(Y)
- T₂ → T₁, because of W₂(Y) before W₁(Y)
- The arrows make a cycle. **No**

</details>

**15.** Is this schedule conflict serialisable? R₂(X), W₁(Y), W₂(X), R₂(Y), R₁(X)

<details><summary>Show the working</summary>

- T₁ → T₂, because of W₁(Y) before R₂(Y)
- T₂ → T₁, because of W₂(X) before R₁(X)
- The arrows make a cycle. **No**

</details>

**16.** Is this schedule conflict serialisable? R₂(X), W₁(Y), R₃(X), R₂(Y), R₁(X)

<details><summary>Show the working</summary>

- T₁ → T₂, because of W₁(Y) before R₂(Y)
- There is no cycle. **Yes**, same as T₁ then T₂ then T₃ or T₁ then T₃ then T₂ or T₃ then T₁ then T₂

</details>

**17.** Is this schedule conflict serialisable? R₂(X), W₂(X), R₁(X), W₃(Y), R₂(X)

<details><summary>Show the working</summary>

- T₂ → T₁, because of W₂(X) before R₁(X)
- There is no cycle. **Yes**, same as T₂ then T₁ then T₃ or T₂ then T₃ then T₁ or T₃ then T₂ then T₁

</details>

**18.** Is this schedule conflict serialisable? W₂(Y), W₁(X), R₂(X), R₁(X), W₁(Y), R₂(Y)

<details><summary>Show the working</summary>

- T₂ → T₁, because of W₂(Y) before W₁(Y)
- T₁ → T₂, because of W₁(X) before R₂(X)
- The arrows make a cycle. **No**

</details>

**19.** Is this schedule conflict serialisable? W₁(Y), W₁(X), R₁(Y), R₁(X), W₂(X), R₂(X), W₁(X)

<details><summary>Show the working</summary>

- T₁ → T₂, because of W₁(X) before W₂(X)
- T₂ → T₁, because of W₂(X) before W₁(X)
- The arrows make a cycle. **No**

</details>

**20.** Is this schedule conflict serialisable? R₁(X), W₂(X), R₁(X), R₂(Y), R₁(X)

<details><summary>Show the working</summary>

- T₁ → T₂, because of R₁(X) before W₂(X)
- T₂ → T₁, because of W₂(X) before R₁(X)
- The arrows make a cycle. **No**

</details>

## Remember

### Transactions

**Start here.** Moving ₹500 from A to B has two steps. If the power fails between them, ₹500 disappears. A *transaction* makes the two steps one: all or nothing.

| Letter | Property | Kept by |
|---|---|---|
| A | Atomicity: all or nothing | Recovery (undo) |
| C | Consistency: rules stay true | Constraints and the programmer |
| I | Isolation: as if alone | Concurrency control |
| D | Durability: a commit survives a crash | Recovery (redo) |

```mermaid
stateDiagram-v2
  [*] --> Active
  Active --> PartlyCommitted: last step done
  PartlyCommitted --> Committed: log is on disk
  Active --> Failed
  PartlyCommitted --> Failed
  Failed --> Aborted: undone
```

### What goes wrong without isolation

| Problem | Story |
|---|---|
| Lost update | Both read 100. One writes 110, the other 120. The 110 is lost |
| Dirty read | T2 reads what T1 wrote; then T1 aborts |
| Unrepeatable read | T1 reads a row twice and gets two values |
| Phantom | T1 counts rows twice; a *new* row has appeared |

| SQL level | Dirty | Unrepeatable | Phantom |
|---|---|---|---|
| Read uncommitted | Possible | Possible | Possible |
| Read committed | No | Possible | Possible |
| Repeatable read | No | No | Possible |
| Serializable | No | No | No |

### Serializability

A schedule is *serializable* if its effect equals some one-after-another order.

**Conflict:** two operations of *different* transactions on the *same* item, at least one a **write**.

**Test.** Draw an arrow Ti → Tj for each conflict in which Ti comes first. **No cycle = conflict serializable.** A topological order gives the serial order.

**Worked example.** S: r1(A), w2(A), r2(B), w1(B)

- r1(A) before w2(A): T1 → T2.
- r2(B) before w1(B): T2 → T1.

```mermaid
flowchart LR
  T1((T1)) -->|A| T2((T2))
  T2 -->|B| T1
```

There is a cycle, so S is **not** conflict serializable.

**View serializable** is a wider class, but testing it is NP-complete. A schedule that is view but not conflict serializable always has a *blind write* (a write without reading).

### Recoverability

If T2 reads a value written by T1:

| Class | Rule |
|---|---|
| Recoverable | T1 commits before T2 commits |
| Cascadeless | T2 reads only after T1 has committed |
| Strict | T2 neither reads nor overwrites until T1 ends |

Strict ⊂ cascadeless ⊂ recoverable. Serializability is a *separate* question: a schedule can have one without the other.

### Locks

Shared (S) for reading, exclusive (X) for writing. Only S with S is compatible.

**Two-phase locking (2PL):** first only take locks (growing), then only release (shrinking).

| Kind | Rule | Serializable | No cascade | No deadlock |
|---|---|---|---|---|
| Basic | Two phases | Yes | No | No |
| Strict | X locks kept to the end | Yes | Yes | No |
| Rigorous | All locks kept to the end | Yes | Yes | No |
| Conservative | All locks taken at the start | Yes | No | **Yes** |

**Multiple granularity:** intention locks (IS, IX, SIX) on a table show that rows inside are locked.

### Deadlock

T1 has A and wants B. T2 has B and wants A. Detect it by a cycle in the *wait-for graph*. To prevent it, use age (timestamp):

| T asks for a lock that U holds | Wait-die | Wound-wait |
|---|---|---|
| T older | T waits | U is aborted (*wounded*) |
| T younger | T dies | T waits |

In both, the **younger** is the one aborted, and it restarts with its *old* timestamp so that it does not starve.

### Without locks

**Timestamp ordering.** Each item keeps its largest read time R and write time W.

- T reads X: refuse if TS(T) < W.
- T writes X: refuse if TS(T) < R or TS(T) < W. **Thomas write rule:** if only TS(T) < W, just skip the write.

There is no deadlock, but there may be starvation.

**Optimistic:** read, validate, write. Good when conflicts are rare. JPA's `@Version` is this idea. **MVCC:** keep old versions, so readers never block writers.

### Recovery

**Start here.** Memory is lost in a crash; the disk is not. So write what you are *going to do* in a log first: **write-ahead logging**.

**Worked example.** At the crash, the log has:

| Transaction | Log | Action |
|---|---|---|
| T1 | Committed **before** the checkpoint | Nothing |
| T2 | Active at the checkpoint, committed after | **Redo** |
| T3 | Active at the checkpoint, no commit | **Undo** |
| T4 | Started and committed after it | **Redo** |
| T5 | Started after it, no commit | **Undo** |

Undo goes *backwards*; redo goes *forwards*.

| Method | Undo | Redo |
|---|---|---|
| Deferred update | No | Yes |
| Immediate update | Yes | Yes |
| Shadow paging | No | No |

**ARIES:** analysis → redo (repeats *all* history) → undo.

**Steal** (uncommitted pages may go to disk) needs undo. **No-force** (committed pages may wait) needs redo.

### Security and authorisation

| Model | Who decides | Example |
|---|---|---|
| Discretionary (DAC) | The owner | GRANT SELECT ON emp TO ravi WITH GRANT OPTION |
| Mandatory (MAC) | Labels | Secret, confidential, public |
| Role-based (RBAC) | Job role | GRANT teller TO asha |

**Bell-LaPadula** protects *secrecy*: no read up, no write down. **Biba** protects *integrity*: no read down, no write up.

Also: views to hide columns, encryption, audit trails. **Statistical databases** must stop *inference*: an average over one person reveals that person.

**Expert note.** Snapshot isolation (used in MVCC products) stops all four problems in the first table, yet is not fully serializable: it allows *write skew*. Two doctors both check that another doctor is on call, and both go off duty.

## Recall

**Is r1(X), w1(X), r2(X), w2(X), r1(Y), w1(Y), r2(Y), w2(Y) conflict serializable?**

**Yes**, equal to T1, T2.

---

**How many conflicting pairs are in r1(A), w2(A), w1(A)?**

**2**: r1–w2 and w2–w1. The pair r1–w1 is one transaction.

---

**In wound-wait, an older transaction asks for a lock held by a younger one. What happens?**

The **younger is aborted**.

---

**Which 2PL is free from deadlock?**

**Conservative**.
