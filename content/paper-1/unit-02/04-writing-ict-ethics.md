# Thesis writing, ICT in research and ethics

## Start

### The idea in one minute

A cook who invents a dish writes the recipe, says who gave each idea, and never pretends that someone else's dish is their own. Research writing works the same way.

### Words you need first

| Word | Meaning |
|---|---|
| **Thesis** | a long report for a research degree |
| **Article** | a short report in a journal |
| **Abstract** | a summary at the start |
| **Citation** | a mark in the text that names the source |
| **Reference list** | full details of the sources used |
| **Plagiarism** | using another's work as your own |

### The whole picture

```mermaid
flowchart TD
N0["Title and abstract"]
N1["Introduction"]
N2["Review"]
N3["Method"]
N4["Results"]
N5["Discussion"]
N6["References"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
N5 --> N6
```

### Thesis writing

A thesis shows that a student can do independent research. It has preliminary pages, the main chapters and end matter.

**Main points**

- **Preliminary:** title page, certificate, contents, lists
- **Main:** introduction to conclusion
- **End:** references, appendices

**Advantages**

- Complete record of the work
- Room for full detail

**Disadvantages and limits**

- Long and slow
- Few people read it all

**Where it is used**

- MPhil, PhD and master's degrees

### Article writing

A journal article gives one clear result in a few pages, usually in the IMRaD order: introduction, method, results and discussion. Other experts check it before printing; this is peer review.

**Advantages**

- Reaches readers quickly
- Checked by experts

**Disadvantages and limits**

- Strict length
- Review may take months

**Where it is used**

- Journals and conference papers

### Styles of referencing

A style is a set of rules for naming sources, so that readers can find them.

**Main points**

- **APA:** author and year, used in social science
- **MLA:** author and page, used in languages
- **Chicago:** notes or author-date, used in history
- **IEEE:** numbers in square brackets, used in engineering
- **Vancouver:** numbers, used in medicine

**Example:** APA in the text: (Rao, 2020). IEEE in the text: [3].

**Advantages**

- Gives credit and lets readers find the source

**Disadvantages and limits**

- Many styles; follow the one your university or journal asks for

> **Common mistake:** A reference list has only cited sources. A bibliography may also have other works that were read.

### ICT in research: the basics

Computers help at each stage: finding, collecting, storing, analysing, writing and sharing.

**Main points**

- **Finding:** Google Scholar, Shodhganga, JSTOR
- **References:** Zotero, Mendeley
- **Data:** online forms, SPSS, R, Python
- **Checking:** similarity software

**Advantages**

- Fast and accurate with large data
- Easy work with people far away

**Disadvantages and limits**

- Costs and training
- Wrong input still gives wrong output
- Copying becomes easy

### Research ethics

Ethics are the rules of right behaviour towards people, data and other researchers.

**Main points**

- **Informed consent:** people agree after knowing the facts
- **Privacy:** names are protected
- No harm
- Honest data
- Fair credit to all authors

**Advantages**

- Protects people and keeps trust in science

**Where it is used**

- Consent forms, plagiarism checks, ethics committees

> **Common mistake:** Three serious faults: fabrication (inventing data), falsification (changing data) and plagiarism (stealing words or ideas).

## Lesson

### The parts of a thesis

**Start here.** A reader wants to know four things: why, how, what was found, and what it means. For articles this is **IMRaD**: Introduction, Methods, Results and Discussion.

```mermaid
flowchart TD
  I["Introduction: why?"] --> R["Review of literature: what is known?"]
  R --> M["Methodology: how?"]
  M --> F["Results: what was found?"]
  F --> D["Discussion: what does it mean?"]
  D --> C["Conclusion, references, appendices"]
```

| Front | Body | Back |
|---|---|---|
| Title, declaration, certificate | Introduction | References |
| Acknowledgement, abstract | Review of literature | Appendices |
| Contents, tables, figures | Methodology | Index, glossary |
| | Results | |
| | Discussion, conclusion | |

| Kind | Point |
|---|---|
| Synopsis | The plan, *before* the work, in the future tense |
| Abstract | A short summary, *after* the work, usually 150 to 300 words |
| Dissertation, thesis | A full study for a degree |
| Research article | Short, for a journal, peer reviewed |
| Monograph | One subject in depth |

*Results* say what was found. *Discussion* says what it means. Tenses: methods and results in the past; known facts in the present.

**Peer review:** *single blind* (the author does not know the reviewers), *double blind* (neither knows), *open*.

### Referencing

**Why?** To give credit, to let readers check, and to avoid plagiarism.

| | Lists |
|---|---|
| **References** | Only works **cited** in the text |
| **Bibliography** | Also works read but not cited |

One book in several styles (an invented example):

| Style | Field | Form |
|---|---|---|
| **APA** (author–date) | Psychology, education | Rao, S. (2020). *Learning online*. Lotus Press. |
| **MLA** (author–page) | Literature | Rao, Sunita. *Learning Online*. Lotus Press, 2020. |
| **Chicago** (notes or author–date) | History | Rao, Sunita. *Learning Online*. Delhi: Lotus Press, 2020. |
| **Vancouver** (numbers) | Medicine | 1. Rao S. Learning online. Delhi: Lotus Press; 2020. |
| **IEEE** (numbers in [ ]) | Engineering | [1] S. Rao, *Learning Online*. Delhi, India: Lotus Press, 2020. |

In the text: APA (Rao, 2020); MLA (Rao 45); IEEE [1].

| Latin | Meaning |
|---|---|
| **ibid.** | Same source as just before |
| **op. cit.** | In the work already cited |
| loc. cit. | In the same place |
| et al. | And others |
| [sic] | The mistake is in the original |
| cf. | Compare |

**Numbers and measures**

| | For |
|---|---|
| ISBN (13 digits) | Books |
| ISSN (8 digits) | Journals |
| DOI | One article, a lasting address |
| ORCID | One researcher |

| Metric | Meaning |
|---|---|
| **Impact factor** | Citations this year to the articles of the last two years ÷ number of those articles |
| **h-index** | h papers with at least h citations each |
| i10-index | Papers with at least 10 citations |

*Example.* Citations 25, 12, 8, 5, 3, 1: four papers have at least 4, but not five with at least 5 (the fifth has 3). So h = **4**, and i10 = **2**.

### ICT in research

| Step | Tools |
|---|---|
| Find literature | Google Scholar, Scopus, Web of Science, JSTOR, PubMed, Shodhganga (Indian theses), ShodhGangotri (synopses) |
| Manage references | Zotero, Mendeley, EndNote |
| Collect data | Google Forms, sensors, online interviews |
| Analyse numbers | SPSS, R, Python, Excel |
| Analyse text | NVivo, ATLAS.ti |
| Write | LaTeX, Word |
| Check similarity | Turnitin, iThenticate, DrillBit |
| Share | Repositories, arXiv, ResearchGate |

**Search better:** quotation marks for an exact phrase; AND narrows, OR widens, NOT removes; * for word endings.

**Trap.** Similarity software finds matching *text*. It does not decide whether it is plagiarism; a person must judge.

### Ethics

**Start here.** Two questions guide everything. *Would I accept this being done to me? Would I be willing to show everything to others?*

```mermaid
flowchart LR
  R["Research ethics"] --> N0["Honest data: no fabrication"]
  R --> N1["Credit to others: no plagiarism"]
  R --> N2["Consent of people studied"]
  R --> N3["Privacy"]
```

| Principle | Means |
|---|---|
| **Informed consent** | People know the purpose and risks, and can leave at any time |
| Confidentiality | Known to the researcher, not told |
| Anonymity | Not known even to the researcher |
| No harm, benefit | Risk must be small and justified |
| Justice | Burden and benefit are shared fairly |
| Honesty | Report also what does not fit |

Children need the consent of a parent **and** their own agreement (*assent*).

**History:** Nuremberg Code (1947), Declaration of Helsinki (1964), Belmont Report (1979: respect for persons, beneficence, justice). In India: the ICMR guidelines and institutional ethics committees.

#### Misconduct (FFP)

| | Means |
|---|---|
| **Fabrication** | Making up data |
| **Falsification** | Changing or hiding data |
| **Plagiarism** | Using others' words or ideas as your own |

| Other bad practice | Means |
|---|---|
| Self-plagiarism | Own old text used again without saying so |
| *Salami slicing* | One study cut into many papers |
| Duplicate submission | Sent to two journals at once |
| *Gift* authorship | A name without work |
| *Ghost* authorship | Work without a name |
| Predatory journal | Takes a fee, gives no real review |

#### UGC plagiarism rules, 2018

| Level | Similarity | For a thesis |
|---|---|---|
| 0 | Up to 10% | No penalty |
| 1 | Above 10% to 40% | Revised script within 6 months |
| 2 | Above 40% to 60% | Barred from submitting a revised script for 1 year |
| 3 | Above 60% | Registration cancelled |

The rules leave out quoted work with full reference, bibliography, common terms and laws. Check [ugc.gov.in](https://www.ugc.gov.in/) for later changes before your exam.

**Expert note: AI tools.** Most publishers say that an AI tool cannot be an author, because it cannot take responsibility, and that its use must be stated. AI can invent references, so check that each one exists.

## Recall

**Which list includes works that you read but did not cite?**

**Bibliography**.

---

**A researcher leaves out three results that do not fit. What is it called?**

**Falsification**.

---

**Citations 10, 9, 5, 4, 4. Find the h-index.**

**4**.

---

**Which number identifies a journal?**

**ISSN**.
