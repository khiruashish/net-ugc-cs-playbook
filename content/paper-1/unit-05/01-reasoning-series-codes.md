# Reasoning, series, codes and relationships

## Start

### The idea in one minute

You see 2, 4, 6 and say 8 without effort. Your mind found a pattern and used it. All series and coding questions are longer versions of this.

### Words you need first

| Word | Meaning |
|---|---|
| **Series** | numbers or letters in order |
| **Pattern** | the rule that makes the next one |
| **Code** | a rule that changes letters or numbers |
| **Alphabet position** | A is 1, B is 2, up to Z is 26 |

### The whole picture

```mermaid
flowchart TD
N0["Write the items"]
N1["Find the gaps"]
N2["Look for a rule"]
N3["Test the rule on all items"]
N4["Give the next one"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Types of reasoning: the basics

Deductive reasoning applies a rule to a case. Inductive reasoning finds a rule from cases. Abductive reasoning picks the best explanation. Analogical reasoning argues from likeness.

**Example:** Wet road in the morning: "it probably rained" is abductive.

**Where it is used**

- Law, medicine, science, daily decisions

### Number series: the basics

Check the differences first, then ratios, then squares and cubes, and then two mixed series.

**Example:** 3, 7, 15, 31: each is twice the last plus 1, so the next is 63. The gaps 4, 8, 16, 32 also show it.

**Disadvantages and limits**

- Several rules may fit a short series; choose the simplest that fits every term

> **Common mistake:** One rule must fit every term, not only the first two.

### Letter series: the basics

Change letters to positions, solve as a number series and change back. After Z start again from A.

**Example:** B, E, H, K are 2, 5, 8, 11. Next is 14, which is N.

**Where it is used**

- **Remember E J O T Y:** positions 5, 10, 15, 20, 25

### Coding and decoding

Compare the word with its code, letter by letter. Usual rules: shift, reverse, opposite letter, or numbers for letters.

**Example:** If CAT is DBU, each letter moves 1 forward, so DOG is EPH.

**Example:** The opposite of a letter: positions add up to 27, so A and Z, B and Y.

**Where it is used**

- The same idea, made much stronger, protects messages

### Relationships: the basics

For family puzzles draw a small tree. Put elders above, join a couple with a line and mark men and women.

**Example:** "She is the daughter of my father's only son." The only son of my father is me (a man), so she is my daughter.

**Advantages**

- A small family drawing avoids confusion

**Disadvantages and limits**

- Never guess male or female from a name

> **Common mistake:** Never decide man or woman from a name unless the question tells you.

### Direction puzzles

Draw north at the top and move step by step. For the final distance with a right angle, use h² = a² + b².

**Example:** 3 km east and 4 km north: the distance is √(9 + 16) = 5 km.

**Advantages**

- Drawing the path makes most questions easy

## Lesson

### Types of reasoning

**Start here.** Reasoning means moving from what you know to something new. The types differ in the direction you move and in how sure the result is.

```mermaid
flowchart LR
  G[General rule] -->|Deductive: certain| C[Particular case]
  C -->|Inductive: probable| G
  O[Surprising observation] -->|Abductive: best guess| H[Likely cause]
  X[Known case] -->|Analogical: similar| Y[New case]
```

| Type | Example | If the premises are true, the conclusion is |
|---|---|---|
| Deductive | All mammals breathe air. A whale is a mammal. So a whale breathes air. | Certain, if the form is valid |
| Inductive | Every swan I saw was white. So all swans are white. | Probable; one black swan breaks it |
| Abductive | The grass is wet. Rain would explain it. So it probably rained. | The best explanation so far |
| Analogical | A heart is like a pump, so it may fail when a valve leaks. | As strong as the similarity |

**Exam level.** Look at the *claim*, not the topic. "Probably", "most" and "in all cases seen" signal induction. "Must" and "therefore, necessarily" signal deduction.

**Expert note.** Mathematical induction is **deductive**, despite its name. It proves a result for every natural number with certainty.

### Number series

**Start here.** A series follows a hidden rule. Your job is to find it with a fixed order of checks, not by staring.

```mermaid
flowchart TD
  S[Write the differences] --> A{Constant or a clear pattern?}
  A -->|Yes| D[Extend the differences]
  A -->|No| B{Do terms grow very fast?}
  B -->|Yes| R[Try ratios, then ×k + c]
  B -->|No| Q{Near squares, cubes or primes?}
  Q -->|Yes| N[Write each term as n² ± c or n³ ± c]
  Q -->|No| M[Split into two alternate series]
```

| Pattern | Series | Next | Rule |
|---|---|---|---|
| Constant difference | 7, 12, 17, 22 | 27 | +5 |
| Growing difference | 2, 5, 10, 17 | 26 | +3, +5, +7, +9, or n² + 1 |
| Second difference | 1, 4, 10, 20 | 35 | differences 3, 6, 10, 15 |
| Ratio | 3, 6, 12, 24 | 48 | ×2 |
| Ratio and constant | 4, 9, 19, 39 | 79 | ×2 + 1 |
| Rising multiplier | 2, 4, 12, 48 | 240 | ×2, ×3, ×4, ×5 |
| n³ − n | 0, 6, 24, 60 | 120 | 5³ − 5 |
| Alternate series | 3, 20, 6, 17, 9 | 14 | 3, 6, 9 and 20, 17, 14 |
| Sum of the last two | 2, 3, 5, 8, 13 | 21 | 8 + 13 |

**Worked example.** 6, 13, 28, 59, ? Differences are 7, 15, 31, which are 2³ − 1, 2⁴ − 1, 2⁵ − 1. The next is 63, so the answer is **122**. The rule ×2 + 1, ×2 + 2, ×2 + 3 gives 59 × 2 + 4 = 122 too.

**Wrong-term questions.** Find the rule from most terms, then see which one breaks it. In 2, 6, 12, 20, 32, 42 the differences are 4, 6, 8, 12, 10. With n(n + 1) the fifth term must be 30, so **32** is wrong.

**Trap.** Three terms fit many rules. Always test your rule on *every* given term.

### Letter series

**Start here.** Change letters to numbers (A = 1 to Z = 26) and solve a number series.

- Anchor letters: **E 5, J 10, O 15, T 20, Y 25**.
- Opposite letter: 27 − position. D (4) becomes W (23).
- After Z, start again at A: subtract 26.

**Worked example.** C, F, K, R, ? Positions are 3, 6, 11, 18. The differences 3, 5, 7 lead to 9, so 27. Now 27 − 26 = 1, which is **A**.

**Groups of letters.** Solve each place separately. In AZ, CX, EV the first letters go +2 and the second go −2. The next group is **GT**.

### Codes

| Type | How it works | Example |
|---|---|---|
| Fixed shift | Each letter moves by k | CODE with +2 is EQFG |
| Growing shift | +1, +2, +3 … | BAD is CCG |
| Opposite letters | Position becomes 27 − position | GO is TL |
| Reversed word | Written backwards, then perhaps shifted | NET is TEN |
| Number code | Sum or list of positions | CAB is 3 + 1 + 2 = 6 |
| Substitution | Words are swapped | "Sky is called sea": where do birds fly? **Sea** |

**Method.** Write the word above its code, write the position of each letter, and find the shift for each place.

**Worked example.** If TEACH is coded UGDGM, the shifts are +1, +2, +3, +4, +5. So LEARN becomes M, G, D, V, S = **MGDVS**.

### Relationships

#### Blood relations

**Start here.** Draw a tree. Put each generation on its own row and mark gender only when it is given.

```mermaid
flowchart TD
  GF[Grandfather and grandmother] --> F[Father]
  GF --> U[Uncle or aunt]
  F --> M[Me]
  F --> S[Brother or sister]
  U --> K[Cousin]
  S --> N[Nephew or niece]
```

| Phrase | Relation |
|---|---|
| Father's or mother's brother | Uncle |
| Brother's or sister's son | Nephew |
| Only daughter of my mother (a woman speaking) | Myself |
| Only son of my father (a man speaking) | Myself |
| Spouse's mother | Mother-in-law |

**Worked example.** Pointing to a man, a woman says, "His mother is the only daughter of my mother." The only daughter of her mother is the woman herself. So she is the man's **mother**.

**Coded relations.** If P + Q means "P is the father of Q" and P × Q means "P is the sister of Q", then A × B + C means A is the sister of B, and B is the father of C. A is the **aunt** of C.

#### Directions

Draw every move. Right turns go north, east, south, west. Left turns go the other way. Use Pythagoras for the straight distance.

**Worked example.** Walk 5 km south, turn left and walk 12 km. A left turn from south is east. The distance is √(25 + 144) = **13 km**, to the south-east.

#### Order and ranking

Total = rank from the left + rank from the right − 1. If Ravi is 9th from the left and 14th from the right, there are 9 + 14 − 1 = **22** people.

## Examples

### Number series

Look at the differences first, then at ratios, then at squares and cubes, then try two mixed series.

**1.** What comes next? 26, 63, 124, 215, 342, ?

<details><summary>Show the working</summary>

- Cubes of 3, 4, 5, 6, 7, 8, then take away 1.
- **511**

</details>

**2.** What comes next? 3, 6, 12, 24, 48, ?

<details><summary>Show the working</summary>

- Multiply by 2 each time.
- **96**

</details>

**3.** What comes next? 2, 9, 28, 65, 126, ?

<details><summary>Show the working</summary>

- Cubes of 1, 2, 3, 4, 5, 6, then add 1.
- **217**

</details>

**4.** What comes next? 7, 26, 11, 24, 15, ?

<details><summary>Show the working</summary>

- Two series are mixed. Places 1, 3, 5 add 4. Places 2, 4, 6 take away 2.
- **22**

</details>

**5.** What comes next? 5, 15, 45, 135, 405, ?

<details><summary>Show the working</summary>

- Multiply by 3 each time.
- **1215**

</details>

**6.** What comes next? 9, 34, 11, 30, 13, ?

<details><summary>Show the working</summary>

- Two series are mixed. Places 1, 3, 5 add 2. Places 2, 4, 6 take away 4.
- **26**

</details>

**7.** What comes next? 14, 20, 26, 32, 38, ?

<details><summary>Show the working</summary>

- Add 6 each time.
- **44**

</details>

**8.** What comes next? 1, 8, 22, 50, 106, ?

<details><summary>Show the working</summary>

- Multiply by 2 and add 6.
- **218**

</details>

**9.** What comes next? 4, 9, 16, 25, 36, ?

<details><summary>Show the working</summary>

- Squares: 2², 3², 4², 5², 6², 7².
- **49**

</details>

**10.** What comes next? 3, 10, 20, 33, 49, ?

<details><summary>Show the working</summary>

- The differences are 7, 10, 13, 16, 19. They grow by 3.
- **68**

</details>

**11.** What comes next? 1, 2, 4, 8, 16, ?

<details><summary>Show the working</summary>

- Multiply by 2 each time.
- **32**

</details>

**12.** What comes next? 4, 10, 19, 31, 46, ?

<details><summary>Show the working</summary>

- The differences are 6, 9, 12, 15, 18. They grow by 3.
- **64**

</details>

**13.** What comes next? 8, 15, 23, 38, 61, ?

<details><summary>Show the working</summary>

- Each number is the sum of the two before it.
- **99**

</details>

**14.** What comes next? 4, 10, 22, 46, 94, ?

<details><summary>Show the working</summary>

- Multiply by 2 and add 2.
- **190**

</details>

**15.** What comes next? 9, 17, 25, 33, 41, ?

<details><summary>Show the working</summary>

- Add 8 each time.
- **49**

</details>

**16.** What comes next? 16, 25, 36, 49, 64, ?

<details><summary>Show the working</summary>

- Squares: 4², 5², 6², 7², 8², 9².
- **81**

</details>

**17.** What comes next? 5, 19, 47, 103, 215, ?

<details><summary>Show the working</summary>

- Multiply by 2 and add 9.
- **439**

</details>

**18.** What comes next? 2, 10, 26, 58, 122, ?

<details><summary>Show the working</summary>

- Multiply by 2 and add 6.
- **250**

</details>

**19.** What comes next? 11, 13, 15, 17, 19, ?

<details><summary>Show the working</summary>

- Add 2 each time.
- **21**

</details>

**20.** What comes next? 9, 12, 15, 18, 21, ?

<details><summary>Show the working</summary>

- Add 3 each time.
- **24**

</details>

### Letter series

Change letters to numbers: A = 1, E = 5, J = 10, O = 15, T = 20, Z = 26.

**1.** What comes next? D6, G9, J12, M15, P18, ?

<details><summary>Show the working</summary>

- The letter goes 3 on and the number grows by 3.
- **S21**

</details>

**2.** What comes next? H, M, R, W, B, ?

<details><summary>Show the working</summary>

- Places in the alphabet: 8, 13, 18, 23, 2, 7. Go 5 places on each time.
- **G**

</details>

**3.** What comes next? H, J, L, N, P, ?

<details><summary>Show the working</summary>

- Places in the alphabet: 8, 10, 12, 14, 16, 18. Go 2 places on each time.
- **R**

</details>

**4.** What comes next? E9, G12, I15, K18, M21, ?

<details><summary>Show the working</summary>

- The letter goes 2 on and the number grows by 3.
- **O24**

</details>

**5.** What comes next? C, F, I, L, O, ?

<details><summary>Show the working</summary>

- Places in the alphabet: 3, 6, 9, 12, 15, 18. Go 3 places on each time.
- **R**

</details>

**6.** What comes next? C, D, F, I, M, ?

<details><summary>Show the working</summary>

- The steps are 1, 2, 3, 4, 5.
- **R**

</details>

**7.** What comes next? CX, EV, GT, IR, KP, ?

<details><summary>Show the working</summary>

- The first letter goes 2 forward and the second goes 2 back.
- **MN**

</details>

**8.** What comes next? A2, D6, G10, J14, M18, ?

<details><summary>Show the working</summary>

- The letter goes 3 on and the number grows by 4.
- **P22**

</details>

**9.** What comes next? E, F, H, K, O, ?

<details><summary>Show the working</summary>

- The steps are 1, 2, 3, 4, 5.
- **T**

</details>

**10.** What comes next? IR, LO, OL, RI, UF, ?

<details><summary>Show the working</summary>

- The first letter goes 3 forward and the second goes 3 back.
- **XC**

</details>

**11.** What comes next? D6, F7, H8, J9, L10, ?

<details><summary>Show the working</summary>

- The letter goes 2 on and the number grows by 1.
- **N11**

</details>

**12.** What comes next? B4, F8, J12, N16, R20, ?

<details><summary>Show the working</summary>

- The letter goes 4 on and the number grows by 4.
- **V24**

</details>

**13.** What comes next? J8, L9, N10, P11, R12, ?

<details><summary>Show the working</summary>

- The letter goes 2 on and the number grows by 1.
- **T13**

</details>

**14.** What comes next? E, J, O, T, Y, ?

<details><summary>Show the working</summary>

- Places in the alphabet: 5, 10, 15, 20, 25, 4. Go 5 places on each time.
- **D**

</details>

**15.** What comes next? DW, EV, FU, GT, HS, ?

<details><summary>Show the working</summary>

- The first letter goes 1 forward and the second goes 1 back.
- **IR**

</details>

**16.** What comes next? G, I, K, M, O, ?

<details><summary>Show the working</summary>

- Places in the alphabet: 7, 9, 11, 13, 15, 17. Go 2 places on each time.
- **Q**

</details>

**17.** What comes next? B5, F8, J11, N14, R17, ?

<details><summary>Show the working</summary>

- The letter goes 4 on and the number grows by 3.
- **V20**

</details>

**18.** What comes next? BY, EV, HS, KP, NM, ?

<details><summary>Show the working</summary>

- The first letter goes 3 forward and the second goes 3 back.
- **QJ**

</details>

**19.** What comes next? J2, M3, P4, S5, V6, ?

<details><summary>Show the working</summary>

- The letter goes 3 on and the number grows by 1.
- **Y7**

</details>

**20.** What comes next? J, O, T, Y, D, ?

<details><summary>Show the working</summary>

- Places in the alphabet: 10, 15, 20, 25, 4, 9. Go 5 places on each time.
- **I**

</details>

### Coding and decoding

Compare the word with its code letter by letter and find the rule. Then use it.

**1.** If TABLE is written as GZYOV, how is MANGO written?

<details><summary>Show the working</summary>

- Each letter is changed for its opposite: A for Z, B for Y and so on. The places add up to 27.
- M → N; A → Z; N → M; G → T; O → L
- **NZMTL**

</details>

**2.** If TRAIN is written as USBJO, how is TABLE written?

<details><summary>Show the working</summary>

- Each letter goes 1 place on.
- T → U; A → B; B → C; L → M; E → F
- **UBCMF**

</details>

**3.** If BOOK is written as CPPL, how is MUSIC written?

<details><summary>Show the working</summary>

- Each letter goes 1 place on.
- M → N; U → V; S → T; I → J; C → D
- **NVTJD**

</details>

**4.** If PAPER is written as QCSIW, how is TABLE written?

<details><summary>Show the working</summary>

- The first letter goes 1 place on, the second 2 places, the third 3 places and so on.
- T → U; A → C; B → E; L → P; E → J
- **UCEPJ**

</details>

**5.** If CLASS is written as XOZHH, how is CHAIR written?

<details><summary>Show the working</summary>

- Each letter is changed for its opposite: A for Z, B for Y and so on. The places add up to 27.
- C → X; H → S; A → Z; I → R; R → I
- **XSZRI**

</details>

**6.** If RIVER is written as REVIR, how is BOOK written?

<details><summary>Show the working</summary>

- The word is written backwards.
- Read BOOK from the end.
- **KOOB**

</details>

**7.** If GREEN is written as NEERG, how is WATER written?

<details><summary>Show the working</summary>

- The word is written backwards.
- Read WATER from the end.
- **RETAW**

</details>

**8.** If PAPER is written as KZKVI, how is WATER written?

<details><summary>Show the working</summary>

- Each letter is changed for its opposite: A for Z, B for Y and so on. The places add up to 27.
- W → D; A → Z; T → G; E → V; R → I
- **DZGVI**

</details>

**9.** If TEACH is written as UFBDI, how is BOOK written?

<details><summary>Show the working</summary>

- Each letter goes 1 place on.
- B → C; O → P; O → P; K → L
- **CPPL**

</details>

**10.** If BOOK is written as DQQM, how is TABLE written?

<details><summary>Show the working</summary>

- Each letter goes 2 places on.
- T → V; A → C; B → D; L → N; E → G
- **VCDNG**

</details>

**11.** If MANGO is written as PDQJR, how is CLASS written?

<details><summary>Show the working</summary>

- Each letter goes 3 places on.
- C → F; L → O; A → D; S → V; S → V
- **FODVV**

</details>

**12.** If MANGO is written as OCPIQ, how is TRAIN written?

<details><summary>Show the working</summary>

- Each letter goes 2 places on.
- T → V; R → T; A → C; I → K; N → P
- **VTCKP**

</details>

**13.** If TABLE is written as ELBAT, how is TRAIN written?

<details><summary>Show the working</summary>

- The word is written backwards.
- Read TRAIN from the end.
- **NIART**

</details>

**14.** If MUSIC is written as PXVLF, how is TEACH written?

<details><summary>Show the working</summary>

- Each letter goes 3 places on.
- T → W; E → H; A → D; C → F; H → K
- **WHDFK**

</details>

**15.** If PAPER is written as REPAP, how is MUSIC written?

<details><summary>Show the working</summary>

- The word is written backwards.
- Read MUSIC from the end.
- **CISUM**

</details>

**16.** If PAPER is written as SDSHU, how is MUSIC written?

<details><summary>Show the working</summary>

- Each letter goes 3 places on.
- M → P; U → X; S → V; I → L; C → F
- **PXVLF**

</details>

**17.** If CLASS is written as XOZHH, how is PAPER written?

<details><summary>Show the working</summary>

- Each letter is changed for its opposite: A for Z, B for Y and so on. The places add up to 27.
- P → K; A → Z; P → K; E → V; R → I
- **KZKVI**

</details>

**18.** If GREEN is written as NEERG, how is MANGO written?

<details><summary>Show the working</summary>

- The word is written backwards.
- Read MANGO from the end.
- **OGNAM**

</details>

**19.** If WATER is written as XCWIW, how is BOOK written?

<details><summary>Show the working</summary>

- The first letter goes 1 place on, the second 2 places, the third 3 places and so on.
- B → C; O → Q; O → R; K → O
- **CQRO**

</details>

**20.** If TRAIN is written as GIZRM, how is MANGO written?

<details><summary>Show the working</summary>

- Each letter is changed for its opposite: A for Z, B for Y and so on. The places add up to 27.
- M → N; A → Z; N → M; G → T; O → L
- **NZMTL**

</details>

## Recall

**5, 11, 24, 51, ?**

**106**. The rule is ×2 + 1, ×2 + 2, ×2 + 3, so 51 × 2 + 4.

---

**D, H, L, P, ?**

**T**. The positions go up by 4: 4, 8, 12, 16, 20.

---

**If RIVER is coded SJWFS, what is the code for BOOK?**

**CPPL**. Each letter moves by +1.

---

**Asha is 7th from the top and 28th from the bottom. How many students are there?**

**34**. 7 + 28 − 1.

---

**"All past monsoons reached here by June 10, so this one will too." Which type of reasoning is this?**

**Inductive**. It moves from past cases to a probable claim.
