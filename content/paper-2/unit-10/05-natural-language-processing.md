# Natural language processing

Working with human language: grammar, parsing, meaning

## Start

### The idea in one minute

"I saw the man with the telescope." Who has the telescope? You guess from the situation. A computer must learn even this. Natural language processing teaches it.

### Words you need first

| Word | Meaning |
|---|---|
| **Corpus** | a large collection of texts |
| **Morphology** | parts of words |
| **Syntax** | order of words |
| **Semantics** | meaning |
| **Pragmatics** | meaning in the situation |

### The whole picture

```mermaid
flowchart LR
N0["Sound or text"]
N1["Words"]
N2["Sentence structure"]
N3["Meaning"]
N4["Intention"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### What NLP is

Computers that understand and make human language.

**Advantages**

- Talk to machines naturally

**Disadvantages and limits**

- Language is ambiguous, changes, and has irony

**Where it is used**

- Translation, chat, search, correction

### Grammar and language

A grammar says which sentences are correct: sentence → noun phrase + verb phrase.

**Advantages**

- Few rules describe endless sentences

**Disadvantages and limits**

- People often speak without following the rules

### Parsing techniques: the basics

Find the structure. Top-down: from the sentence to the words. Bottom-up: from words to the sentence. Chart parsing remembers parts already found.

```mermaid
flowchart TD
S[Sentence] --> N[Noun phrase]
S --> V[Verb phrase]
N --> D[The]
N --> C[cat]
V --> R[drinks]
V --> M[milk]
```

**Disadvantages and limits**

- One sentence may have many trees

### Semantic analysis: the basics

What do the words mean together?

**Example:** "Bank" near "river" or near "money".

**Where it is used**

- Search engines, translation, answering questions

### Pragmatics

What does the speaker want?

**Example:** "Can you open the window?" is a request and not a question about strength.

**Disadvantages and limits**

- Needs knowledge of the world and the speaker

**Where it is used**

- Voice assistants

> **Common mistake:** Syntax: form. Semantics: literal meaning. Pragmatics: meaning in use.

## Lesson

### First walk-through

**Natural language processing (NLP)** helps computers work with human language: translation, chatbots, voice assistants. **NLU** is understanding, **NLG** is producing.

```mermaid
flowchart TD
  N0["Morphology: parts of words"] --> N1
  N1["Syntax: grammar"] --> N2
  N2["Semantics: meaning"] --> N3
  N3["Discourse: sentences together"] --> N4
  N4["Pragmatics: what is really meant"]
```

**It is hard because of ambiguity.** "I saw the man with the telescope": who has the telescope?

**Levels:**

- **Phonology:** sounds.
- **Morphology:** parts of words: un + happy + ness.
- **Lexical:** word meaning and type (noun, verb).
- **Syntactic:** grammar and sentence structure.
- **Semantic:** meaning of the sentence.
- **Discourse:** links between sentences. In "Ravi came. He sat", who is he?
- **Pragmatic:** real intention. "Can you pass the salt?" is a request.

**Grammar for language:** S → NP VP, NP → Det N, VP → V NP. A **parser** builds the tree.

**Worked example.** "The boy ate the apple": NP (the boy) + VP (ate + NP (the apple)).

**Common steps:** **tokenization** (split into words), **stop-word removal** (the, is), **stemming** (studies → studi) or **lemmatization** (studies → study), **part-of-speech tagging**, **named entity recognition**.

**Kinds of grammar and parsing:** context-free, **transition networks (ATN)**, **case grammar** (who did what to whom), top-down and bottom-up, **chart parsing** (stores partial results).

**Language model:** guesses the next word. A **bigram** looks at one word before: P(tea | drink) = count(drink tea) ÷ count(drink).

**Worked example.** "drink" appears 20 times and "drink tea" 8 times: P = 0.4.

**TF-IDF** marks words that are frequent in one document but rare in others.

**Exam tip.** Bank (river or money) is lexical ambiguity. The telescope sentence is syntactic ambiguity.

**Quick check.** Deciding that "Can you open the window?" is a request belongs to which level?

<details>
<summary>Show the answer</summary>

Pragmatic.

</details>

### Steps of understanding a sentence

```mermaid
flowchart LR
  A[Words: morphology] --> B[Structure: syntax] --> C[Meaning: semantics] --> D[Links between sentences: discourse] --> E[Intention: pragmatics]
```

### Order of the language pipeline

Morphology (word parts) → syntax (structure) → semantics (meaning) → pragmatics (intention). **CYK** parses with a table for every part of the sentence.

### Grammar and parse tree, worked

```text
S  → NP VP
NP → Det N | Det Adj N | Name
VP → V | V NP | V NP PP
PP → P NP
```

"The girl saw a bird":

```mermaid
flowchart TD
  S --> NP1[NP]
  S --> VP
  NP1 --> D1[The]
  NP1 --> N1[girl]
  VP --> V[saw]
  VP --> NP2[NP]
  NP2 --> D2[a]
  NP2 --> N2[bird]
```

### Parsing techniques

- **Top-down:** begin with S and guess. It may loop on left recursion.
- **Bottom-up:** begin with words and join. It may build useless parts.
- **Chart parsing (Earley, CYK):** store parts, never repeat work: O(n³).
- **Transition networks:** **RTN** is a flowchart that can call itself. **ATN** adds registers and tests, for example that "he" goes with "runs".
- **Probabilistic grammar:** gives each rule a chance and picks the likeliest tree.

### Semantic analysis

Find the meaning of words in their place. **Word sense disambiguation:** "bank" near "river" or "money". **Case grammar (Fillmore)** finds roles: in "Asha cut the cake with a knife", Asha is the **agent**, cake the **object**, knife the **instrument**. "The cake was cut by Asha" gives the same roles.

**Reference:** in "The dog chased the cat because it was hungry", what is "it"?

**Word vectors** put similar words near each other: king − man + woman ≈ queen.

### Pragmatics and discourse

**Speech acts (Austin, Searle):** saying can be doing: "I promise". **Indirect:** "It is cold here" may mean "close the window". **Grice's maxims:** say enough, say the truth, be relevant, be clear. We guess hidden meaning when one is broken.

### Language models, worked

Text: "I like tea. I like milk. I drink tea."

P(like given I) = 2/3. P(tea given like) = 1/2. So P("I like tea" after I) = 2/3 × 1/2 = 1/3.

If a pair never appeared, its chance would be 0 and spoil everything. **Laplace smoothing** adds 1 to each count.

**Perplexity:** lower is better; how surprised the model is. Modern systems use **transformers** with **attention**, which look at all words together.

### FASTUS: pulling facts out of text

FASTUS reads news with a **chain of finite automata**:

1. Tokenise (cut into words).
2. Complex words, such as "set up" or "New Delhi".
3. Basic groups: noun groups and verb groups.
4. Complex phrases.
5. Merge structures that speak about the same event.

## Examples

### Bigram probabilities

Count the pair, then divide by the count of the first word.

**1.** Sentences: the bird sang; the cat ran; a dog sat; a cat ran. Find the bigram probability P(ran ∣ cat).

<details><summary>Show the working</summary>

- "cat" appears 2 times. "cat ran" appears 2 times.
- 2 ÷ 2 = **1**

</details>

**2.** Sentences: a cat ran; the dog ran; the cat ran; the bird sang. Find the bigram probability P(ran ∣ cat).

<details><summary>Show the working</summary>

- "cat" appears 2 times. "cat ran" appears 2 times.
- 2 ÷ 2 = **1**

</details>

**3.** Sentences: the dog ran; a dog sat; the cat ran; the dog sat. Find the bigram probability P(ran ∣ cat).

<details><summary>Show the working</summary>

- "cat" appears 1 time. "cat ran" appears 1 time.
- 1 ÷ 1 = **1**

</details>

**4.** Sentences: a dog sat; the cat sat; a bird ran; a cat ran. Find the bigram probability P(cat ∣ a) with add-one smoothing.

<details><summary>Show the working</summary>

- "a" appears 3 times. "a cat" appears 1 time.
- There are 7 different words.
- (1 + 1) ÷ (3 + 7) = **1/5**

</details>

**5.** Sentences: the bird sang; a dog sat; the dog ran; a cat ran. Find the bigram probability P(sat ∣ dog).

<details><summary>Show the working</summary>

- "dog" appears 2 times. "dog sat" appears 1 time.
- 1 ÷ 2 = **1/2**

</details>

**6.** Sentences: the cat sat; the dog sat; a dog sat; the cat ran. Find the bigram probability P(bird ∣ the).

<details><summary>Show the working</summary>

- "the" appears 3 times. "the bird" appears 0 times.
- 0 ÷ 3 = **0**

</details>

**7.** Sentences: the cat sat; a dog sat; the dog sat; the cat ran. Find the bigram probability P(sat ∣ cat) with add-one smoothing.

<details><summary>Show the working</summary>

- "cat" appears 2 times. "cat sat" appears 1 time.
- There are 6 different words.
- (1 + 1) ÷ (2 + 6) = **1/4**

</details>

**8.** Sentences: the dog ran; the bird sang; a cat ran; a bird ran. Find the bigram probability P(sat ∣ cat) with add-one smoothing.

<details><summary>Show the working</summary>

- "cat" appears 1 time. "cat sat" appears 0 times.
- There are 7 different words.
- (0 + 1) ÷ (1 + 7) = **1/8**

</details>

**9.** Sentences: a dog sat; a cat ran; a bird ran; the bird sang. Find the bigram probability P(sat ∣ dog) with add-one smoothing.

<details><summary>Show the working</summary>

- "dog" appears 1 time. "dog sat" appears 1 time.
- There are 8 different words.
- (1 + 1) ÷ (1 + 8) = **2/9**

</details>

**10.** Sentences: the dog sat; the dog ran; a cat ran; a bird ran. Find the bigram probability P(bird ∣ the).

<details><summary>Show the working</summary>

- "the" appears 2 times. "the bird" appears 0 times.
- 0 ÷ 2 = **0**

</details>

**11.** Sentences: the bird sang; a bird ran; the cat ran; a cat ran. Find the bigram probability P(ran ∣ bird).

<details><summary>Show the working</summary>

- "bird" appears 2 times. "bird ran" appears 1 time.
- 1 ÷ 2 = **1/2**

</details>

**12.** Sentences: the dog ran; a bird ran; the cat sat; the cat ran. Find the bigram probability P(cat ∣ the) with add-one smoothing.

<details><summary>Show the working</summary>

- "the" appears 3 times. "the cat" appears 2 times.
- There are 7 different words.
- (2 + 1) ÷ (3 + 7) = **3/10**

</details>

**13.** Sentences: a cat ran; the dog ran; a bird ran; the bird sang. Find the bigram probability P(dog ∣ the).

<details><summary>Show the working</summary>

- "the" appears 2 times. "the dog" appears 1 time.
- 1 ÷ 2 = **1/2**

</details>

**14.** Sentences: the cat ran; the dog sat; a bird ran; the bird sang. Find the bigram probability P(sang ∣ bird).

<details><summary>Show the working</summary>

- "bird" appears 2 times. "bird sang" appears 1 time.
- 1 ÷ 2 = **1/2**

</details>

**15.** Sentences: the cat ran; the cat sat; the dog sat; a bird ran. Find the bigram probability P(dog ∣ a).

<details><summary>Show the working</summary>

- "a" appears 1 time. "a dog" appears 0 times.
- 0 ÷ 1 = **0**

</details>

**16.** Sentences: the dog ran; a cat ran; the cat ran; the dog sat. Find the bigram probability P(ran ∣ dog).

<details><summary>Show the working</summary>

- "dog" appears 2 times. "dog ran" appears 1 time.
- 1 ÷ 2 = **1/2**

</details>

**17.** Sentences: a bird ran; the cat ran; a dog sat; the dog sat. Find the bigram probability P(sang ∣ bird) with add-one smoothing.

<details><summary>Show the working</summary>

- "bird" appears 1 time. "bird sang" appears 0 times.
- There are 7 different words.
- (0 + 1) ÷ (1 + 7) = **1/8**

</details>

**18.** Sentences: a cat ran; the dog ran; a dog sat; the cat ran. Find the bigram probability P(bird ∣ a).

<details><summary>Show the working</summary>

- "a" appears 2 times. "a bird" appears 0 times.
- 0 ÷ 2 = **0**

</details>

**19.** Sentences: the dog sat; the cat sat; a dog sat; the bird sang. Find the bigram probability P(dog ∣ the).

<details><summary>Show the working</summary>

- "the" appears 3 times. "the dog" appears 1 time.
- 1 ÷ 3 = **1/3**

</details>

**20.** Sentences: a dog sat; a cat ran; the bird sang; the cat ran. Find the bigram probability P(ran ∣ dog).

<details><summary>Show the working</summary>

- "dog" appears 1 time. "dog ran" appears 0 times.
- 0 ÷ 1 = **0**

</details>

## Remember

### Natural language processing

```mermaid
flowchart LR
  P[Phonology: sounds] --> M[Morphology: word parts] --> S[Syntax: sentence] --> Se[Semantics: meaning] --> D[Discourse: several sentences] --> Pr[Pragmatics: purpose]
```

| Level | Ambiguity |
|---|---|
| Word | "Bank" of a river or of money |
| Structure | "Old men and women" |
| Reference | "Ravi told Sen that *he* won" |
| Pragmatic | "Can you pass the salt?" is a request, not a question |

**Grammar:** S → NP VP; NP → Det N; VP → V NP.

```mermaid
flowchart TD
  S --> NP1[NP]
  S --> VP
  NP1 --> D1[The]
  NP1 --> N1[student]
  VP --> V[reads]
  VP --> NP2[NP]
  NP2 --> D2[a]
  NP2 --> N2[book]
```

| Parsing | Point |
|---|---|
| Top-down, bottom-up | As in compilers |
| Chart (Earley, CYK) | Keeps partial results; O(n³) |
| ATN (augmented transition network) | A network with registers and tests |
| Probabilistic | Picks the likeliest tree |
| Dependency | Links words directly |

**Semantic analysis:** *semantic grammar* (rules use meaning, such as SHIP), *case grammar* (agent, object, instrument; Fillmore), conceptual dependency.

**Preparation of text:** tokenise; remove stop words; **stemming** cuts endings (studies → studi); **lemmatisation** gives the dictionary word (studies → study); tag parts of speech; find names.

**n-gram model:** P(word given the word before) = count(pair)/count(first word). **TF-IDF** = frequency in this document × log(documents ÷ documents that have the word). A word in every document gets **0**.

**Modern systems:** word vectors (word2vec), then *transformers* with *attention*, the base of today's large language models.

## Recall

**"Can you open the window?" At which level is it understood as a request?**

**Pragmatics**.
