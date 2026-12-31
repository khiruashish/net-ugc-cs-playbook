# Arguments and propositions

## Start

### The idea in one minute

"It is raining, so take an umbrella." The first part is a reason and the second is what you conclude. Logic studies whether the reason really supports the conclusion.

### Words you need first

| Word | Meaning |
|---|---|
| **Premise** | a reason given |
| **Conclusion** | what the reasons support |
| **Proposition** | a sentence that is true or false |
| **Valid** | the conclusion must follow |
| **Sound** | valid and with true premises |

### The whole picture

```mermaid
flowchart LR
N0["Premise 1"]
N1["Premise 2"]
N2["Conclusion"]
N0 --> N1
N1 --> N2
```

### Structure of an argument

Find the conclusion first. Words like so, therefore and hence come before it. Words like because, since and as come before a premise.

**Where it is used**

- Debates, court cases, research, advertising

> **Common mistake:** A quarrel is not an argument in logic. An argument needs at least one premise and one conclusion.

### Deductive reasoning

The premises are meant to make the conclusion certain. It is judged as valid or invalid.

**Example:** All birds have feathers. A crow is a bird. So a crow has feathers.

**Advantages**

- Certain if valid and true

**Disadvantages and limits**

- Gives no information beyond the premises

### Inductive reasoning

The premises make the conclusion likely, not certain. It is judged as strong or weak.

**Example:** I saw 200 swans and all were white, so all swans are white. One black swan breaks it.

**Advantages**

- Gives new knowledge and predictions

**Disadvantages and limits**

- Can always fail
- Depends on the sample

### Categorical propositions: the basics

Four kinds of statement connect two groups.

**Main points**

- **A:** All S are P
- **E:** No S is P
- **I:** Some S are P
- **O:** Some S are not P

**Where it is used**

- The building blocks of every syllogism

> **Common mistake:** In logic "some" means at least one, and possibly all.

### Square of opposition: the basics

The square shows how the truth of A, E, I and O depend on each other for the same S and P.

**Main points**

- **Contradictory (A and O, E and I):** always opposite
- **Contrary (A and E):** not both true
- **Subcontrary (I and O):** not both false
- **Subaltern:** if A is true then I is true

**Example:** If "All cats are black" is true, "Some cats are not black" must be false.

**Advantages**

- From one true statement you learn about three others

**Disadvantages and limits**

- Some of its relations assume that the things really exist

### Uses of language

Language can inform (the bus is late), express feeling (what a day!) or direct (close the door). Logic deals with the informative use.

**Where it is used**

- Telling a fact from a feeling in news and advertisements

### Connotation and denotation

Denotation (extension) is the set of things a word points to. Connotation (intension) is the qualities they share.

**Example:** "Planet": denotation is Mercury to Neptune; connotation is a large round body that goes round a star.

**Where it is used**

- Making exact definitions

> **Common mistake:** When qualities increase, the number of things usually falls: "red electric car" fits fewer things than "car".

### Analogy: the basics

An analogy argues that two things alike in some ways are alike in another way.

**Example:** The heart is like a pump: good. "Employees are like nails, they work only when hit": bad.

**Advantages**

- Explains new ideas by known ones

**Disadvantages and limits**

- Weak if the likeness is not relevant

## Lesson

### What is an argument?

**Start here.** In daily life an argument is a quarrel. In logic it is a **claim with reasons**. The reasons are *premises*; the claim is the *conclusion*.

```mermaid
flowchart TD
  N0["Premise 1 + Premise 2"] --> N1
  N1["Therefore"] --> N2
  N2["Conclusion"]
```

> All servers need power. This machine is a server. **So** this machine needs power.

| Shows a premise | Shows a conclusion |
|---|---|
| because, since, for, as | therefore, so, hence, thus |

**Not arguments:** a report, an explanation of a known fact, a command, a conditional sentence alone ("If it rains, we stay").

### Valid, sound, strong

```mermaid
flowchart TD
  A{"Does the conclusion follow?"} -->|No| I["Invalid"]
  A -->|Yes| V["Valid"]
  V --> B{"Are the premises true?"}
  B -->|Yes| S["Sound"]
  B -->|No| U["Valid but not sound"]
```

| Word | Used for | Means |
|---|---|---|
| **True / false** | Statements | Fits the facts |
| **Valid** | Deductive arguments | If the premises were true, the conclusion **would have to be** true |
| **Sound** | Deductive arguments | Valid **and** true premises |
| Strong, cogent | Inductive arguments | Probable; probable with true premises |

**Trap.** Valid is about *form* only. "All fish can fly. All whales are fish. So all whales can fly" is **valid**, but not sound. What is impossible: valid, with true premises and a false conclusion.

| | Deductive | Inductive |
|---|---|---|
| Claims | Certainty | Probability |
| New facts | Cannot weaken it | Can weaken it |
| Goes beyond the premises | No | Yes |

**Kinds of induction:** generalisation, statistical, causal (Mill's methods), prediction, analogy.

### Argument forms

| Valid | Form |
|---|---|
| Modus ponens | If p, q. p. So q |
| Modus tollens | If p, q. Not q. So not p |
| Hypothetical syllogism | If p, q. If q, r. So if p, r |
| Disjunctive syllogism | p or q. Not p. So q |

| **Invalid** | Form |
|---|---|
| Affirming the consequent | If p, q. q. So p |
| Denying the antecedent | If p, q. Not p. So not q |

*Example.* "If it rains, the road is wet. The road is wet. So it rained." Invalid: a water tanker may have passed. More in [Mathematical logic](/content/paper-2/unit-01/01-mathematical-logic.md).

### Categorical propositions

A sentence about two classes, **S** (subject) and **P** (predicate).

| | Form | Quantity | Quality | Distributes |
|---|---|---|---|---|
| **A** | All S are P | Universal | Affirmative | S |
| **E** | No S are P | Universal | Negative | **S and P** |
| **I** | Some S are P | Particular | Affirmative | **None** |
| **O** | Some S are not P | Particular | Negative | P |

*Distributed* = the sentence speaks about **every** member of the class. **Memory aid:** *universals distribute the subject, negatives distribute the predicate*. The letters come from Latin: **A**ff**I**rmo, n**E**g**O**.

"Some" means **at least one**. It does not exclude "all".

#### Into standard form

| Daily sentence | Standard |
|---|---|
| Only members may enter | All who enter are **members** (A, turned round) |
| Not all that glitters is gold | Some glittering things are not gold (O) |
| Nobody but Ravi came | All who came are Ravi |
| Every student is not lazy | Unclear: "none is" or "not all are" |

#### Immediate inference

| Step | How | Valid for |
|---|---|---|
| **Conversion** | Exchange S and P | **E, I**; A only by limitation ("Some P are S"); O never |
| **Obversion** | Change the quality and replace P by non-P | **All four** |
| **Contraposition** | S → non-P, P → non-S | **A, O** |

*Example.* "All cats are animals." Obverse: "No cats are non-animals." Contrapositive: "All non-animals are non-cats." Wrong converse: "All animals are cats."

### Square of opposition

**Start here.** If "All buses are red" is true, what do you know about "Some buses are red" or "No buses are red"? The square answers.

![Square of opposition with A, E, I and O at its corners](/assets/diagrams/square-of-opposition.svg)

| Relation | Between | Can both be true? | Can both be false? |
|---|---|---|---|
| **Contradictory** | A–O, E–I | No | No |
| **Contrary** | A–E | No | **Yes** |
| **Subcontrary** | I–O | **Yes** | No |
| **Subaltern** | A → I, E → O | Truth goes *down*, falsity goes *up* | – |

| Given | A | E | I | O |
|---|---|---|---|---|
| A true | – | F | T | F |
| E true | F | – | F | T |
| I true | ? | F | – | ? |
| O true | F | ? | ? | – |
| A false | – | ? | ? | T |
| E false | ? | – | T | ? |
| I false | F | T | – | T |
| O false | T | F | T | – |

**Exam pattern.** "Which statement contradicts *All men are honest*?" The answer is "Some men are not honest", **not** "No men are honest".

**Expert note: Boole.** Modern logic does not assume that S has members. Then only the contradictories (the diagonals) remain. The *classical* square of the syllabus assumes that S exists.

### Language

| Use | Purpose | Example |
|---|---|---|
| **Informative** | Gives facts | "Water boils at 100 °C" |
| **Expressive** | Shows feelings | "What a lovely evening!" |
| **Directive** | Causes action | "Close the door" |
| Performative | Does it by saying it | "I promise" |

| | Denotation (extension) | Connotation (intension) |
|---|---|---|
| Is | The *things* named | The *properties* required |
| "Planet" | Mercury, Venus, … | Moves round a star, … |

More properties, fewer things: "book" → "old book" → "old Sanskrit book". Intension grows, extension shrinks: they vary **inversely** (or the extension stays equal).

**Definitions:** stipulative (new), lexical (dictionary), precising (removes vagueness), theoretical, persuasive. *Ambiguous* = several meanings. *Vague* = no sharp border.

### Analogy

**Start here.** "The heart is like a pump." The argument: they are alike in some ways, so they are alike in one more. It is **inductive**.

| Makes it stronger | Makes it weaker |
|---|---|
| More cases | – |
| **Relevant** likenesses | Relevant **differences** |
| Variety among the cases | – |
| A modest conclusion | A bold conclusion |

**Word analogies:** say the relation in a sentence. *Author : novel* = "an author writes a novel", so *composer :* **symphony**.

## Recall

**Which proposition distributes both terms?**

**E**.

---

**"Some students are poets" is false. What follows for "No students are poets"?**

It is **true** (contradictory).

---

**Can a valid argument have a false conclusion?**

**Yes**, if at least one premise is false.

---

**Convert "No birds are mammals."**

**No mammals are birds**.
