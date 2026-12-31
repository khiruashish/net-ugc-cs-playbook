# Data interpretation: solved sets

## Start

### The idea in one minute

A doctor reads a report, picks the two numbers that matter and decides. In data interpretation you do the same: read less, choose the right numbers and calculate once.

### Words you need first

| Word | Meaning |
|---|---|
| **Percentage change** | change divided by the old value, times 100 |
| **Share** | part divided by total |
| **Growth rate** | percentage change in a period |
| **Base year** | the year used for comparison |

### The whole picture

```mermaid
flowchart TD
N0["Read the title and units"]
N1["Read the question"]
N2["Pick only the needed numbers"]
N3["Estimate"]
N4["Calculate"]
N5["Check the unit"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
```

### Data interpretation

Turning data into answers: comparing, finding shares, changes, averages and trends.

**Advantages**

- No theory to remember
- Full marks possible with care

**Disadvantages and limits**

- One misread unit spoils a whole set

### Percentage change

(new − old) ÷ old × 100.

**Example:** From 250 to 300: 50/250 = 20% rise.

**Where it is used**

- Growth of sales, students, prices

> **Common mistake:** Divide by the old value, not by the new one.

### Share and ratio questions

Share = part ÷ total. Compare fractions by rounding before exact work.

**Example:** 48 out of 160 is 30%.

**Where it is used**

- Pie charts and budget tables

### Average questions

Add the values and divide by the number of years or items. Check how many there are.

**Where it is used**

- Yearly figures in a table

### Estimation

Round the numbers and remove options that are far away. 49.7% of 812 is about 406.

**Advantages**

- Saves minutes in the test

**Disadvantages and limits**

- Not safe when two options are very close

### What the data cannot tell

A chart shows what happened, not always why. If the question asks for a reason that the data do not give, the right answer is "cannot be determined".

**Where it is used**

- Avoiding answers that sound right but are not in the table

## Lesson

### Method

**Start here.** Five questions come from one set. The arithmetic is easy; the mistakes come from reading.

```mermaid
flowchart TD
  N0["Read the title and units"] --> N1
  N1["Read the question"] --> N2
  N2["Pick only the needed numbers"] --> N3
  N3["Estimate"] --> N4
  N4["Calculate and choose"]
```

1. Read the **title, units and notes** first. Lakhs or thousands? Per cent of what?
2. Understand *one* row fully.
3. Read the question and mark the numbers that it needs.
4. **Estimate**, then look at the options. Calculate exactly only if two are close.

| Tool | Example |
|---|---|
| Percentage change | (new − **old**)/**old** × 100 |
| Share | part/whole × 100 |
| Ratio | Divide by the common factor |
| CAGR over n years | (last/first)^(1/n) − 1 |
| Compare 17/43 and 21/52 | 17 × 52 = 884, 21 × 43 = 903: the second is larger |

Quick percentages are in [Ratio, percentage and money](/content/paper-1/unit-05/02-ratio-percentage-money.md).

### Set 1: table (easy)

Books lent by a library, in hundreds.

| Year | Science | Arts | Law | Total |
|---|---|---|---|---|
| 2021 | 40 | 60 | 20 | 120 |
| 2022 | 50 | 54 | 26 | 130 |
| 2023 | 60 | 63 | 27 | 150 |
| 2024 | 75 | 63 | 42 | 180 |

1. What was the percentage growth of the total from 2021 to 2024?
2. In which year was the share of Science largest?
3. In which year did Law grow by the largest percentage?
4. Find the average number of Arts books lent per year.
5. Find the ratio of Science to Law in 2024.

<details>
<summary>Show answers</summary>

1. 60/120 = **50%**.
2. 33.3%, 38.5%, 40%, 41.7%: **2024**.
3. 2022: 6/20 = 30%. 2023: 1/26 = 3.8%. 2024: 15/27 = **55.6%**. So **2024**.
4. (60 + 54 + 63 + 63)/4 = 60 hundreds = **6,000**. *Do not forget the unit.*
5. 75 : 42 = **25 : 14**.

</details>

### Set 2: pie and table (medium)

A college has 2,400 students. Shares: Arts 35%, Science 25%, Commerce 30%, Law 10%. The share of women: Arts 60%, Science 45%, Commerce 40%, Law 50%.

1. How many women study Arts?
2. What angle does Commerce have in the pie chart?
3. How many more men than women study Commerce?
4. What percentage of all students are women?
5. 120 new students join Science. What is its new share?

<details>
<summary>Show answers</summary>

1. 840 × 0.6 = **504**.
2. 30 × 3.6 = **108°**.
3. 720 × (0.6 − 0.4) = **144**.
4. 0.35 × 60 + 0.25 × 45 + 0.30 × 40 + 0.10 × 50 = 21 + 11.25 + 12 + 5 = **49.25%**. *It is not the simple average of the four percentages (48.75%).*
5. (600 + 120)/(2,400 + 120) = 720/2,520 = **28.6%**. *Both numbers change.*

</details>

### Set 3: two lines (medium)

Income and expenditure of a firm, ₹ lakh.

![Line chart of income and expenditure from 2020 to 2024](/assets/diagrams/income-expenditure.svg)

| Year | 2020 | 2021 | 2022 | 2023 | 2024 |
|---|---|---|---|---|---|
| Income | 40 | 50 | 60 | 66 | 90 |
| Expenditure | 32 | 45 | 48 | 60 | 72 |

Profit % = (income − expenditure)/**expenditure** × 100.

1. In which years was the profit percentage the same?
2. In which year was the profit percentage the lowest?
3. By what percentage did the income grow from 2023 to 2024?
4. If expenditure in 2025 rises by 25% and the profit is 20%, what is the income?

<details>
<summary>Show answers</summary>

1. 25%, 11.1%, 25%, 10%, 25%: **2020, 2022 and 2024**.
2. **2023**, 10%.
3. 24/66 = **36.4%**.
4. 72 × 1.25 = 90; 90 × 1.2 = **₹108 lakh**.

</details>

### Set 4: is the data enough? (hard)

| State | Population (lakh) | Literate % | Urban % |
|---|---|---|---|
| P | 80 | 75 | 40 |
| Q | 120 | 60 | 25 |
| R | 50 | 90 | 60 |

1. Which state has the most literate people?
2. Find the literacy of the three states together.
3. How many people live in the towns of Q?
4. How many literate people live in the towns of P?

<details>
<summary>Show answers</summary>

1. P 60, Q **72**, R 45. **Q**, though it has the lowest rate.
2. (60 + 72 + 45)/250 = 177/250 = **70.8%**. *Not the average of 75, 60, 90, which is 75.*
3. 120 × 0.25 = **30 lakh**.
4. **It cannot be found.** The table does not say how literacy is divided between town and village. At least 60 + 32 − 80 = 12 lakh and at most 32 lakh.

</details>

### Set 5: growth (hard)

| Year | Production (tonnes) | Growth over the year before |
|---|---|---|
| 2021 | 500 | – |
| 2022 | ? | +20% |
| 2023 | ? | −10% |
| 2024 | ? | +25% |

1. Find the production of 2024.
2. What is the total growth from 2021 to 2024?
3. Growth fell from 20% to −10% in 2023. Did production fall in 2023? And does "growth falls" always mean that production falls?

<details>
<summary>Show answers</summary>

1. 500 × 1.2 = 600; × 0.9 = 540; × 1.25 = **675**.
2. 175/500 = **35%** (20 − 10 + 25 = 35 only by chance here).
3. **Yes**, from 600 to 540. But in general **no**: if growth falls from 20% to 5%, production still rises.

</details>

### The five usual mistakes

| Mistake | Cure |
|---|---|
| Wrong base for a percentage | Ask "per cent of what?" |
| Averaging averages | Go back to totals |
| Forgetting lakh, thousand | Write the unit |
| Percentage and percentage points | 40% to 50% is 10 *points*, or 25% |
| Reading the wrong line of the chart | Put a finger on the legend |

## Examples

### Reading a table of two colleges

Read only the numbers you need. A percentage change is always counted on the earlier value.

**1.** Students in 2020, 2021, 2022, 2023, 2024: College A had 120, 220, 420, 220, 360, and College B had 400, 480, 280, 380, 380. What was the percentage change in A from 2021 to 2022?

<details><summary>Show the working</summary>

- (420 − 220) ÷ 220 × 100
- **90.91% rise**

</details>

**2.** Students in 2020, 2021, 2022, 2023, 2024: College A had 160, 360, 300, 440, 140, and College B had 380, 460, 100, 260, 140. What was the average for B?

<details><summary>Show the working</summary>

- 1340 ÷ 5 = **268**

</details>

**3.** Students in 2020, 2021, 2022, 2023, 2024: College A had 380, 120, 100, 220, 200, and College B had 420, 100, 480, 160, 380. What percentage of all these students were in A?

<details><summary>Show the working</summary>

- A: 1,020. Both: 2,560
- 1,020 ÷ 2,560 × 100 = **39.84%**

</details>

**4.** Students in 2020, 2021, 2022, 2023, 2024: College A had 240, 440, 260, 220, 340, and College B had 240, 260, 340, 220, 480. What was the ratio of A to B in 2022?

<details><summary>Show the working</summary>

- 260 : 340 = **13 : 17**

</details>

**5.** Students in 2020, 2021, 2022, 2023, 2024: College A had 100, 260, 100, 460, 240, and College B had 100, 280, 320, 480, 400. In which year was the difference largest?

<details><summary>Show the working</summary>

- Differences: 0, 20, 220, 20, 160
- **2022**, by 220

</details>

**6.** Students in 2020, 2021, 2022, 2023, 2024: College A had 220, 240, 400, 480, 280, and College B had 340, 360, 260, 300, 460. What was the ratio of A to B in 2024?

<details><summary>Show the working</summary>

- 280 : 460 = **14 : 23**

</details>

**7.** Students in 2020, 2021, 2022, 2023, 2024: College A had 200, 160, 340, 200, 200, and College B had 140, 480, 120, 440, 320. What was the ratio of A to B in 2022?

<details><summary>Show the working</summary>

- 340 : 120 = **17 : 6**

</details>

**8.** Students in 2020, 2021, 2022, 2023, 2024: College A had 360, 380, 180, 420, 420, and College B had 120, 480, 200, 140, 360. What was the ratio of A to B in 2021?

<details><summary>Show the working</summary>

- 380 : 480 = **19 : 24**

</details>

**9.** Students in 2020, 2021, 2022, 2023, 2024: College A had 240, 420, 200, 360, 100, and College B had 320, 200, 400, 200, 480. What was the ratio of A to B in 2023?

<details><summary>Show the working</summary>

- 360 : 200 = **9 : 5**

</details>

**10.** Students in 2020, 2021, 2022, 2023, 2024: College A had 300, 360, 460, 280, 180, and College B had 100, 400, 400, 120, 380. What percentage of all these students were in A?

<details><summary>Show the working</summary>

- A: 1,580. Both: 2,980
- 1,580 ÷ 2,980 × 100 = **53.02%**

</details>

**11.** Students in 2020, 2021, 2022, 2023, 2024: College A had 220, 240, 400, 140, 200, and College B had 360, 300, 300, 320, 300. What was the ratio of A to B in 2024?

<details><summary>Show the working</summary>

- 200 : 300 = **2 : 3**

</details>

**12.** Students in 2020, 2021, 2022, 2023, 2024: College A had 300, 420, 480, 280, 480, and College B had 340, 400, 440, 180, 480. In which year was the difference largest?

<details><summary>Show the working</summary>

- Differences: 40, 20, 40, 100, 0
- **2023**, by 100

</details>

**13.** Students in 2020, 2021, 2022, 2023, 2024: College A had 340, 340, 420, 400, 300, and College B had 400, 420, 100, 180, 480. What was the average for B?

<details><summary>Show the working</summary>

- 1580 ÷ 5 = **316**

</details>

**14.** Students in 2020, 2021, 2022, 2023, 2024: College A had 440, 480, 340, 100, 480, and College B had 200, 100, 440, 420, 480. What was the average for B?

<details><summary>Show the working</summary>

- 1640 ÷ 5 = **328**

</details>

**15.** Students in 2020, 2021, 2022, 2023, 2024: College A had 180, 380, 100, 280, 300, and College B had 460, 380, 380, 220, 400. What was the average for B?

<details><summary>Show the working</summary>

- 1840 ÷ 5 = **368**

</details>

**16.** Students in 2020, 2021, 2022, 2023, 2024: College A had 320, 320, 200, 240, 340, and College B had 240, 240, 340, 260, 300. What was the percentage change in A from 2023 to 2024?

<details><summary>Show the working</summary>

- (340 − 240) ÷ 240 × 100
- **41.67% rise**

</details>

**17.** Students in 2020, 2021, 2022, 2023, 2024: College A had 280, 100, 320, 300, 200, and College B had 260, 380, 240, 280, 140. In which year was the difference largest?

<details><summary>Show the working</summary>

- Differences: 20, 280, 80, 20, 60
- **2021**, by 280

</details>

**18.** Students in 2020, 2021, 2022, 2023, 2024: College A had 180, 240, 220, 120, 380, and College B had 340, 160, 440, 180, 220. What was the average for B?

<details><summary>Show the working</summary>

- 1340 ÷ 5 = **268**

</details>

**19.** Students in 2020, 2021, 2022, 2023, 2024: College A had 240, 120, 260, 480, 400, and College B had 360, 100, 460, 320, 120. In which year was the difference largest?

<details><summary>Show the working</summary>

- Differences: 120, 20, 200, 160, 280
- **2024**, by 280

</details>

**20.** Students in 2020, 2021, 2022, 2023, 2024: College A had 120, 380, 340, 380, 220, and College B had 320, 200, 360, 460, 460. What percentage of all these students were in A?

<details><summary>Show the working</summary>

- A: 1,440. Both: 3,240
- 1,440 ÷ 3,240 × 100 = **44.44%**

</details>
