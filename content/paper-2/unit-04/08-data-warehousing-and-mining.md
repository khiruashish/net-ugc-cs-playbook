# Data warehousing and mining

A big store for analysis, and finding patterns: OLAP, association rules, classification, clustering

## Start

### The idea in one minute

A supermarket notices that people who buy bread often buy butter. Nobody told it so: the pattern was hidden in millions of bills. Collecting them is warehousing and finding the pattern is mining.

### Words you need first

| Word | Meaning |
|---|---|
| **Warehouse** | a large store of old and new data for analysis |
| **ETL** | extract, transform, load |
| **Fact** | a number such as sales |
| **Dimension** | a view such as time or place |
| **Training data** | examples to learn from |

### The whole picture

```mermaid
flowchart LR
N0["Daily databases"]
N1["Clean and combine"]
N2["Warehouse"]
N3["OLAP and mining"]
N4["Decision"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Data warehouse: the basics

Subject-oriented, integrated, time-variant and non-volatile (Inmon): it is for study and not for daily entries.

**Advantages**

- One view of the whole business
- History

**Disadvantages and limits**

- Costly, slow to build
- Not up to the minute

### Data modelling for warehouses

Star schema: a fact table in the middle and simple dimension tables around. Snowflake: the dimensions are split further. Galaxy: several fact tables.

```mermaid
flowchart LR
T[Time] --- F[Sales facts]
P[Product] --- F
F --- S[Shop]
F --- C[Customer]
```

**Advantages**

- **Star:** quick and simple
- **Snowflake:** less repetition

**Disadvantages and limits**

- **Snowflake:** more joins

### Concept hierarchy

Levels from detailed to general: day → month → year. Roll-up goes up and drill-down goes down.

```mermaid
flowchart TD
N0["Year"]
N1["Quarter"]
N2["Month"]
N3["Day"]
N0 --> N1
N1 --> N2
N2 --> N3
```

**Where it is used**

- Reports by day, month, year, or shop, city, state

### OLTP and OLAP

OLTP runs the business (many small changes). OLAP studies it (few large questions).

**Example:** Booking a ticket: OLTP. "Which route earned most last year?": OLAP.

**Advantages**

- **OLTP:** quick and up to date
- **OLAP:** deep answers

**Disadvantages and limits**

- **OLTP:** poor for analysis
- **OLAP:** not up to the minute

### Association rules: the basics

Things that appear together. Support: how often. Confidence: how sure.

**Example:** 100 bills, 20 with bread, 15 of them with butter: support 15%, confidence 75%.

**Disadvantages and limits**

- Very many useless rules

**Where it is used**

- Shop shelves, "bought together" lists

### Classification: the basics

Learn from labelled examples to give a label to new ones.

**Where it is used**

- Spam or not, sick or healthy

### k-nearest neighbour

Ask the k nearest known examples and follow the majority.

**Advantages**

- No training
- Easy

**Disadvantages and limits**

- Slow with big data
- Bad if the scales differ

### Support vector machine

Draws the widest possible street between two classes.

**Advantages**

- Strong with many features and few examples

**Disadvantages and limits**

- Slow for very large data
- Hard to explain

### Clustering: the basics

Makes groups without labels: k-means, hierarchical, DBSCAN.

**Disadvantages and limits**

- **k-means:** you must choose k
- Different starts, different results

**Where it is used**

- Kinds of customers, regions

### Regression: the basics

Predicts a number, for example the price of a house from its size.

**Disadvantages and limits**

- Dangerous outside the range of the known data

**Where it is used**

- Prices, demand, temperature

### Hidden Markov model: the basics

You see signs but not the real state.

**Example:** A friend tells you only "walked" or "stayed home", and you guess the weather.

**Where it is used**

- Speech, handwriting, gene finding

### Summarisation and dependency modelling

Summarisation gives a short picture, such as averages. Dependency modelling shows which facts influence which.

**Where it is used**

- Reports for managers; finding what influences sales

### Link, sequence and social network analysis

Link analysis studies who points to whom (PageRank). Sequence analysis studies order (phone, then cover). Social network analysis finds groups and important people.

**Where it is used**

- Search engines, fraud, spread of news

## Lesson

### First walk-through

Daily systems (**OLTP**) handle many small updates, such as ticket booking. A **data warehouse** is a separate, large store of history used for analysis (**OLAP**).

A warehouse is **subject-oriented** (about sales or customers), **integrated** (one format), **time-variant** (keeps history) and **non-volatile** (loaded, rarely changed). **ETL** means extract, transform, load. A **data mart** is a small warehouse for one department.

**Star schema:** a central **fact table** (sales amounts) with **dimension tables** around it (time, place, product). **Snowflake schema:** the dimensions are normalised further.

**OLAP actions:** **roll-up** (day to month), **drill-down** (month to day), **slice** (fix one dimension), **dice** (choose ranges on several), **pivot** (turn the table).

**Data mining** finds hidden patterns:

- **Association rules:** "who buys bread also buys butter".
- **Classification:** put items into known groups (spam or not). Learns from labelled examples.
- **Clustering:** find groups with no labels. **k-means** is common.
- **Regression:** predict a number.

**Worked example.** 100 bills: 40 have bread, 30 have bread and butter. For bread → butter: **support** = 30/100 = 30%, **confidence** = 30/40 = 75%.

**Apriori rule:** if an item set is not frequent, no larger set containing it can be frequent.

**Exam tip.** Classification is supervised. Clustering is unsupervised.

**Quick check.** Moving from yearly to monthly sales is which OLAP action?

<details>
<summary>Show the answer</summary>

Drill-down.

</details>

### OLTP and OLAP compared

| | OLTP | OLAP |
|---|---|---|
| Used for | Daily work | Analysis |
| Example | Book a ticket | Which month sells most? |
| Data | Present | History |
| Work | Many small writes | Few large reads |
| Design | Normalised | Star schema |

**ROLAP** keeps data in tables, **MOLAP** in multi-dimensional arrays, and **HOLAP** mixes them.

### Data cube and concept hierarchy

A **cube** has dimensions such as product, city and time. A **concept hierarchy** orders the levels: day → month → quarter → year, or shop → city → state → country. Roll-up climbs it and drill-down goes down.

```mermaid
flowchart LR
  R["Moves in a data cube"] --> N0["Roll-up: day to month"]
  R --> N1["Drill-down: month to day"]
  R --> N2["Slice: fix one side"]
  R --> N3["Dice: pick a small cube"]
  R --> N4["Pivot: turn it"]
```

**Worked example.** With n dimensions there are 2ⁿ possible group-bys (**cuboids**). With 3 dimensions: 8, from "all together" to "each product, city and day".

**Measures:** **distributive** (sum, count: totals can be added), **algebraic** (average: from sum and count), **holistic** (median: needs all the data).

### Steps of data mining (KDD)

```mermaid
flowchart TD
  N0["Select data"] --> N1
  N1["Clean it"] --> N2
  N2["Transform it"] --> N3
  N3["Mine: find patterns"] --> N4
  N4["Judge and show the knowledge"]
```

Clean → integrate → select → transform → **mine** → evaluate → present. Cleaning takes the most time: missing values, typing mistakes and duplicates.

### Choosing the right mining task

| Question | Task |
|---|---|
| Is this mail spam? | Classification |
| Which customers are alike? (no labels) | Clustering |
| What will the price be? | Regression |
| What sells together? | Association |
| Which payment looks strange? | Outlier (anomaly) detection |

**Clustering families:** partitioning (k-means, k-medoids), hierarchical (AGNES joins, DIANA splits), density (DBSCAN), grid (STING), model (EM). Decision trees and k-NN are **not** clustering.

**Ensembles:** **bagging** trains on random samples and votes (random forest). **Boosting** gives more weight to earlier mistakes.

**Data mining** finds useful patterns in large data; it is one step of **KDD**.

### Association rules with Apriori, worked

Bills: {milk, bread}, {milk, butter}, {bread, butter}, {milk, bread, butter}. Minimum support 2.

1. Singles: milk 3, bread 3, butter 3. All pass.
2. Pairs: milk-bread 2, milk-butter 2, bread-butter 2. All pass.
3. Triple: 1. It fails.

Rule milk → bread: support 2/4 = 50%, confidence 2/3 = 67%. **Lift** = confidence ÷ support(bread) = 0.67/0.75 = 0.89. Below 1 means they appear together less than chance would suggest.

**FP-growth** does the same with a tree and no candidate lists.

### Classification methods

- **Decision tree:** questions like a quiz. Choose the question that reduces mixing most (**information gain**, Gini).

**Worked example.** A box has 4 yes and 4 no: entropy = 1 (fully mixed). A box with only yes: entropy = 0.

- **Naive Bayes:** uses Bayes' theorem and treats features as independent.
- **k-nearest neighbour (k-NN):** ask the k closest examples and take the majority. No training, but slow when answering. Use an odd k for two classes.
- **Support vector machine (SVM):** draws the line with the widest gap (**margin**) between two groups. The closest points are the **support vectors**. A **kernel** handles groups that a straight line cannot separate.

| | Said yes | Said no |
|---|---|---|
| **Really yes** | 40 (TP) | 10 (FN) |
| **Really no** | 20 (FP) | 30 (TN) |

Accuracy = 70/100. **Precision** = 40/60 = 67%. **Recall** = 40/50 = 80%.

### Clustering, worked with k-means

Points 1, 2, 9, 10, with k = 2 and starting centres 1 and 2.

```mermaid
flowchart TD
  N0["Choose k centres"] --> N1
  N1["Put each point with the nearest centre"] --> N2
  N2["Move each centre to the mean"] --> N0
```

1. Nearest: {1} and {2, 9, 10}. New centres 1 and 7.
2. Nearest: {1, 2} and {9, 10}. New centres 1.5 and 9.5.
3. Nothing changes. Stop.

**Hierarchical** clustering joins the nearest groups step by step into a tree (**dendrogram**). **DBSCAN** finds crowded areas and marks lonely points as noise.

### Fuzzy c-means, PCA and overfitting

**k-means** puts a point in one group. **Fuzzy c-means** gives it a share in every group, such as 0.8 and 0.2; the shares add up to 1.

**Manhattan distance:** ∣x₁ − x₂∣ + ∣y₁ − y₂∣. Example: (1, 2) to (4, 6): 3 + 4 = 7. Euclidean: 5. With Manhattan distance the best centre is the **median**.

**PCA (principal component analysis)** replaces many related columns by a few new ones that keep most of the variation. It is unsupervised.

**Overfitting:** good on old data, bad on new. **Apriori** uses: every subset of a frequent set is frequent.

### Regression, hidden Markov models and sequences

**Linear regression** fits y = a + bx, the line with the least squared error. For points (1, 2), (2, 4), (3, 6) it is y = 2x. **Logistic regression** gives a probability for yes or no.

A **hidden Markov model (HMM)** has states you cannot see and signs you can. You see a friend carry an umbrella and guess the weather. **Forward algorithm:** how likely are these signs? **Viterbi:** what is the most likely hidden path? **Baum-Welch:** learn the numbers. Used in speech recognition.

**Sequence mining** finds order: "phone, then case, then earphones".

### Summarisation, dependency, link and social network analysis

**Summarisation** gives short descriptions, such as averages for each group. **Dependency modelling** finds which facts depend on others. **Link analysis** studies connections: **PageRank** says that a page is important if important pages link to it. **Social network analysis** looks at people as dots: who has the most links (**degree centrality**), who lies on many paths (**betweenness**), and which groups are close (**communities**).

### Data scrubbing, and rules from a decision tree

**Data scrubbing (cleaning)** improves the quality of data **before** it goes into the warehouse: spelling, duplicates, missing values. Then an **upgrade** or load follows. A warehouse also keeps **summary** data that daily systems do not have.

**Tree to rules:** follow a branch and join its tests with **AND**; join different branches with **OR**.

**Worked example.** "Rain = no AND holiday = yes → go out" OR "Rain = yes AND car = yes → go out".

**C4.5** builds decision trees. **Linear regression** gives a number; **logistic regression** gives a class.

**DBSCAN, in order:** find neighbours and mark core points → start a cluster at a core point → add everything reachable → leave the rest as noise.

### Underfitting and overfitting

| | Training data | New data | Cause |
|---|---|---|---|
| **Underfitting** | Bad | Bad | The model is too simple |
| Good fit | Good | Good | |
| **Overfitting** | Very good | Bad | The model has learned the noise |

**Worked example.** A straight line through points that lie on a curve underfits. A wild curve through every single point overfits.

**Against underfitting:** a richer model, better columns, longer training. **Against overfitting:** more data, a simpler model, pruning a tree, stopping early.

**Is a rule interesting?** Support (how often), confidence (how sure) and lift (better than chance) measure this.

## Examples

### Support, confidence and lift

Count the bills. Support uses all bills. Confidence uses only the bills with the left item.

**1.** Five bills: bread, milk, tea; milk, tea, eggs; bread, tea, eggs; bread, milk; tea, eggs. Find the support, confidence and lift of milk → bread.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 2/5 = **40%**
- Confidence = both ÷ bills with milk = 2/3 = **66.67%**
- Lift = confidence ÷ support of bread = 0.67 ÷ 0.6 = **1.11**
- Lift above 1: they are bought together more than by chance.

</details>

**2.** Five bills: milk, tea; milk, tea; bread, tea, eggs; milk, tea, eggs; milk, tea. Find the support, confidence and lift of tea → eggs.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 2/5 = **40%**
- Confidence = both ÷ bills with tea = 2/5 = **40%**
- Lift = confidence ÷ support of eggs = 0.4 ÷ 0.4 = **1**
- Lift is 1: there is no link.

</details>

**3.** Five bills: tea, eggs; milk, tea, eggs; bread, tea, eggs; bread, tea, eggs; bread, milk. Find the support, confidence and lift of tea → bread.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 2/5 = **40%**
- Confidence = both ÷ bills with tea = 2/4 = **50%**
- Lift = confidence ÷ support of bread = 0.5 ÷ 0.6 = **0.83**
- Lift below 1: they are bought together less than by chance.

</details>

**4.** Five bills: bread, milk; milk, tea, eggs; milk, tea, eggs; bread, tea; bread, tea. Find the support, confidence and lift of bread → milk.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 1/5 = **20%**
- Confidence = both ÷ bills with bread = 1/3 = **33.33%**
- Lift = confidence ÷ support of milk = 0.33 ÷ 0.6 = **0.56**
- Lift below 1: they are bought together less than by chance.

</details>

**5.** Five bills: tea, eggs; milk, tea, eggs; milk, tea, eggs; bread, tea, eggs; bread, tea. Find the support, confidence and lift of milk → eggs.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 2/5 = **40%**
- Confidence = both ÷ bills with milk = 2/2 = **100%**
- Lift = confidence ÷ support of eggs = 1 ÷ 0.8 = **1.25**
- Lift above 1: they are bought together more than by chance.

</details>

**6.** Five bills: bread, milk; bread, tea, eggs; bread, eggs; bread, tea, eggs; bread, tea. Find the support, confidence and lift of bread → eggs.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 3/5 = **60%**
- Confidence = both ÷ bills with bread = 3/5 = **60%**
- Lift = confidence ÷ support of eggs = 0.6 ÷ 0.6 = **1**
- Lift is 1: there is no link.

</details>

**7.** Five bills: bread, milk, eggs; bread, eggs; bread, milk, tea; bread, milk; milk, tea, eggs. Find the support, confidence and lift of bread → eggs.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 2/5 = **40%**
- Confidence = both ÷ bills with bread = 2/4 = **50%**
- Lift = confidence ÷ support of eggs = 0.5 ÷ 0.6 = **0.83**
- Lift below 1: they are bought together less than by chance.

</details>

**8.** Five bills: bread, eggs; milk, tea, eggs; milk, tea, eggs; milk, tea; bread, milk, eggs. Find the support, confidence and lift of eggs → bread.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 2/5 = **40%**
- Confidence = both ÷ bills with eggs = 2/4 = **50%**
- Lift = confidence ÷ support of bread = 0.5 ÷ 0.4 = **1.25**
- Lift above 1: they are bought together more than by chance.

</details>

**9.** Five bills: milk, tea, eggs; bread, tea; milk, tea; milk, tea, eggs; bread, tea, eggs. Find the support, confidence and lift of eggs → milk.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 2/5 = **40%**
- Confidence = both ÷ bills with eggs = 2/3 = **66.67%**
- Lift = confidence ÷ support of milk = 0.67 ÷ 0.6 = **1.11**
- Lift above 1: they are bought together more than by chance.

</details>

**10.** Five bills: bread, tea; bread, tea; milk, tea, eggs; bread, milk; milk, eggs. Find the support, confidence and lift of tea → eggs.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 1/5 = **20%**
- Confidence = both ÷ bills with tea = 1/3 = **33.33%**
- Lift = confidence ÷ support of eggs = 0.33 ÷ 0.4 = **0.83**
- Lift below 1: they are bought together less than by chance.

</details>

**11.** Five bills: bread, eggs; milk, eggs; milk, tea; bread, milk, eggs; tea, eggs. Find the support, confidence and lift of bread → milk.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 1/5 = **20%**
- Confidence = both ÷ bills with bread = 1/2 = **50%**
- Lift = confidence ÷ support of milk = 0.5 ÷ 0.6 = **0.83**
- Lift below 1: they are bought together less than by chance.

</details>

**12.** Five bills: bread, milk, tea; bread, tea, eggs; bread, tea, eggs; bread, eggs; bread, eggs. Find the support, confidence and lift of milk → bread.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 1/5 = **20%**
- Confidence = both ÷ bills with milk = 1/1 = **100%**
- Lift = confidence ÷ support of bread = 1 ÷ 1 = **1**
- Lift is 1: there is no link.

</details>

**13.** Five bills: bread, milk; tea, eggs; bread, tea, eggs; bread, eggs; bread, milk, eggs. Find the support, confidence and lift of bread → tea.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 1/5 = **20%**
- Confidence = both ÷ bills with bread = 1/4 = **25%**
- Lift = confidence ÷ support of tea = 0.25 ÷ 0.4 = **0.62**
- Lift below 1: they are bought together less than by chance.

</details>

**14.** Five bills: bread, milk, eggs; milk, tea; milk, tea, eggs; bread, tea, eggs; bread, milk, tea. Find the support, confidence and lift of tea → eggs.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 2/5 = **40%**
- Confidence = both ÷ bills with tea = 2/4 = **50%**
- Lift = confidence ÷ support of eggs = 0.5 ÷ 0.6 = **0.83**
- Lift below 1: they are bought together less than by chance.

</details>

**15.** Five bills: bread, eggs; bread, tea; bread, milk, tea; tea, eggs; bread, tea, eggs. Find the support, confidence and lift of bread → tea.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 3/5 = **60%**
- Confidence = both ÷ bills with bread = 3/4 = **75%**
- Lift = confidence ÷ support of tea = 0.75 ÷ 0.8 = **0.94**
- Lift below 1: they are bought together less than by chance.

</details>

**16.** Five bills: bread, milk, tea; milk, tea, eggs; milk, tea; bread, tea, eggs; tea, eggs. Find the support, confidence and lift of bread → eggs.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 1/5 = **20%**
- Confidence = both ÷ bills with bread = 1/2 = **50%**
- Lift = confidence ÷ support of eggs = 0.5 ÷ 0.6 = **0.83**
- Lift below 1: they are bought together less than by chance.

</details>

**17.** Five bills: tea, eggs; bread, milk, eggs; bread, milk, tea; bread, milk, tea; bread, tea. Find the support, confidence and lift of bread → milk.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 3/5 = **60%**
- Confidence = both ÷ bills with bread = 3/4 = **75%**
- Lift = confidence ÷ support of milk = 0.75 ÷ 0.6 = **1.25**
- Lift above 1: they are bought together more than by chance.

</details>

**18.** Five bills: bread, milk; milk, tea; bread, eggs; bread, tea, eggs; tea, eggs. Find the support, confidence and lift of bread → tea.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 1/5 = **20%**
- Confidence = both ÷ bills with bread = 1/3 = **33.33%**
- Lift = confidence ÷ support of tea = 0.33 ÷ 0.6 = **0.56**
- Lift below 1: they are bought together less than by chance.

</details>

**19.** Five bills: bread, tea, eggs; bread, milk; milk, tea; bread, eggs; bread, milk, tea. Find the support, confidence and lift of milk → tea.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 2/5 = **40%**
- Confidence = both ÷ bills with milk = 2/3 = **66.67%**
- Lift = confidence ÷ support of tea = 0.67 ÷ 0.6 = **1.11**
- Lift above 1: they are bought together more than by chance.

</details>

**20.** Five bills: milk, tea; milk, eggs; milk, tea; milk, eggs; milk, tea, eggs. Find the support, confidence and lift of eggs → milk.

<details><summary>Show the working</summary>

- Support = bills with both ÷ all = 3/5 = **60%**
- Confidence = both ÷ bills with eggs = 3/3 = **100%**
- Lift = confidence ÷ support of milk = 1 ÷ 1 = **1**
- Lift is 1: there is no link.

</details>

### k-means clustering

Give each point to the nearest mean, find the new means, and repeat until nothing changes.

**1.** Group 1, 8, 9, 20, 35, 39 into 2 clusters by k-means, starting with means 20, 39.

<details><summary>Show the working</summary>

- Round 1: {1, 8, 9, 20} and {35, 39}, new means 9.5, 37
- Round 2: {1, 8, 9, 20} and {35, 39}, new means 9.5, 37
- The means do not change any more.
- **{1, 8, 9, 20} and {35, 39}**

</details>

**2.** Group 5, 16, 18, 27, 28, 29 into 2 clusters by k-means, starting with means 5, 18.

<details><summary>Show the working</summary>

- Round 1: {5} and {16, 18, 27, 28, 29}, new means 5, 23.6
- Round 2: {5} and {16, 18, 27, 28, 29}, new means 5, 23.6
- The means do not change any more.
- **{5} and {16, 18, 27, 28, 29}**

</details>

**3.** Group 4, 7, 21, 32, 34, 39 into 2 clusters by k-means, starting with means 32, 39.

<details><summary>Show the working</summary>

- Round 1: {4, 7, 21, 32, 34} and {39}, new means 19.6, 39
- Round 2: {4, 7, 21} and {32, 34, 39}, new means 10.67, 35
- Round 3: {4, 7, 21} and {32, 34, 39}, new means 10.67, 35
- The means do not change any more.
- **{4, 7, 21} and {32, 34, 39}**

</details>

**4.** Group 6, 10, 11, 24, 32, 35 into 2 clusters by k-means, starting with means 32, 24.

<details><summary>Show the working</summary>

- Round 1: {32, 35} and {6, 10, 11, 24}, new means 33.5, 12.75
- Round 2: {24, 32, 35} and {6, 10, 11}, new means 30.33, 9
- Round 3: {24, 32, 35} and {6, 10, 11}, new means 30.33, 9
- The means do not change any more.
- **{24, 32, 35} and {6, 10, 11}**

</details>

**5.** Group 14, 17, 24, 26, 35, 37 into 2 clusters by k-means, starting with means 26, 14.

<details><summary>Show the working</summary>

- Round 1: {24, 26, 35, 37} and {14, 17}, new means 30.5, 15.5
- Round 2: {24, 26, 35, 37} and {14, 17}, new means 30.5, 15.5
- The means do not change any more.
- **{24, 26, 35, 37} and {14, 17}**

</details>

**6.** Group 1, 7, 15, 22, 26, 28 into 2 clusters by k-means, starting with means 1, 22.

<details><summary>Show the working</summary>

- Round 1: {1, 7} and {15, 22, 26, 28}, new means 4, 22.75
- Round 2: {1, 7} and {15, 22, 26, 28}, new means 4, 22.75
- The means do not change any more.
- **{1, 7} and {15, 22, 26, 28}**

</details>

**7.** Group 15, 19, 21, 23, 27, 31 into 2 clusters by k-means, starting with means 19, 21.

<details><summary>Show the working</summary>

- Round 1: {15, 19} and {21, 23, 27, 31}, new means 17, 25.5
- Round 2: {15, 19, 21} and {23, 27, 31}, new means 18.33, 27
- Round 3: {15, 19, 21} and {23, 27, 31}, new means 18.33, 27
- The means do not change any more.
- **{15, 19, 21} and {23, 27, 31}**

</details>

**8.** Group 3, 7, 19, 25, 38, 39 into 2 clusters by k-means, starting with means 3, 7.

<details><summary>Show the working</summary>

- Round 1: {3} and {7, 19, 25, 38, 39}, new means 3, 25.6
- Round 2: {3, 7} and {19, 25, 38, 39}, new means 5, 30.25
- Round 3: {3, 7} and {19, 25, 38, 39}, new means 5, 30.25
- The means do not change any more.
- **{3, 7} and {19, 25, 38, 39}**

</details>

**9.** Group 3, 10, 17, 21, 32, 37 into 2 clusters by k-means, starting with means 17, 32.

<details><summary>Show the working</summary>

- Round 1: {3, 10, 17, 21} and {32, 37}, new means 12.75, 34.5
- Round 2: {3, 10, 17, 21} and {32, 37}, new means 12.75, 34.5
- The means do not change any more.
- **{3, 10, 17, 21} and {32, 37}**

</details>

**10.** Group 2, 11, 15, 29, 31, 32 into 2 clusters by k-means, starting with means 29, 31.

<details><summary>Show the working</summary>

- Round 1: {2, 11, 15, 29} and {31, 32}, new means 14.25, 31.5
- Round 2: {2, 11, 15} and {29, 31, 32}, new means 9.33, 30.67
- Round 3: {2, 11, 15} and {29, 31, 32}, new means 9.33, 30.67
- The means do not change any more.
- **{2, 11, 15} and {29, 31, 32}**

</details>

**11.** Group 19, 22, 25, 29, 33, 38 into 2 clusters by k-means, starting with means 33, 19.

<details><summary>Show the working</summary>

- Round 1: {29, 33, 38} and {19, 22, 25}, new means 33.33, 22
- Round 2: {29, 33, 38} and {19, 22, 25}, new means 33.33, 22
- The means do not change any more.
- **{29, 33, 38} and {19, 22, 25}**

</details>

**12.** Group 7, 14, 20, 23, 35, 36 into 2 clusters by k-means, starting with means 7, 20.

<details><summary>Show the working</summary>

- Round 1: {7} and {14, 20, 23, 35, 36}, new means 7, 25.6
- Round 2: {7, 14} and {20, 23, 35, 36}, new means 10.5, 28.5
- Round 3: {7, 14} and {20, 23, 35, 36}, new means 10.5, 28.5
- The means do not change any more.
- **{7, 14} and {20, 23, 35, 36}**

</details>

**13.** Group 12, 14, 18, 19, 29, 38 into 2 clusters by k-means, starting with means 19, 18.

<details><summary>Show the working</summary>

- Round 1: {19, 29, 38} and {12, 14, 18}, new means 28.67, 14.67
- Round 2: {29, 38} and {12, 14, 18, 19}, new means 33.5, 15.75
- Round 3: {29, 38} and {12, 14, 18, 19}, new means 33.5, 15.75
- The means do not change any more.
- **{29, 38} and {12, 14, 18, 19}**

</details>

**14.** Group 4, 6, 9, 19, 36, 38 into 2 clusters by k-means, starting with means 9, 4.

<details><summary>Show the working</summary>

- Round 1: {9, 19, 36, 38} and {4, 6}, new means 25.5, 5
- Round 2: {19, 36, 38} and {4, 6, 9}, new means 31, 6.33
- Round 3: {19, 36, 38} and {4, 6, 9}, new means 31, 6.33
- The means do not change any more.
- **{19, 36, 38} and {4, 6, 9}**

</details>

**15.** Group 11, 14, 17, 22, 33, 37 into 2 clusters by k-means, starting with means 37, 22.

<details><summary>Show the working</summary>

- Round 1: {33, 37} and {11, 14, 17, 22}, new means 35, 16
- Round 2: {33, 37} and {11, 14, 17, 22}, new means 35, 16
- The means do not change any more.
- **{33, 37} and {11, 14, 17, 22}**

</details>

**16.** Group 4, 24, 25, 26, 29, 32 into 2 clusters by k-means, starting with means 25, 4.

<details><summary>Show the working</summary>

- Round 1: {24, 25, 26, 29, 32} and {4}, new means 27.2, 4
- Round 2: {24, 25, 26, 29, 32} and {4}, new means 27.2, 4
- The means do not change any more.
- **{24, 25, 26, 29, 32} and {4}**

</details>

**17.** Group 7, 8, 24, 29, 31, 39 into 2 clusters by k-means, starting with means 31, 39.

<details><summary>Show the working</summary>

- Round 1: {7, 8, 24, 29, 31} and {39}, new means 19.8, 39
- Round 2: {7, 8, 24, 29} and {31, 39}, new means 17, 35
- Round 3: {7, 8, 24} and {29, 31, 39}, new means 13, 33
- Round 4: {7, 8} and {24, 29, 31, 39}, new means 7.5, 30.75
- Round 5: {7, 8} and {24, 29, 31, 39}, new means 7.5, 30.75
- The means do not change any more.
- **{7, 8} and {24, 29, 31, 39}**

</details>

**18.** Group 8, 9, 12, 15, 37, 39 into 2 clusters by k-means, starting with means 37, 39.

<details><summary>Show the working</summary>

- Round 1: {8, 9, 12, 15, 37} and {39}, new means 16.2, 39
- Round 2: {8, 9, 12, 15} and {37, 39}, new means 11, 38
- Round 3: {8, 9, 12, 15} and {37, 39}, new means 11, 38
- The means do not change any more.
- **{8, 9, 12, 15} and {37, 39}**

</details>

**19.** Group 9, 18, 20, 30, 31, 34 into 2 clusters by k-means, starting with means 20, 18.

<details><summary>Show the working</summary>

- Round 1: {20, 30, 31, 34} and {9, 18}, new means 28.75, 13.5
- Round 2: {30, 31, 34} and {9, 18, 20}, new means 31.67, 15.67
- Round 3: {30, 31, 34} and {9, 18, 20}, new means 31.67, 15.67
- The means do not change any more.
- **{30, 31, 34} and {9, 18, 20}**

</details>

**20.** Group 1, 5, 7, 26, 30, 39 into 2 clusters by k-means, starting with means 39, 7.

<details><summary>Show the working</summary>

- Round 1: {26, 30, 39} and {1, 5, 7}, new means 31.67, 4.33
- Round 2: {26, 30, 39} and {1, 5, 7}, new means 31.67, 4.33
- The means do not change any more.
- **{26, 30, 39} and {1, 5, 7}**

</details>

## Remember

### Data warehouse

**Start here.** The billing counter needs *today's bill now*. The manager needs *sales of five years by region*. One database cannot serve both well. The warehouse is built for the manager.

Inmon's four words: **subject-oriented, integrated, time-variant, non-volatile**.

| | OLTP | OLAP |
|---|---|---|
| User | Clerk | Analyst |
| Work | Many short updates | Few large reads |
| Data | Current, detailed | Historical, summarised |
| Design | Normalised | Star or snowflake |

```mermaid
flowchart LR
  S1[(Sales)] --> E[Extract, transform, load]
  S2[(Stock)] --> E
  E --> W[(Warehouse)]
  W --> M1[(Data mart)]
  W --> O[OLAP and reports]
  M1 --> O
```

#### Star schema

```mermaid
erDiagram
  TIME ||--o{ SALES : when
  PRODUCT ||--o{ SALES : what
  STORE ||--o{ SALES : where
  SALES {
    int time_id FK
    int product_id FK
    int store_id FK
    decimal amount
  }
```

The **fact table** has numbers and foreign keys. The **dimensions** describe them. *Snowflake:* dimensions are normalised into more tables. *Fact constellation:* several fact tables share dimensions.

**Concept hierarchy:** day < month < quarter < year.

| OLAP step | Meaning |
|---|---|
| Roll-up | Climb: month to quarter |
| Drill-down | Go down: year to month |
| Slice | Fix **one** dimension: year = 2025 |
| Dice | Choose ranges on **several** |
| Pivot | Turn rows into columns |

n dimensions give **2ⁿ** cuboids. With hierarchies of Lᵢ levels: Π(Lᵢ + 1).

### Data mining

**KDD steps:** clean → integrate → select → transform → **mine** → evaluate → present.

```mermaid
flowchart TD
  Q{Are there labelled examples?} -->|Yes| A{What is predicted?}
  Q -->|No| B[Clustering, association, summarisation]
  A -->|A class| C[Classification]
  A -->|A number| D[Regression]
```

#### Association rules

**Start here.** "People who buy bread also buy butter."

| Bill | Items |
|---|---|
| 1 | bread, butter, milk |
| 2 | bread, butter |
| 3 | bread, jam |
| 4 | milk, jam |

For bread → butter:

- **Support** = bills with both ÷ all = 2/4 = **50%**.
- **Confidence** = bills with both ÷ bills with bread = 2/3 = **67%**.
- **Lift** = confidence ÷ support of butter = 0.667/0.5 = **1.33**. Above 1 means that they go together.

**Apriori:** if {bread, jam} is rare, every larger set with it is rare too, so skip those. **FP-growth** avoids making candidates by using a tree.

d items give 3ᵈ − 2ᵈ⁺¹ + 1 possible rules: for d = 3, **12**.

#### Classification

| Method | Idea |
|---|---|
| Decision tree | Ask the question that best separates the classes |
| Naive Bayes | Bayes' theorem; assumes independent features |
| k-NN | Vote of the k nearest examples; no training ("lazy") |
| SVM | The widest street between two classes |

**Decision tree measure.** Entropy = −Σ p log₂ p. For 9 yes and 5 no it is 0.940; for an even split 1; for a pure group 0. ID3 takes the largest *information gain*, C4.5 the *gain ratio*, CART the *Gini index* 1 − Σp².

**SVM.** The nearest points, the *support vectors*, alone fix the boundary. A **kernel** lifts the data to a higher dimension, where a straight cut works.

**Testing.** From true and false positives and negatives:

| | Predicted yes | Predicted no |
|---|---|---|
| Actual yes | TP 40 | FN 10 |
| Actual no | FP 20 | TN 30 |

Accuracy 70/100 = **70%**. Precision 40/60 = **67%**. Recall 40/50 = **80%**. F1 = 2PR/(P + R) = **73%**.

**Overfitting:** good on training data, poor on new data. Use cross-validation, pruning or more data.

#### Clustering

**k-means:** choose k centres; give each point to the nearest centre; move each centre to the average; repeat.

*Example.* 2, 4, 10, 12 with centres 2 and 4. Groups {2}, {4, 10, 12}, new centres 2 and 8.67. Next {2, 4}, {10, 12}, centres **3 and 11**. Stable.

| Method | Point |
|---|---|
| k-means | Fast; needs k; round clusters; sensitive to outliers |
| k-medoids | Uses real points; handles outliers better |
| Hierarchical | Draws a tree (dendrogram); no k needed |
| DBSCAN | Finds any shape and marks noise |

#### Regression

Fit y = a + bx with the least squared error. b = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)². For (1, 2), (2, 4), (3, 5): b = 3/2 = **1.5**, a = 3.67 − 3 = **0.67**. *Logistic* regression predicts a class, in spite of its name.

#### Hidden Markov model

**Start here.** You cannot see the weather (hidden), but you see whether a friend carries an umbrella (visible). Guess the weather day by day.

It has transition, emission and starting probabilities.

| Question | Algorithm |
|---|---|
| How likely is this sequence? | Forward |
| Which hidden path is most likely? | **Viterbi** |
| How do I learn the probabilities? | Baum-Welch |

#### Others

| Task | Example |
|---|---|
| Summarisation | Average sale per region |
| Dependency modelling | Bayesian network |
| Link analysis | PageRank: a page is important if important pages link to it |
| Sequence analysis | Phone, then cover, then charger |
| Social network analysis | *Degree* (many friends), *closeness* (near to all), *betweenness* (a bridge) |

## Recall

**How many cuboids does a cube with 5 dimensions and no hierarchies have?**

**32**.

---

**200 bills: 80 with tea, 50 with sugar, 40 with both. Find the confidence and lift of tea → sugar.**

**50% and 2**. 40/80, and 0.5/0.25.
