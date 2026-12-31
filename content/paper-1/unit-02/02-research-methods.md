# Methods of research

## Start

### The idea in one minute

To learn about tea drinking you can test two teas on two groups, ask a thousand people, read old letters, or live in a tea garden. Each is a research method.

### Words you need first

| Word | Meaning |
|---|---|
| **Independent variable** | what the researcher changes |
| **Dependent variable** | what is measured |
| **Control group** | the group that gets no treatment |
| **Primary source** | first-hand evidence |
| **Secondary source** | something written about first-hand evidence |

### The whole picture

```mermaid
flowchart TD
R["Research methods"]
R --> A0["Experimental"]
R --> A1["Descriptive"]
R --> A2["Historical"]
R --> A3["Qualitative"]
R --> A4["Quantitative"]
```

### Experimental method

The researcher changes one thing, keeps the others the same and measures the effect. It is the best way to show cause and effect.

**Example:** Two similar classes: one uses an app, one does not. The app is the independent variable and the test score is the dependent variable.

**Advantages**

- Shows cause and effect
- Can be repeated

**Disadvantages and limits**

- Artificial setting
- Some experiments are unethical or impossible with people

**Where it is used**

- Medicine, farming, psychology, teaching methods

### Descriptive method

It tells what exists now without changing anything. Survey, case study and correlation study are examples.

**Advantages**

- Natural setting
- Can cover many people cheaply

**Disadvantages and limits**

- Cannot prove a cause
- People may not answer honestly

**Where it is used**

- Census, opinion polls, market studies

### Historical method

It studies the past through sources and judges them. External criticism asks "is this document genuine?" Internal criticism asks "is what it says true?"

**Advantages**

- Explains how the present came about
- No effect on the people studied

**Disadvantages and limits**

- Sources may be lost or one-sided
- Cannot be repeated

**Where it is used**

- History of universities, laws and ideas

### Quantitative research

Works with numbers, large samples and statistics. It answers "how many" and "how much".

**Advantages**

- Exact and comparable
- Can be generalised from a good sample

**Disadvantages and limits**

- Misses reasons and feelings
- Fixed questions limit the answers

**Where it is used**

- Examination results, health statistics

### Qualitative research

Works with words, pictures and behaviour. It answers "why" and "how".

**Main points**

- **Ethnography:** living with a group
- **Phenomenology:** how an experience feels
- **Grounded theory:** building theory from data
- **Case study:** one case in depth

**Advantages**

- Rich and deep
- Can change as you learn more

**Disadvantages and limits**

- Small samples
- Takes long
- The researcher's view may enter

**Where it is used**

- Culture, classroom life, user interviews

> **Common mistake:** Mixed methods use both. Numbers show the pattern and interviews explain it.

## Lesson

### Which method?

```mermaid
flowchart TD
  Q{What do you ask?} -->|Does A cause B?| E[Experimental]
  Q -->|What is the state now?| D[Descriptive]
  Q -->|What happened in the past?| H[Historical]
  Q -->|What does it mean to people?| L[Qualitative]
```

### Experimental

**Start here.** To see if a new fertiliser works, give it to one field and not to another *equal* field. Then only the fertiliser can explain the difference.

```mermaid
flowchart TD
  A["All subjects"] -->|"random"| E["Experimental group: gets the treatment"]
  A -->|"random"| C["Control group: no treatment"]
  E --> R["Compare the results"]
  C --> R
```

**Three marks:** the researcher **manipulates** a variable, **controls** the others, and assigns subjects **at random**.

| Variable | In "does caffeine improve marks?" |
|---|---|
| Independent | Caffeine (the cause you change) |
| Dependent | Marks (the effect you measure) |
| Extraneous | Sleep, ability |
| Confounding | An extraneous variable that mixes with the cause |
| Moderator | Age, if the effect is stronger for the young |
| Mediator (intervening) | Alertness: caffeine → *alertness* → marks |
| Control | Kept equal for all |

**Mill's canons** are its logic: agreement, difference, concomitant variation, residues.

| Design | Random groups | Example |
|---|---|---|
| Pre-experimental | No, and no control | One group, test before and after |
| Quasi-experimental | **No** | Two whole classes |
| True | **Yes** | Pre-test–post-test with control group |

*Solomon four-group* also shows whether the pre-test itself has an effect. *Factorial 2 × 3:* two factors with 2 and 3 levels, **6** groups; it shows *interaction*.

**Fisher's three principles:** randomisation, replication, local control.

| Validity | Means | Threats |
|---|---|---|
| **Internal** | A really caused B | History, maturation, testing, instrument, regression to the mean, selection, dropout |
| **External** | Holds for other people and places | Unusual sample, Hawthorne effect |

Strict control raises internal but often lowers external validity. **Blind** = the subject does not know the group; **double blind** = nor does the researcher.

### Descriptive

It tells *what is*. The researcher changes nothing.

| Kind | Point |
|---|---|
| **Survey** | Many people, few questions; sample or census |
| **Case study** | One unit, many facts |
| Correlational | How two things move together |
| Causal-comparative | Looks back for causes (ex post facto) |
| Content analysis | Counts themes in texts and media |

**Trap.** *Correlation is not causation.* Ice cream sales and drowning rise together; the cause of both is summer.

### Historical

It studies the past from records.

| Source | Example |
|---|---|
| **Primary** | Diary, coin, letter, eyewitness, original law |
| **Secondary** | Textbook, biography by another |

| Criticism | Question |
|---|---|
| **External** | Is the document **genuine**? (paper, ink, date) |
| **Internal** | Is the content **true**? (bias, competence) |

External comes first. There is no experiment here, since the past cannot be repeated.

### Quantitative and qualitative

**Start here.** "70% leave within a year" is a number. "I left because nobody listened" is a reason. You often need both.

| | Quantitative | Qualitative |
|---|---|---|
| Data | Numbers | Words, pictures |
| Sample | Large, random | Small, *purposive* |
| Design | Fixed before | Grows during the study |
| Researcher | Outside | Is the main instrument |
| Analysis | Statistics | Themes, coding |
| Aim | Generalise | Understand in depth |
| Quality | Validity, reliability | *Trustworthiness*: credibility, transferability, dependability, confirmability |

| Qualitative design | Studies | Name |
|---|---|---|
| **Ethnography** | A culture, from inside, over a long time | Malinowski |
| **Phenomenology** | The *lived experience* of something | Husserl |
| **Grounded theory** | Builds theory **from data** | Glaser and Strauss |
| Narrative | The story of a life | – |
| Case study | One bounded case | Yin, Stake |

*Saturation:* stop when new interviews bring nothing new.

**Mixed methods**

| Design | Order |
|---|---|
| Convergent | Both together, then compare |
| Explanatory sequential | QUAN → qual, to **explain** the numbers |
| Exploratory sequential | QUAL → quan, to **test** the first ideas |

### Tools for data

```mermaid
flowchart LR
  R["Tools for data"] --> N0["Questionnaire: filled in alone"]
  R --> N1["Interview: face to face"]
  R --> N2["Observation: watch and note"]
  R --> N3["Test or scale: measures"]
```

| Tool | Good | Weak |
|---|---|---|
| Questionnaire | Cheap, many people | Low return, no follow-up |
| Interview (structured, semi-structured, open) | Depth | Time, interviewer bias |
| Observation (participant or not) | Real behaviour | Observer effect |
| Focus group (6 to 12) | Exchange of views | A loud member leads |
| Schedule | Filled in **by the researcher**; works for those who cannot read | Costly |

| Scale | Form |
|---|---|
| **Likert** | Strongly agree … strongly disagree (summated) |
| Thurstone | Equal-appearing intervals, by judges |
| Guttman | Cumulative: yes to a hard item means yes to the easier |
| Semantic differential (Osgood) | Good _ _ _ _ _ bad |

## Recall

**"The effect of sleep on test scores." Which is the dependent variable?**

**Test scores**.

---

**Two existing classes are compared without random assignment. Which design is it?**

**Quasi-experimental**.

---

**A historian checks the ink of a letter. Which criticism is it?**

**External**.

---

**Which design builds a theory from interviews?**

**Grounded theory**.
