# Syllogism, mood, figure and Venn diagrams

## Start

### The idea in one minute

All roses are flowers. All flowers need water. So all roses need water. Three statements, three groups, one chain: this is a syllogism.

### Words you need first

| Word | Meaning |
|---|---|
| **Major term** | the predicate of the conclusion |
| **Minor term** | the subject of the conclusion |
| **Middle term** | the one in both premises but not in the conclusion |
| **Mood** | the letters of the three statements |
| **Figure** | the position of the middle term |

### The whole picture

```mermaid
flowchart TD
N0["Draw a circle for each group"]
N1["Shade what is empty"]
N2["Put a cross where something exists"]
N3["See if the conclusion is already there"]
N0 --> N1
N1 --> N2
N2 --> N3
```

### Syllogism

A syllogism has two premises and one conclusion, with exactly three terms. The middle term is the bridge.

**Example:** All teachers are readers; Asha is a teacher; so Asha is a reader. "Teacher" is the bridge.

**Advantages**

- Simple test of an argument

**Disadvantages and limits**

- Handles only statements about groups

### Mood

Write the letter (A, E, I, O) of the major premise, the minor premise and the conclusion.

**Example:** All M are P, All S are M, so All S are P: mood AAA.

**Where it is used**

- Together with the figure it names the form of a syllogism

### Figure

The figure depends on where the middle term stands in the two premises.

**Main points**

- **Figure 1:** M-P, S-M
- **Figure 2:** P-M, S-M
- **Figure 3:** M-P, M-S
- **Figure 4:** P-M, M-S

**Where it is used**

- **Same mood, other figure:** the validity may change

> **Common mistake:** AAA is valid in figure 1 and not in figure 2.

### Rules of a valid syllogism

Five rules catch almost all bad ones.

**Main points**

- The middle term must be distributed at least once
- A term distributed in the conclusion must be distributed in its premise
- Two negative premises prove nothing
- One negative premise needs a negative conclusion
- Two particular premises prove nothing

**Advantages**

- Quicker than drawing when one rule is clearly broken

**Disadvantages and limits**

- They must all be satisfied, so check each

### Venn diagrams: the basics

Each group is a circle. Shading means "nothing here". A cross means "at least one here".

**Example:** In a class of 30, 18 like tea, 15 like coffee and 5 like both. Tea or coffee: 18 + 15 − 5 = 28, so 2 like neither.

**Advantages**

- You can see validity
- Few rules to remember

**Disadvantages and limits**

- Hard with more than three groups

**Where it is used**

- Testing arguments, survey questions, sets

## Lesson

### The syllogism

**Start here.** Two sentences share a middle word. The middle word is a bridge: it joins the other two and then disappears.

> All **mammals** are warm-blooded. All whales are **mammals**. So all whales are warm-blooded.

| Term | Is | Here |
|---|---|---|
| Major (P) | Predicate of the conclusion | Warm-blooded |
| Minor (S) | Subject of the conclusion | Whales |
| **Middle (M)** | In both premises, **never** in the conclusion | Mammals |

The *major premise* contains P and is written first.

**Mood** = the three letters: here **AAA**. **Figure** = the place of M:

| | Figure 1 | Figure 2 | Figure 3 | Figure 4 |
|---|---|---|---|---|
| Major premise | **M** – P | P – **M** | **M** – P | P – **M** |
| Minor premise | S – **M** | S – **M** | **M** – S | **M** – S |

*Shape of the M's:* 1 falls to the right (\\), 2 stands on the right, 3 on the left, 4 falls to the left (/).

There are 4³ = 64 moods × 4 figures = **256** forms. **15** are valid without assuming that the classes have members; **24** with it.

| Figure | Valid without the assumption |
|---|---|
| 1 | AAA (Barbara), EAE (Celarent), AII (Darii), EIO (Ferio) |
| 2 | EAE, AEE, EIO, AOO |
| 3 | IAI, AII, OAO, EIO |
| 4 | AEE, IAI, EIO |

EIO is valid in all four figures. Only figure 1 can prove an A conclusion.

### The rules

| Rule | Fallacy if broken |
|---|---|
| 1. Exactly three terms, each in one sense | **Four terms** |
| 2. M is distributed at least once | **Undistributed middle** |
| 3. A term distributed in the conclusion is distributed in its premise | **Illicit major / minor** |
| 4. Not two negative premises | Exclusive premises |
| 5. One negative premise ⇔ negative conclusion | – |
| 6. Two universal premises do not give a particular conclusion (modern view) | Existential fallacy |

**It follows:** nothing follows from two particular premises, and a particular premise gives only a particular conclusion.

**Worked examples**

1. *All dogs are animals. All cats are animals. So all cats are dogs.* AAA-2. M = animals is the predicate of two A sentences: never distributed. **Undistributed middle.**
2. *All poets are dreamers. No engineers are poets. So no engineers are dreamers.* "Dreamers" is distributed in the conclusion (E) but not in the premise (predicate of A). **Illicit major.**
3. *Light comes from the sun. Feathers are light. So feathers come from the sun.* "Light" has two meanings. **Four terms.**

### Venn diagrams

**Start here.** Draw one circle for each class. **Shade** what is empty. Put **×** where something exists. Then look: is the conclusion already there?

| Proposition | Drawing with two circles |
|---|---|
| A: All S are P | Shade the part of S outside P |
| E: No S are P | Shade the overlap |
| I: Some S are P | × in the overlap |
| O: Some S are not P | × in S outside P |

#### Method for three circles

```mermaid
flowchart LR
  A[Draw S, P, M] --> B["Mark the premises only"] --> C["Universal first, then particular"] --> D["If the place of × is not decided, put it on the line"] --> E{Is the conclusion now visible?}
  E -->|Yes| V[Valid]
  E -->|No| I[Invalid]
```

**Never draw the conclusion.** You only look for it.

![Two Venn diagrams: a valid AAA-1 argument and an invalid one](/assets/diagrams/venn-syllogism.svg)

**Left, valid (Barbara).** All M are P: shade M outside P. All S are M: shade S outside M. The only part of S that is left lies in P. So "All S are P" can be seen.

**Right, invalid.** All P are M; some S are M. The × belongs in S ∩ M, but it may be inside or outside P, so it stands on the line. "Some S are P" cannot be seen.

#### Exam-style conclusions

*Statements:* All pens are books. Some books are red.

*Conclusions:* I. Some pens are red. II. Some red things are books.

I does not follow: the red books may be other books. II follows by conversion. **Only II.**

**"Either–or" case.** If neither "Some A are B" nor "No A are B" follows alone, but they contradict each other, then "**either I or II**" follows. This works for the pairs I–E and A–O.

**Possibility questions.** "All pens may be red" is *possible* if no statement forbids it.

### Counting with Venn diagrams

In a class of 60: 35 read English, 30 read Hindi, 12 read both. At least one: 35 + 30 − 12 = **53**. None: **7**. Only English: **23**. More in [Counting](/content/paper-2/unit-01/03-counting-and-induction.md).

**Expert note: other arguments.** A **sorites** is a chain of syllogisms with the middle conclusions left out. An **enthymeme** has one part unsaid: "He is a politician, so he can speak well" hides "All politicians can speak well". A **dilemma**: "If I speak, they are angry; if I am silent, they are angry; I speak or am silent; so they are angry." It can be answered by *going between the horns* (a third choice) or *taking it by the horns* (denying an if-part).

## Examples

### Syllogisms

Draw the circles in every possible way. A conclusion follows only if no picture makes it false. Each group is taken to have at least one member, as exams usually do. Each answer was checked against all possible pictures in code.

**1.** All teachers are readers. All readers are singers. Which follows? (I) All teachers are singers. (II) Some singers are teachers.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) is true in every possible picture, so it **follows**.
- **Both follow**

</details>

**2.** All cats are pets. Some pets are runners. Which follows? (I) Some cats are runners. (II) Some runners are pets.

<details><summary>Show the working</summary>

- (I) can be false while both statements are true, so it **does not follow**.
- (II) is true in every possible picture, so it **follows**.
- **Only II follows**

</details>

**3.** No roses are flowers. All flowers are red things. Which follows? (I) Some red things are not roses. (II) No roses are red things.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Only I follows**

</details>

**4.** Some phones are machines. No machines are gifts. Which follows? (I) Some phones are not gifts. (II) No phones are gifts.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Only I follows**

</details>

**5.** All poets are dreamers. No dreamers are travellers. Which follows? (I) No poets are travellers. (II) No travellers are poets.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) is true in every possible picture, so it **follows**.
- **Both follow**

</details>

**6.** Some teachers are readers. Some readers are singers. Which follows? (I) Some teachers are singers. (II) No teachers are singers.

<details><summary>Show the working</summary>

- (I) can be false while both statements are true, so it **does not follow**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Neither follows**

</details>

**7.** All cats are pets. All runners are pets. Which follows? (I) Some cats are runners. (II) All cats are runners.

<details><summary>Show the working</summary>

- (I) can be false while both statements are true, so it **does not follow**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Neither follows**

</details>

**8.** All flowers are roses. All flowers are red things. Which follows? (I) Some roses are red things. (II) All roses are red things.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Only I follows**

</details>

**9.** No phones are machines. No machines are gifts. Which follows? (I) No phones are gifts. (II) Some phones are gifts.

<details><summary>Show the working</summary>

- (I) can be false while both statements are true, so it **does not follow**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Neither follows**

</details>

**10.** Some poets are dreamers. All dreamers are travellers. Which follows? (I) Some poets are travellers. (II) Some travellers are poets.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) is true in every possible picture, so it **follows**.
- **Both follow**

</details>

**11.** All teachers are readers. Some teachers are singers. Which follows? (I) Some readers are singers. (II) All readers are singers.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Only I follows**

</details>

**12.** No pets are cats. Some pets are runners. Which follows? (I) Some runners are not cats. (II) No runners are cats.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Only I follows**

</details>

**13.** Some roses are not flowers. All red things are flowers. Which follows? (I) Some roses are not red things. (II) All roses are red things.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Only I follows**

</details>

**14.** All phones are machines. Some gifts are not machines. Which follows? (I) Some gifts are not phones. (II) No gifts are phones.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Only I follows**

</details>

**15.** All poets are dreamers. All dreamers are travellers. Which follows? (I) All travellers are poets. (II) Some dreamers are poets.

<details><summary>Show the working</summary>

- (I) can be false while both statements are true, so it **does not follow**.
- (II) is true in every possible picture, so it **follows**.
- **Only II follows**

</details>

**16.** No teachers are readers. Some singers are teachers. Which follows? (I) Some singers are not readers. (II) Some singers are readers.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Only I follows**

</details>

**17.** Some pets are cats. All pets are runners. Which follows? (I) Some cats are runners. (II) Some runners are not cats.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Only I follows**

</details>

**18.** All red things are flowers. No roses are flowers. Which follows? (I) No roses are red things. (II) Some roses are red things.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Only I follows**

</details>

**19.** All machines are phones. No machines are gifts. Which follows? (I) Some phones are not gifts. (II) No phones are gifts.

<details><summary>Show the working</summary>

- (I) is true in every possible picture, so it **follows**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Only I follows**

</details>

**20.** Some poets are not dreamers. Some dreamers are travellers. Which follows? (I) Some poets are travellers. (II) Some poets are not travellers.

<details><summary>Show the working</summary>

- (I) can be false while both statements are true, so it **does not follow**.
- (II) can be false while both statements are true, so it **does not follow**.
- **Neither follows**

</details>

### Counting with Venn diagrams

Fill the middle of the picture first, then move outwards.

**1.** Of 120 people, 69 like tea, 59 like coffee and 37 like neither. How many like both?

<details><summary>Show the working</summary>

- Use total = first + second − both.
- At least one: 120 − 37 = 83
- 69 + 59 − 83 = **45**

</details>

**2.** Of 200 people, 86 like tea, 77 like coffee and 82 like neither. How many like both?

<details><summary>Show the working</summary>

- Use total = first + second − both.
- At least one: 200 − 82 = 118
- 86 + 77 − 118 = **45**

</details>

**3.** Of 200 people, 67 like Hindi, 68 like English and 22 like both. How many like neither?

<details><summary>Show the working</summary>

- Use total = first + second − both.
- At least one: 67 + 68 − 22 = 113
- 200 − 113 = **87**

</details>

**4.** Of 150 people, 45 like tea, 80 like coffee and 9 like both. How many like exactly one of them?

<details><summary>Show the working</summary>

- Only tea: 45 − 9 = 36
- Only coffee: 80 − 9 = 71
- **107**

</details>

**5.** Of 200 people, 141 like Hindi, 59 like English and 29 like both. How many like neither?

<details><summary>Show the working</summary>

- Use total = first + second − both.
- At least one: 141 + 59 − 29 = 171
- 200 − 171 = **29**

</details>

**6.** Of 120 people, 63 like tea, 48 like coffee and 37 like neither. How many like both?

<details><summary>Show the working</summary>

- Use total = first + second − both.
- At least one: 120 − 37 = 83
- 63 + 48 − 83 = **28**

</details>

**7.** Of 120 people, 70 like Hindi, 72 like English and 31 like both. How many like neither?

<details><summary>Show the working</summary>

- Use total = first + second − both.
- At least one: 70 + 72 − 31 = 111
- 120 − 111 = **9**

</details>

**8.** Of 80 people, 42 like cricket, 51 like football and 27 like both. How many like exactly one of them?

<details><summary>Show the working</summary>

- Only cricket: 42 − 27 = 15
- Only football: 51 − 27 = 24
- **39**

</details>

**9.** Of 60 people, 20 like tea, 33 like coffee and 19 like both. How many like exactly one of them?

<details><summary>Show the working</summary>

- Only tea: 20 − 19 = 1
- Only coffee: 33 − 19 = 14
- **15**

</details>

**10.** Of 80 people, 52 like Hindi, 26 like English and 25 like both. How many like exactly one of them?

<details><summary>Show the working</summary>

- Only Hindi: 52 − 25 = 27
- Only English: 26 − 25 = 1
- **28**

</details>

**11.** Of 150 people, 46 like tea, 68 like coffee and 10 like both. How many like neither?

<details><summary>Show the working</summary>

- Use total = first + second − both.
- At least one: 46 + 68 − 10 = 104
- 150 − 104 = **46**

</details>

**12.** Of 100 people, 69 like tea, 31 like coffee and 23 like neither. How many like both?

<details><summary>Show the working</summary>

- Use total = first + second − both.
- At least one: 100 − 23 = 77
- 69 + 31 − 77 = **23**

</details>

**13.** Of 80 people, 29 like cricket, 42 like football and 26 like both. How many like exactly one of them?

<details><summary>Show the working</summary>

- Only cricket: 29 − 26 = 3
- Only football: 42 − 26 = 16
- **19**

</details>

**14.** Of 200 people, 136 like Hindi, 97 like English and 39 like neither. How many like both?

<details><summary>Show the working</summary>

- Use total = first + second − both.
- At least one: 200 − 39 = 161
- 136 + 97 − 161 = **72**

</details>

**15.** Of 120 people, 84 like cricket, 83 like football and 49 like both. How many like exactly one of them?

<details><summary>Show the working</summary>

- Only cricket: 84 − 49 = 35
- Only football: 83 − 49 = 34
- **69**

</details>

**16.** Of 60 people, 22 like tea, 19 like coffee and 25 like neither. How many like both?

<details><summary>Show the working</summary>

- Use total = first + second − both.
- At least one: 60 − 25 = 35
- 22 + 19 − 35 = **6**

</details>

**17.** Of 100 people, 53 like cricket, 73 like football and 27 like both. How many like exactly one of them?

<details><summary>Show the working</summary>

- Only cricket: 53 − 27 = 26
- Only football: 73 − 27 = 46
- **72**

</details>

**18.** Of 80 people, 43 like tea, 24 like coffee and 16 like both. How many like exactly one of them?

<details><summary>Show the working</summary>

- Only tea: 43 − 16 = 27
- Only coffee: 24 − 16 = 8
- **35**

</details>

**19.** Of 60 people, 34 like tea, 41 like coffee and 1 like neither. How many like both?

<details><summary>Show the working</summary>

- Use total = first + second − both.
- At least one: 60 − 1 = 59
- 34 + 41 − 59 = **16**

</details>

**20.** Of 80 people, 51 like tea, 31 like coffee and 18 like both. How many like exactly one of them?

<details><summary>Show the working</summary>

- Only tea: 51 − 18 = 33
- Only coffee: 31 − 18 = 13
- **46**

</details>

## Recall

**M is the subject of both premises. Which figure is it?**

**Figure 3**.

---

**No A are B. Some C are A. What follows?**

**Some C are not B** (EIO).

---

**Can two negative premises give a valid conclusion?**

**No**.

---

**All tables are wood. All chairs are wood. Does "Some tables are chairs" follow?**

**No**: undistributed middle.
