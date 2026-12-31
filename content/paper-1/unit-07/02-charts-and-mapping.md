# Charts and mapping of data

## Start

### The idea in one minute

A table of 100 numbers makes you tired. One picture of the same numbers shows the winner in a second. That is why we draw charts.

### Words you need first

| Word | Meaning |
|---|---|
| **Axis** | a line with a scale |
| **Scale** | how much one step means |
| **Legend** | the key to colours |
| **Trend** | the general direction |
| **Bar** | a block whose length shows a value |

### The whole picture

```mermaid
flowchart TD
R["Which chart?"]
R --> A0["Compare things - bar"]
R --> A1["Parts of a whole - pie"]
R --> A2["Change over time - line"]
R --> A3["Spread of measurements - histogram"]
R --> A4["Exact values - table"]
R --> A5["Places - map"]
```

### Table chart

Rows and columns with exact numbers.

**Advantages**

- Exact
- Holds many facts

**Disadvantages and limits**

- Pattern is hard to see

### Bar chart

Separate bars of equal width. The height shows the value.

```mermaid
xychart-beta
x-axis [Arts, Science, Commerce]
y-axis "Students" 0 --> 100
bar [60, 80, 45]
```

**Advantages**

- Easy to compare
- Works for any category

**Disadvantages and limits**

- A scale that does not begin at zero can mislead

**Where it is used**

- Sales by city, marks by subject

### Histogram

Bars that touch, for continuous data in class intervals.

**Where it is used**

- Heights, ages, marks

> **Common mistake:** In a bar chart the gaps show separate things. In a histogram there are no gaps, and with unequal classes the area shows the frequency.

### Pie chart: the basics

A circle cut into slices. The whole is 360° = 100%, so 1% = 3.6°.

```mermaid
pie
"Rent" : 50
"Food" : 25
"Travel" : 25
```

**Example:** 25% is a slice of 90°.

**Advantages**

- Shows shares at once

**Disadvantages and limits**

- Bad for many small parts
- Hard to compare two pies of different totals

### Line chart: the basics

Points joined by lines, usually over time.

```mermaid
xychart-beta
x-axis [2021, 2022, 2023, 2024]
y-axis "Students" 0 --> 100
line [40, 55, 50, 80]
```

**Advantages**

- Shows rise, fall and trend
- Several lines on one chart

**Disadvantages and limits**

- Suggests values between the points that may not be real

### Mapping of data: the basics

Data shown on a map by colour, dots or symbols.

**Main points**

- **Choropleth:** shaded areas
- **Dot map:** one dot for a number
- **Isoline:** lines through equal values

**Disadvantages and limits**

- A large empty state may look more important than a small crowded one

**Where it is used**

- Rainfall, population, spread of disease

## Lesson

### Which chart?

```mermaid
flowchart TD
  Q{What do you want to show?} -->|Compare groups| B[Bar chart]
  Q -->|Change over time| L[Line chart]
  Q -->|Parts of one whole| P[Pie chart]
  Q -->|How values are spread| H[Histogram]
  Q -->|Relation of two measures| S[Scatter plot]
  Q -->|Exact values| T[Table]
  Q -->|Places| M[Map]
```

![Four chart types with small examples](/assets/diagrams/chart-types.svg)

### Bar chart and histogram

| | Bar chart | Histogram |
|---|---|---|
| Data | Categories | Continuous classes |
| Gaps | **Yes** | **No** |
| Order of bars | Can be changed | Fixed |
| Frequency is shown by | Height | **Area** |

If classes have *different* widths, the height of a histogram must be the **frequency density** = frequency ÷ width. *Example:* 20 people in 0–10 and 20 in 10–30: heights **2** and **1**.

| Bar chart kind | Use |
|---|---|
| Grouped (multiple) | Compare several things side by side |
| Stacked (component) | Parts and totals |
| Percentage | Only the shares; every bar is equal |

**Frequency polygon:** join the tops at the class marks. **Ogive:** the *cumulative* curve; it gives the **median**. The "less than" and "more than" ogives cross at the median. The **mode** comes from the histogram.

### Pie chart

> Angle = share × 360°. So 1% = **3.6°**.

| Item | Spend | Share | Angle |
|---|---|---|---|
| Food | ₹9,000 | 30% | 108° |
| Rent | ₹12,000 | 40% | 144° |
| Other | ₹9,000 | 30% | 108° |

**From angle to value:** 72° of ₹45,000 = 72/360 × 45,000 = **₹9,000**.

**Trap.** Two pies with different totals cannot be compared by angle. 30% of a large pie may be more than 50% of a small one.

### Line chart

Shows a *trend*. A steeper line means a quicker change. On a **log scale** a straight line means a constant *percentage* growth.

### Table

Parts: number, title, *stub* (row names), *caption* (column names), body, head note, foot note, source.

### Others

| Chart | Shows |
|---|---|
| Scatter | Correlation |
| Box plot | Minimum, Q1, median, Q3, maximum |
| Stem and leaf | Spread, with the values kept |
| Pictogram | Small pictures |
| Radar | One unit on many measures |
| Pareto | Bars from large to small with a cumulative line |

**Outlier rule:** below Q1 − 1.5 × IQR or above Q3 + 1.5 × IQR.

### Mapping of data

| Map | Shows by | Good for |
|---|---|---|
| **Choropleth** | Shades of areas | Rates: literacy by state |
| **Dot** | Dots, each a fixed number | Population |
| **Isopleth** | Lines of equal value | Rain (*isohyet*), temperature (*isotherm*), pressure (*isobar*), height (*contour*) |
| Proportional symbol | Size of a circle | Cities |
| Flow | Thickness of arrows | Trade, migration |
| Cartogram | Areas drawn in proportion to a value | Seats, population |

**Trap.** A choropleth map should show *rates*, not totals. Otherwise large states look important only because they are large.

**GIS** joins maps with tables in layers. *Data mapping* in computing has another meaning: matching the fields of two systems.

### Charts that mislead

| Trick | Effect |
|---|---|
| The axis does not start at 0 | A small difference looks huge |
| 3-D pie | The front piece looks larger |
| Unequal time steps | False trend |
| A picture doubled in height *and* width | Looks 4 times as large |
| Only the good years | Cherry picking |

*Example.* Values 50 and 52 with an axis from 48: the bars look like 2 and 4, twice as high. The real difference is **4%**.

## Examples

### Reading a pie chart

100% = 360°. So 1% = 3.6°.

**1.** A pie chart shows: Rent 30%, Food 15%, Travel 30%, Fees 15%, Savings 10%. Rent is what percentage of Fees?

<details><summary>Show the working</summary>

- 30 ÷ 15 × 100 = **200%**
- The total is not needed.

</details>

**2.** A pie chart shows the spending of ₹40,000: Rent 25%, Food 10%, Travel 25%, Fees 10%, Savings 30%. How much goes to Savings?

<details><summary>Show the working</summary>

- 40,000 × 30 ÷ 100 = **₹12,000**

</details>

**3.** A pie chart shows: Rent 10%, Food 10%, Travel 20%, Fees 30%, Savings 30%. Fees is what percentage of Food?

<details><summary>Show the working</summary>

- 30 ÷ 10 × 100 = **300%**
- The total is not needed.

</details>

**4.** A pie chart shows: Rent 20%, Food 25%, Travel 30%, Fees 20%, Savings 5%. What is the angle of Fees?

<details><summary>Show the working</summary>

- 100% is 360°, so 1% is 3.6°
- 20 × 3.6 = **72°**

</details>

**5.** A pie chart shows: Rent 25%, Food 15%, Travel 15%, Fees 25%, Savings 20%. Rent is what percentage of Savings?

<details><summary>Show the working</summary>

- 25 ÷ 20 × 100 = **125%**
- The total is not needed.

</details>

**6.** A pie chart shows: Rent 20%, Food 30%, Travel 10%, Fees 30%, Savings 10%. What is the angle of Savings?

<details><summary>Show the working</summary>

- 100% is 360°, so 1% is 3.6°
- 10 × 3.6 = **36°**

</details>

**7.** A pie chart shows the spending of ₹24,000: Rent 15%, Food 15%, Travel 25%, Fees 30%, Savings 15%. How much goes to Savings?

<details><summary>Show the working</summary>

- 24,000 × 15 ÷ 100 = **₹3,600**

</details>

**8.** A pie chart shows the spending of ₹24,000: Rent 30%, Food 30%, Travel 10%, Fees 15%, Savings 15%. How much more or less is Savings than Rent?

<details><summary>Show the working</summary>

- 15% − 30% = −15%
- **₹3,600 less**

</details>

**9.** A pie chart shows: Rent 30%, Food 10%, Travel 25%, Fees 15%, Savings 20%. What is the angle of Fees?

<details><summary>Show the working</summary>

- 100% is 360°, so 1% is 3.6°
- 15 × 3.6 = **54°**

</details>

**10.** A pie chart shows: Rent 20%, Food 30%, Travel 15%, Fees 25%, Savings 10%. What is the angle of Rent?

<details><summary>Show the working</summary>

- 100% is 360°, so 1% is 3.6°
- 20 × 3.6 = **72°**

</details>

**11.** A pie chart shows: Rent 15%, Food 25%, Travel 25%, Fees 15%, Savings 20%. Rent is what percentage of Travel?

<details><summary>Show the working</summary>

- 15 ÷ 25 × 100 = **60%**
- The total is not needed.

</details>

**12.** A pie chart shows: Rent 10%, Food 10%, Travel 25%, Fees 10%, Savings 45%. Rent is what percentage of Fees?

<details><summary>Show the working</summary>

- 10 ÷ 10 × 100 = **100%**
- The total is not needed.

</details>

**13.** A pie chart shows: Rent 25%, Food 10%, Travel 25%, Fees 30%, Savings 10%. Travel is what percentage of Fees?

<details><summary>Show the working</summary>

- 25 ÷ 30 × 100 = **83.33%**
- The total is not needed.

</details>

**14.** A pie chart shows the spending of ₹36,000: Rent 15%, Food 30%, Travel 15%, Fees 10%, Savings 30%. How much more or less is Fees than Savings?

<details><summary>Show the working</summary>

- 10% − 30% = −20%
- **₹7,200 less**

</details>

**15.** A pie chart shows: Rent 25%, Food 15%, Travel 15%, Fees 15%, Savings 30%. What is the angle of Fees?

<details><summary>Show the working</summary>

- 100% is 360°, so 1% is 3.6°
- 15 × 3.6 = **54°**

</details>

**16.** A pie chart shows: Rent 25%, Food 15%, Travel 10%, Fees 25%, Savings 25%. Food is what percentage of Fees?

<details><summary>Show the working</summary>

- 15 ÷ 25 × 100 = **60%**
- The total is not needed.

</details>

**17.** A pie chart shows: Rent 10%, Food 20%, Travel 30%, Fees 15%, Savings 25%. Travel is what percentage of Savings?

<details><summary>Show the working</summary>

- 30 ÷ 25 × 100 = **120%**
- The total is not needed.

</details>

**18.** A pie chart shows the spending of ₹60,000: Rent 20%, Food 25%, Travel 25%, Fees 15%, Savings 15%. How much goes to Savings?

<details><summary>Show the working</summary>

- 60,000 × 15 ÷ 100 = **₹9,000**

</details>

**19.** A pie chart shows: Rent 30%, Food 15%, Travel 10%, Fees 30%, Savings 15%. Food is what percentage of Fees?

<details><summary>Show the working</summary>

- 15 ÷ 30 × 100 = **50%**
- The total is not needed.

</details>

**20.** A pie chart shows the spending of ₹36,000: Rent 30%, Food 25%, Travel 30%, Fees 10%, Savings 5%. How much goes to Fees?

<details><summary>Show the working</summary>

- 36,000 × 10 ÷ 100 = **₹3,600**

</details>

## Recall

**What percentage is an angle of 54°?**

**15%**.

---

**Which chart has no gaps between the bars?**

**Histogram**.

---

**Which lines join places of equal rainfall?**

**Isohyets**.

---

**Which curve gives the median?**

**Ogive**.
