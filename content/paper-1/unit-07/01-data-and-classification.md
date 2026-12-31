# Data: sources, acquisition and classification

## Start

### The idea in one minute

You note each rupee you spend for a month. The notes are data. When you say "half went on food", you have interpreted them.

### Words you need first

| Word | Meaning |
|---|---|
| **Data** | recorded facts |
| **Information** | data with meaning |
| **Primary data** | collected by you |
| **Secondary data** | collected by someone else |
| **Class interval** | a range such as 10 to 20 |
| **Frequency** | how many times |

### The whole picture

```mermaid
flowchart LR
N0["Collect"]
N1["Classify"]
N2["Present"]
N3["Interpret"]
N4["Decide"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Sources of data

Primary data come first-hand by observation, interview, questionnaire or experiment. Secondary data come from books, reports, websites and the census.

**Advantages**

- **Primary:** fits your need, fresh
- **Secondary:** cheap and quick

**Disadvantages and limits**

- **Primary:** slow and costly
- **Secondary:** may be old or made for another purpose

### Acquisition of data

Acquisition means getting the data into usable form: asking, measuring, scanning, or reading a sensor.

**Advantages**

- Own collection fits your question

**Disadvantages and limits**

- Costs time; careless questions give wrong data

> **Common mistake:** Garbage in, garbage out. A wrong measurement cannot be cured by a beautiful chart.

### Classification of data

Sorting data into groups so that patterns can be seen.

**Main points**

- By place
- By time
- By quality, such as gender
- By quantity, such as income range

**Advantages**

- Makes large data short and comparable

**Disadvantages and limits**

- Details inside a group are lost

### Quantitative data

Data in numbers. Discrete data are counted (number of students). Continuous data are measured (height).

**Where it is used**

- Averages, charts, statistics

### Qualitative data

Data in words or categories. Nominal has no order (blood group). Ordinal has an order (good, better, best).

**Where it is used**

- Opinions, interviews, types

### Data and governance: the basics

Governments use data to plan schools, hospitals, roads and help for people. Open data let citizens check the government.

**Advantages**

- Better targeting
- Openness
- Faster service

**Disadvantages and limits**

- Privacy risk
- People without records may be left out

**Where it is used**

- Census, health records, direct benefit transfer

## Lesson

### What is data?

**Start here.** 38, 41, 39, 45 are only numbers: *data*. "Maximum temperature in four days" makes them *information*. "It is getting hotter, so start watering earlier" is *knowledge*.

```mermaid
flowchart LR
  D[Data] --> I[Information] --> K[Knowledge] --> W[Wisdom]
```

### Sources

```mermaid
flowchart LR
  R["Sources of data"] --> N0["Primary: collected by you"]
  R --> N1["Secondary: collected by others earlier"]
```

| | Primary | Secondary |
|---|---|---|
| Collected | By you, for this purpose | By others, for another purpose |
| Cost and time | High | Low |
| Fits your question | Yes | Perhaps not |
| Examples | Survey, experiment, observation | Census tables, reports, journals |

**Trap.** The same data can be both. Census figures are *primary* for the Census office and *secondary* for you.

**Check secondary data for:** reliability (who collected it?), suitability (same definitions?), adequacy (same area and time?).

**Acquisition:** observation, interview, questionnaire, schedule, experiment, sensors, records, web. More in [Research methods](/content/paper-1/unit-02/02-research-methods.md).

| Mistake in questions | Example |
|---|---|
| Leading | "Don't you agree that …?" |
| Double | "Is the food cheap and good?" |
| Vague | "Do you often read?" |

### Kinds of data

```mermaid
flowchart TD
  D[Data] --> Q[Qualitative]
  D --> N[Quantitative]
  Q --> Q1["Nominal: blood group"]
  Q --> Q2["Ordinal: small, medium, large"]
  N --> N1["Discrete: number of children"]
  N --> N2["Continuous: height"]
```

| Qualitative | Quantitative |
|---|---|
| Kind, quality | Amount |
| Mode; themes | Mean, spread |
| Bar chart, pie chart | Histogram, line chart |

A phone number is made of digits but is **qualitative**: adding two of them has no sense.

| Also | Means |
|---|---|
| Cross-sectional | Many units at one time |
| Time series | One unit at many times |
| Panel | Many units at many times |

### Classification

```mermaid
flowchart TD
  N0["Raw data"] --> N1
  N1["Group by time, place, quality or size"] --> N2
  N2["Table"] --> N3
  N3["Chart"] --> N4
  N4["Meaning"]
```

Putting data in groups that are alike. Bases:

| Basis | Example |
|---|---|
| Geographical | By state |
| Chronological | By year |
| Qualitative | By sex, by language |
| Quantitative | By income group |

**Good classes** cover all cases, do not overlap, suit the purpose and stay the same.

#### Frequency table

| Marks | Students | Cumulative |
|---|---|---|
| 0–10 | 4 | 4 |
| 10–20 | 6 | 10 |
| 20–30 | 10 | 20 |
| 30–40 | 5 | 25 |

- **Exclusive** classes (10–20, 20–30): 20 goes to the **next** class. **Inclusive** (10–19, 20–29): both ends belong. To change to exclusive, use 9.5–19.5.
- **Class mark** = middle: 25 for 20–30.
- **Number of classes** (Sturges): 1 + 3.322 log₁₀ n. For 100 values about 8.

**Mean** = (5 × 4 + 15 × 6 + 25 × 10 + 35 × 5)/25 = 535/25 = **21.4**.

**Median** class holds the 12.5th value: 20–30. Median = 20 + (12.5 − 10)/10 × 10 = **22.5**.

**Mode** = 20 + (10 − 6)/(2 × 10 − 6 − 5) × 10 = 20 + 40/9 = **24.4**.

*Empirical rule* for a slightly skewed curve: mode ≈ 3 median − 2 mean = 67.5 − 42.8 = 24.7: close.

### Data and governance

**Start here.** A district officer has money for ten health centres. Without data she must guess. With a map of disease, distance and population, she can put them where they save most lives.

| Use | Example |
|---|---|
| Planning | Census, for schools and seats |
| Targeting | Direct benefit transfer to the right person |
| Watching | Dashboards of schemes |
| Openness | data.gov.in; Right to Information Act, 2005 |
| Taking part | Citizens' ideas on MyGov |

| Indian source | Gives |
|---|---|
| Census | Population, every ten years; the last completed one was in 2011; **Census 2027** is going on † |
| **NSO** (Ministry of Statistics) | Sample surveys, national accounts, prices |
| NFHS | Health and family |
| AISHE | Higher education |
| UDISE+ | Schools |
| NCRB | Crime |
| Open Government Data platform | data.gov.in |

† Checked on 29 December 2026. Census 2027 is the first **digital** census, with a mobile app and self-enumeration. Houselisting took place from April to September 2026. The count of people began on 1 December 2026 in Goa, Punjab, Uttar Pradesh and most of Uttarakhand; most other places follow in January and February 2027. Sources: [PIB, April 2026](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/apr/doc2026425856601.pdf), [Siasat, December 2026](https://www.siasat.com/census-2027-door-to-door-count-begins-in-four-states-3591456/).

**Risks:** loss of privacy, old or wrong data, *exclusion* (a person without the right record gets nothing), bias in automatic decisions, digital divide. The **Digital Personal Data Protection Act, 2023** deals with personal data: consent, stated purpose, duties of the holder. Its Rules were notified in November 2025 and come into force in steps up to May 2027 † ([PIB](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf)).

**Good governance (UN):** participation, rule of law, transparency, responsiveness, consensus, equity and inclusion, effectiveness and efficiency, accountability.

**Expert note.** *Goodhart's law:* when a measure becomes a target, it stops being a good measure. If schools are judged only by pass rates, weak pupils may be pushed out.

## Examples

### Mean, median, mode and range

Always put the numbers in order before you find the median.

**1.** Find the mean, median, mode and range of 12, 18, 14, 7, 14.

<details><summary>Show the working</summary>

- In order: 7, 12, 14, 14, 18
- Mean = 65 ÷ 5 = **13**
- Median = middle value = **14**
- Mode = most frequent value = **14**
- Range = 18 − 7 = **11**

</details>

**2.** Find the mean, median, mode and range of 2, 12, 2, 10, 5, 3, 28, 17.

<details><summary>Show the working</summary>

- In order: 2, 2, 3, 5, 10, 12, 17, 28
- Mean = 79 ÷ 8 = **9.88**
- Median = middle value = (5 + 10) ÷ 2 = **7.5**
- Mode = most frequent value = **2**
- Range = 28 − 2 = **26**

</details>

**3.** Find the mean, median, mode and range of 2, 27, 23, 11, 25, 2, 8.

<details><summary>Show the working</summary>

- In order: 2, 2, 8, 11, 23, 25, 27
- Mean = 98 ÷ 7 = **14**
- Median = middle value = **11**
- Mode = most frequent value = **2**
- Range = 27 − 2 = **25**

</details>

**4.** Find the mean, median, mode and range of 6, 6, 6, 15, 11, 16.

<details><summary>Show the working</summary>

- In order: 6, 6, 6, 11, 15, 16
- Mean = 60 ÷ 6 = **10**
- Median = middle value = (6 + 11) ÷ 2 = **8.5**
- Mode = most frequent value = **6**
- Range = 16 − 6 = **10**

</details>

**5.** Find the mean, median, mode and range of 26, 26, 20, 24, 27.

<details><summary>Show the working</summary>

- In order: 20, 24, 26, 26, 27
- Mean = 123 ÷ 5 = **24.6**
- Median = middle value = **26**
- Mode = most frequent value = **26**
- Range = 27 − 20 = **7**

</details>

**6.** Find the mean, median, mode and range of 11, 21, 19, 18, 29, 18.

<details><summary>Show the working</summary>

- In order: 11, 18, 18, 19, 21, 29
- Mean = 116 ÷ 6 = **19.33**
- Median = middle value = (18 + 19) ÷ 2 = **18.5**
- Mode = most frequent value = **18**
- Range = 29 − 11 = **18**

</details>

**7.** Find the mean, median, mode and range of 29, 5, 11, 26, 3, 29, 6.

<details><summary>Show the working</summary>

- In order: 3, 5, 6, 11, 26, 29, 29
- Mean = 109 ÷ 7 = **15.57**
- Median = middle value = **11**
- Mode = most frequent value = **29**
- Range = 29 − 3 = **26**

</details>

**8.** Find the mean, median, mode and range of 16, 28, 5, 29, 28.

<details><summary>Show the working</summary>

- In order: 5, 16, 28, 28, 29
- Mean = 106 ÷ 5 = **21.2**
- Median = middle value = **28**
- Mode = most frequent value = **28**
- Range = 29 − 5 = **24**

</details>

**9.** Find the mean, median, mode and range of 7, 5, 29, 16, 16.

<details><summary>Show the working</summary>

- In order: 5, 7, 16, 16, 29
- Mean = 73 ÷ 5 = **14.6**
- Median = middle value = **16**
- Mode = most frequent value = **16**
- Range = 29 − 5 = **24**

</details>

**10.** Find the mean, median, mode and range of 30, 11, 29, 15, 12, 25, 6, 12.

<details><summary>Show the working</summary>

- In order: 6, 11, 12, 12, 15, 25, 29, 30
- Mean = 140 ÷ 8 = **17.5**
- Median = middle value = (12 + 15) ÷ 2 = **13.5**
- Mode = most frequent value = **12**
- Range = 30 − 6 = **24**

</details>

**11.** Find the mean, median, mode and range of 29, 25, 9, 29, 16, 23, 29.

<details><summary>Show the working</summary>

- In order: 9, 16, 23, 25, 29, 29, 29
- Mean = 160 ÷ 7 = **22.86**
- Median = middle value = **25**
- Mode = most frequent value = **29**
- Range = 29 − 9 = **20**

</details>

**12.** Find the mean, median, mode and range of 5, 21, 7, 11, 11, 15.

<details><summary>Show the working</summary>

- In order: 5, 7, 11, 11, 15, 21
- Mean = 70 ÷ 6 = **11.67**
- Median = middle value = (11 + 11) ÷ 2 = **11**
- Mode = most frequent value = **11**
- Range = 21 − 5 = **16**

</details>

**13.** Find the mean, median, mode and range of 19, 14, 6, 17, 22, 19, 26, 24.

<details><summary>Show the working</summary>

- In order: 6, 14, 17, 19, 19, 22, 24, 26
- Mean = 147 ÷ 8 = **18.38**
- Median = middle value = (19 + 19) ÷ 2 = **19**
- Mode = most frequent value = **19**
- Range = 26 − 6 = **20**

</details>

**14.** Find the mean, median, mode and range of 15, 2, 29, 8, 22, 7, 22, 14.

<details><summary>Show the working</summary>

- In order: 2, 7, 8, 14, 15, 22, 22, 29
- Mean = 119 ÷ 8 = **14.88**
- Median = middle value = (14 + 15) ÷ 2 = **14.5**
- Mode = most frequent value = **22**
- Range = 29 − 2 = **27**

</details>

**15.** Find the mean, median, mode and range of 26, 23, 23, 3, 14, 2, 28, 23.

<details><summary>Show the working</summary>

- In order: 2, 3, 14, 23, 23, 23, 26, 28
- Mean = 142 ÷ 8 = **17.75**
- Median = middle value = (23 + 23) ÷ 2 = **23**
- Mode = most frequent value = **23**
- Range = 28 − 2 = **26**

</details>

**16.** Find the mean, median, mode and range of 19, 22, 5, 17, 22, 30.

<details><summary>Show the working</summary>

- In order: 5, 17, 19, 22, 22, 30
- Mean = 115 ÷ 6 = **19.17**
- Median = middle value = (19 + 22) ÷ 2 = **20.5**
- Mode = most frequent value = **22**
- Range = 30 − 5 = **25**

</details>

**17.** Find the mean, median, mode and range of 19, 13, 5, 29, 29, 21, 28, 15.

<details><summary>Show the working</summary>

- In order: 5, 13, 15, 19, 21, 28, 29, 29
- Mean = 159 ÷ 8 = **19.88**
- Median = middle value = (19 + 21) ÷ 2 = **20**
- Mode = most frequent value = **29**
- Range = 29 − 5 = **24**

</details>

**18.** Find the mean, median, mode and range of 7, 5, 13, 22, 13, 28, 19.

<details><summary>Show the working</summary>

- In order: 5, 7, 13, 13, 19, 22, 28
- Mean = 107 ÷ 7 = **15.29**
- Median = middle value = **13**
- Mode = most frequent value = **13**
- Range = 28 − 5 = **23**

</details>

**19.** Find the mean, median, mode and range of 20, 6, 7, 12, 20, 22, 18.

<details><summary>Show the working</summary>

- In order: 6, 7, 12, 18, 20, 20, 22
- Mean = 105 ÷ 7 = **15**
- Median = middle value = **18**
- Mode = most frequent value = **20**
- Range = 22 − 6 = **16**

</details>

**20.** Find the mean, median, mode and range of 11, 6, 14, 17, 6.

<details><summary>Show the working</summary>

- In order: 6, 6, 11, 14, 17
- Mean = 54 ÷ 5 = **10.8**
- Median = middle value = **11**
- Mode = most frequent value = **6**
- Range = 17 − 6 = **11**

</details>

## Recall

**Is a car's number plate qualitative or quantitative?**

**Qualitative** (nominal).

---

**In exclusive classes 10–20 and 20–30, where does 20 belong?**

In **20–30**.

---

**You use rainfall tables of the weather department. Which kind of source is it for you?**

**Secondary**.

---

**Which chart suits a frequency table of heights?**

**Histogram**.
