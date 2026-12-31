# Requirements

Writing down what the user needs: functional, non-functional, use cases, data-flow diagrams, SRS

## Start

### The idea in one minute

You tell a tailor, "Make me something nice." The result will disappoint you. "Blue cotton shirt, size 40, by Friday" works. Requirements are the clear order given to software makers.

### Words you need first

| Word | Meaning |
|---|---|
| **Requirement** | what the software must do or be |
| **Elicitation** | drawing out wishes |
| **Actor** | someone who uses the system |
| **Use case** | one goal of an actor |
| **SRS** | the document with all requirements |

### The whole picture

```mermaid
flowchart TD
N0["Elicit"]
N1["Analyse"]
N2["Specify"]
N3["Review"]
N4["Manage changes"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N0
```

### Functional requirements

What the system does.

**Example:** "The student can download the hall ticket."

**Where it is used**

- The basis for use cases and black-box tests

### Non-functional requirements

How well it does it: speed, safety, ease, availability.

**Example:** "The page opens within 2 seconds for 1,000 users."

**Disadvantages and limits**

- Often forgotten, and costly to add later

**Where it is used**

- The basis for performance and security tests

> **Common mistake:** Write numbers. "Fast" cannot be tested.

### Eliciting requirements

Interview, questionnaire, watching people at work, workshop, prototype.

**Disadvantages and limits**

- People do not always know what they want
- Different people want different things

### Developing use cases

Tell a story: who, what goal, normal steps, what can go wrong.

```mermaid
flowchart LR
S((Student)) --> A([Apply for exam])
S --> B([Download hall ticket])
O((Officer)) --> C([Check application])
```

**Advantages**

- Easy for customers to check

**Disadvantages and limits**

- Does not show non-functional needs well

### Requirement analysis and modelling

Turn words into pictures: data flow diagram, ER diagram, class, state and activity diagrams.

**Main points**

- **DFD:** how data moves
- **State diagram:** how one object changes

**Advantages**

- Finds gaps early

### Requirements review

Several people read the document to find unclear, missing or conflicting points.

**Advantages**

- The cheapest time to correct a mistake

### SRS document

The agreement between customer and developer: what is to be built, and not how.

**Main points**

- Correct
- Complete
- Clear
- Consistent
- Testable
- Traceable

**Where it is used**

- Basis for design, testing, cost and contract

## Lesson

### First walk-through

A **requirement** is something the software must do or be. Mistakes here are the costliest, because everything else is built on them.

```mermaid
flowchart TD
  N0["Elicit: ask"] --> N1
  N1["Analyse: sort and settle conflicts"] --> N2
  N2["Specify: write the SRS"] --> N3
  N3["Validate: check with the user"] --> N4
  N4["Manage: control changes"]
```

- **Functional:** what it does. "The user can book a ticket."
- **Non-functional:** how well it does it. "A page opens in 2 seconds." This covers speed, safety and ease of use.

**Steps:** **elicitation** (collect, by interviews and watching), **analysis** (find conflicts and gaps), **specification** (write the SRS), **validation** (check with the user) and **management** (handle changes).

The **SRS** (software requirements specification) is the agreed document. A good one is correct, complete, clear (only one meaning), consistent, testable and traceable.

**Tools for drawing needs:**

- **Use case diagram:** who (actor) does what. A stick figure "Customer" linked to "Withdraw cash".
- **Data-flow diagram (DFD):** how data moves. Circle = process, arrow = data, open box = store, rectangle = outsider. **Level 0** (context diagram) shows the whole system as one circle.
- **Data dictionary:** the meaning of every data item.
- **State diagram:** how something changes, such as an order from "placed" to "delivered".

**Worked example.** "The system should be fast" cannot be tested. Rewrite: "Search results appear within 2 seconds for 95% of searches." Now it can.

**Exam tip.** A DFD shows the flow of data. It does not show order, loops or decisions; a flowchart does.

**Quick check.** "Passwords must be stored encrypted." Functional or non-functional?

<details>
<summary>Show the answer</summary>

Usually non-functional (security).

</details>

### Functional and non-functional, with an example

```mermaid
flowchart LR
  R["Requirements"] --> N0["Functional: what it does"]
  R --> N1["Non-functional: how well it does it"]
  R --> N2["Domain: rules of the field"]
```

For an online exam system:

| Functional | Non-functional |
|---|---|
| A student can start a test | 10,000 students at the same time |
| Answers are saved | Saved within 1 second |
| The result is shown | Only the student can see it |

**Domain requirements** come from the field itself, such as "marks must follow university rules".

### Collecting requirements

| Method | Good for |
|---|---|
| Interview | Details from one person |
| Questionnaire | Many people |
| Observation | What people really do, not what they say |
| Brainstorming | New ideas |
| JAD / FAST meeting | Users and developers agree together |
| Prototype | Unclear needs |

**Quality function deployment (QFD)** sorts needs into **normal** (asked for), **expected** (so obvious that nobody says it) and **exciting** (a pleasant surprise).

### Ethnography

In **ethnography** an analyst joins the workplace and watches people for some time. It shows what they **really** do, including habits nobody mentions. It is weak for finding completely new features. The **SRS** then records both functional and non-functional needs.

### Writing a use case

**Use case:** Withdraw cash. **Actor:** Customer. **Before:** the card is valid.

1. The customer enters the PIN.
2. The system checks it.
3. The customer enters an amount.
4. The system checks the balance and gives the cash.

**Other paths:** 2a. Wrong PIN: ask again, three times at most. 4a. Too little money: show a message.

**«include»** means always used (check PIN). **«extend»** means used sometimes (print a receipt).

### Analysis models

- **Scenario-based:** use cases, activity diagrams.
- **Class-based:** classes, **CRC cards** (class, responsibility, collaborator). Quick trick: nouns become classes, verbs become methods.
- **Flow-oriented:** data-flow diagrams.
- **Behavioural:** state and sequence diagrams.

**DFD rules:** data cannot go straight from one store to another, or from an outsider to a store; a process must lie between. When a circle is opened at the next level, its inputs and outputs must stay the same (**balancing**).

```mermaid
flowchart LR
  S[Student] -->|application| P((Admission system)) -->|admission letter| S
  P -->|fee details| A[Accounts office]
```

### The SRS document and its review

Usual parts (IEEE 830 style): introduction, overall description, specific requirements (functional, performance, interfaces, limits), appendix.

**Review questions:** Is anything missing? Can it be read in two ways? Do two needs clash? Can it be tested? Where did it come from?

A **traceability matrix** links each need to its design, code and test, so nothing is forgotten.

### The five checks on requirements

| Check | Question |
|---|---|
| **Validity** | Is this what the users really need? |
| **Consistency** | Do any two requirements disagree? |
| **Completeness** | Is every wanted function and limit there? |
| **Realism** | Can we build it with our money, time and tools? |
| **Verifiability** | Can we test it later? |

**Ways to check:** reviews by a mixed team, a prototype, and writing test cases early.

**Integrated product team (IPT):** people from all sides (users, designers, testers, maintainers) work as one team. In a software IPT they collect the needs, specify the software and plan the work together.

### Jackson's three kinds of statements; good SRS words

Michael Jackson says a description of needs contains **designations** (what our words point to in the real world), **definitions** (new words made from them) and **refutable assertions** (claims that could turn out false).

| SRS quality | Meaning |
|---|---|
| Correct | Says what the customer really needs |
| Unambiguous | Only one meaning |
| Consistent | No two parts disagree |
| Verifiable | Can be checked at a sensible cost |
| Traceable | Each need has a source and a number |

**Traceability tables:** features, source, dependency, subsystem, interface.

## Examples

### What kind of requirement or step is it?

Functional says what the system does. Non-functional says how well.

**1.** The system shall print a receipt.

<details><summary>Show the working</summary>

- It is an action of the system.
- **Functional**

</details>

**2.** A page shall open within 2 seconds.

<details><summary>Show the working</summary>

- It says how fast.
- **Non-functional (performance)**

</details>

**3.** A student can search for a book by its title.

<details><summary>Show the working</summary>

- It is a service to the user.
- **Functional**

</details>

**4.** The system shall work 99.9% of the time.

<details><summary>Show the working</summary>

- It is a quality.
- **Non-functional (reliability, availability)**

</details>

**5.** Passwords shall be stored as hashes.

<details><summary>Show the working</summary>

- It is about safety, not about a service.
- **Non-functional (security)**

</details>

**6.** The system shall be written in Java.

<details><summary>Show the working</summary>

- It limits how you build.
- **Non-functional (constraint)**

</details>

**7.** The system shall follow the data protection law.

<details><summary>Show the working</summary>

- It comes from outside the project.
- **Non-functional (external)**

</details>

**8.** The bank charges a fee when the balance goes below ₹1,000.

<details><summary>Show the working</summary>

- It comes from the field of work.
- **Domain requirement**

</details>

**9.** "The system shall be easy to use." What is wrong?

<details><summary>Show the working</summary>

- Better: "A new user can book a ticket in 3 minutes."
- **It cannot be tested**

</details>

**10.** "The report shall be fast and small." What is wrong?

<details><summary>Show the working</summary>

- Give numbers for time and size.
- **It is not clear**

</details>

**11.** One line says "log out after 5 minutes" and another says "never log out".

<details><summary>Show the working</summary>

- The two lines cannot both be true.
- **Not consistent**

</details>

**12.** The analyst sits in the office and watches people work.

<details><summary>Show the working</summary>

- It finds needs that people forget to say.
- **Ethnography (observation)**

</details>

**13.** Users, developers and managers meet in one workshop.

<details><summary>Show the working</summary>

- Problems are solved together.
- **JAD (joint application development)**

</details>

**14.** The same questions go to 500 users.

<details><summary>Show the working</summary>

- It is good for many people far apart.
- **Questionnaire**

</details>

**15.** A picture shows actors and what they want to do.

<details><summary>Show the working</summary>

- An actor can also be another system.
- **Use case diagram**

</details>

**16.** A picture shows how data moves between processes and stores.

<details><summary>Show the working</summary>

- It does not show the order of steps.
- **Data flow diagram (DFD)**

</details>

**17.** Which DFD level shows the system as one circle?

<details><summary>Show the working</summary>

- Some books give this name to the next level, so check.
- **Level 0, the context diagram**

</details>

**18.** The document that lists all agreed needs.

<details><summary>Show the working</summary>

- It is the base for design and testing.
- **SRS (software requirements specification)**

</details>

**19.** Checking that these are the needs that the customer really has.

<details><summary>Show the working</summary>

- "Are we building the right product?"
- **Requirements validation**

</details>

**20.** A table links each need to its design, code and test.

<details><summary>Show the working</summary>

- It shows what a change will touch.
- **Traceability matrix**

</details>

## Remember

### Requirements

**Start here.** If the map is wrong, driving faster does not help. A mistake in requirements costs little to correct on paper and very much after delivery.

| Functional | Non-functional |
|---|---|
| **What** it does | **How well** |
| "Transfer money between accounts" | "Answer within 2 seconds for 1,000 users" |

Non-functional kinds: *product* (speed, security), *organisational* (standards), *external* (law). They must be **measurable**: not "fast" but "2 seconds".

**Steps:** inception → elicitation → elaboration → negotiation → specification → validation → management.

**Elicitation:** interviews, questionnaires, observation, workshops (JAD), prototypes, brainstorming. **Quality function deployment** sorts needs into *normal*, *expected* (not said, but missed) and *exciting*.

#### Use cases

A use case tells how an *actor* reaches a goal.

```mermaid
flowchart LR
  C((Customer)) --> W([Withdraw cash])
  C --> B([Check balance])
  W -.->|include| A([Check PIN])
  B -.->|include| A
  R([Print receipt]) -.->|extend| W
```

- **Include:** always happens. The arrow points *to* the shared case.
- **Extend:** sometimes happens. The arrow points *to the base* case.

An actor is a *role* and may be another system.

#### Analysis models

| View | Diagrams |
|---|---|
| Scenario | Use case, activity |
| Class | Class, CRC cards |
| Behaviour | State, sequence |
| Flow | Data flow diagram |

**Data flow diagram:** process (circle), flow (arrow), store (two lines), outside entity (box). Level 0, the *context diagram*, shows the whole system as **one** process. **Balancing:** inputs and outputs must match between levels. It shows no order of time, no loops and no decisions.

**Other tools:** decision table (n yes/no conditions give 2ⁿ rules), decision tree, data dictionary.

#### SRS

The Software Requirements Specification is the agreement between client and developer (IEEE 830; now ISO/IEC/IEEE 29148). It should be *correct, unambiguous, complete, consistent, ranked, verifiable, modifiable, traceable*. It says **what**, not **how**.

**Review:** clients and developers look for gaps, conflicts and vague words such as "user-friendly".

## Recall

**"The system must be available 99.9% of the time." Functional or not?**

**Non-functional**.

---

**A decision table has 4 yes/no conditions. How many rules cover all cases?**

**16**.
