# Time, distance and work

## Start

### The idea in one minute

A bus covers 60 km in one hour. In half an hour it covers 30 km, and for 120 km it needs two hours. You already know the main formula of this topic.

### Words you need first

| Word | Meaning |
|---|---|
| **Speed** | distance covered in one unit of time |
| **Relative speed** | how fast the gap between two things changes |
| **Upstream** | against the river |
| **Downstream** | with the river |
| **Efficiency** | work done in one day |

### The whole picture

```mermaid
flowchart TD
R["One triangle"]
R --> A0["Distance = speed × time"]
R --> A1["Speed = distance ÷ time"]
R --> A2["Time = distance ÷ speed"]
```

### Speed, distance and time

Keep the units the same. To change km/h to m/s multiply by 5/18. To go back multiply by 18/5.

**Example:** 72 km/h = 72 × 5/18 = 20 m/s.

**Where it is used**

- Journeys, timetables

### Average speed: the basics

Average speed = total distance ÷ total time. It is not the average of the speeds.

**Example:** Go 60 km at 30 km/h and return at 60 km/h: 120 km in 2 + 1 = 3 hours, so 40 km/h, not 45.

**Where it is used**

- Trips with parts of different speed

### Relative speed and trains

Moving towards each other, add the speeds. Moving the same way, subtract them. A train must also cover its own length.

**Example:** A 150 m train at 15 m/s passes a pole in 10 s and a 150 m platform in 20 s.

**Where it is used**

- Overtaking, meeting trains

### Boats and streams: the basics

Downstream speed = boat + stream. Upstream speed = boat − stream.

**Example:** 12 km/h down and 8 km/h up: boat = 10, stream = 2.

**Where it is used**

- Aeroplanes with and against wind follow the same rule

### Work and time

If a job takes 10 days, one day does 1/10 of it. Add the daily parts of people who work together.

**Example:** A needs 6 days and B 3 days: 1/6 + 1/3 = 1/2 a day, so 2 days together.

**Disadvantages and limits**

- Assumes that everybody works at a steady rate

**Where it is used**

- Planning how many workers a job needs

### Pipes and tanks

Same as work. A filling pipe adds and a leak subtracts.

**Example:** Fill in 4 h, leak empties in 12 h: 1/4 − 1/12 = 1/6, so 6 hours.

**Where it is used**

- Planning, transport, production

## Lesson

### Speed, time and distance

**Start here.** Speed is the distance covered in one unit of time. One formula has three forms.

> **Distance = speed × time**

![Distance-time graph of a journey with a stop](/assets/diagrams/distance-time.svg)

On a distance-time graph a **steeper** line means a higher speed and a **flat** line means a stop.

| Convert | Multiply by | Example |
|---|---|---|
| km/h to m/s | 5/18 | 72 km/h = 20 m/s |
| m/s to km/h | 18/5 | 15 m/s = 54 km/h |

**Worked example.** A man at 3/4 of his usual speed is 20 minutes late. Time becomes 4/3 of usual, so the extra 1/3 is 20 minutes. The usual time is **60 minutes**.

### Average speed

Average speed is **total distance ÷ total time**. It is not the average of the speeds.

| Case | Formula | 40 and 60 km/h |
|---|---|---|
| Equal **distances** | 2ab/(a + b) | 48 |
| Equal **times** | (a + b)/2 | 50 |

The first is lower because you spend more time at the lower speed.

### Relative speed

```mermaid
flowchart LR
  A[Two moving bodies] --> B{Direction?}
  B -->|Opposite| C[Add the speeds]
  B -->|Same| D[Subtract the speeds]
  C --> E[Time = gap ÷ relative speed]
  D --> E
```

**Worked example.** A thief is 300 m ahead and runs at 8 km/h. A policeman follows at 10 km/h. The relative speed is 2 km/h, so he needs 0.3/2 h = **9 minutes**. The thief runs 1.2 km in that time.

### Trains

A train has length, so ask what distance the *whole* train must cover.

| It crosses | Distance |
|---|---|
| A pole or a standing man | Its own length |
| A platform or bridge | Own length + platform |
| Another train | Sum of both lengths, at relative speed |

**Worked example.** Trains of 120 m and 180 m run in opposite directions at 60 and 48 km/h. The relative speed is 108 km/h = 30 m/s. Time = 300/30 = **10 s**.

### Boats and streams

Let b be the boat's speed in still water and s the stream's speed.

```mermaid
flowchart LR
  R["Speeds on a river"] --> N0["Downstream = boat + stream"]
  R --> N1["Upstream = boat − stream"]
  R --> N2["Boat = half of their sum"]
  R --> N3["Stream = half of their difference"]
```

- **Downstream** = b + s. **Upstream** = b − s.
- b = (down + up)/2 and s = (down − up)/2.

**Worked example.** 24 km downstream takes 2 h and 24 km upstream takes 3 h. The speeds are 12 and 8 km/h. So b = **10** and s = **2** km/h.

### Time and work

**Start here.** If a job takes 12 days, one day finishes 1/12 of it. Add the *daily parts*, never the days.

**The LCM method** avoids fractions. A takes 12 days and B takes 18. Let the job be LCM = 36 units.

```mermaid
flowchart LR
  J["Job = 36 units"] --> A["A: 36/12 = 3 a day"]
  J --> B["B: 36/18 = 2 a day"]
  A --> T["Together 5 a day"]
  B --> T
  T --> R["36/5 = 7.2 days"]
```

- **Someone leaves.** A and B work for 4 days (20 units), then A leaves. B does the other 16 units in 8 days. Total **12 days**.
- **Men, days and hours.** M₁D₁H₁/W₁ = M₂D₂H₂/W₂. If 12 men build a wall in 15 days, 20 men need 12 × 15/20 = **9 days**.
- **Efficiency.** If A is twice as fast as B, A needs half the time. Together they take 1/3 of B's time.
- **Wages** are shared in the ratio of work done, not of days alone.

### Pipes and cisterns

It is the same idea, but a leak has a **negative** rate.

```mermaid
flowchart TD
  A["Pipe A fills: + 1/a"] --> T["Tank: add the rates"]
  B["Pipe B fills: + 1/b"] --> T
  C["Leak empties: − 1/c"] --> T
  T --> R["Time = 1 ÷ net rate"]
```

**Worked example.** A fills a tank in 6 h, B in 8 h, and C empties it in 12 h. Tank = 24 units. The rates are 4 + 3 − 2 = 5. Time = **4.8 h**.

### Common traps

- Mixing metres with km/h, or minutes with hours.
- Leaving out the platform length.
- Averaging speeds when the distances are equal.
- Adding days in place of daily work.

## Examples

### Speed, trains and boats

km/h × 5 ÷ 18 gives m/s. Opposite directions add the speeds.

**1.** Two cars start 210 km apart and drive towards each other at 40 and 30 km/h. When do they meet?

<details><summary>Show the working</summary>

- They come nearer by 40 + 30 = 70 km each hour
- 210 ÷ 70 = **3 hours**

</details>

**2.** A car goes at 54 km/h. How far does it go in 4 hours?

<details><summary>Show the working</summary>

- 54 × 4 = **216 km**

</details>

**3.** A train 100 m long runs at 54 km/h. How long does it take to pass a pole?

<details><summary>Show the working</summary>

- 54 km/h = 54 × 5 ÷ 18 = 15 m/s
- 100 ÷ 15 = **6.67 seconds**

</details>

**4.** A train 100 m long runs at 45 km/h. How long does it take to pass a pole?

<details><summary>Show the working</summary>

- 45 km/h = 45 × 5 ÷ 18 = 12.5 m/s
- 100 ÷ 12.5 = **8 seconds**

</details>

**5.** A car goes at 90 km/h. How far does it go in 5 hours?

<details><summary>Show the working</summary>

- 90 × 5 = **450 km**

</details>

**6.** A person goes to a place at 30 km/h and comes back by the same road at 50 km/h. Find the average speed.

<details><summary>Show the working</summary>

- 2ab ÷ (a + b) = 2 × 30 × 50 ÷ 80
- **37.5 km/h**, not 40

</details>

**7.** A person goes to a place at 30 km/h and comes back by the same road at 40 km/h. Find the average speed.

<details><summary>Show the working</summary>

- 2ab ÷ (a + b) = 2 × 30 × 40 ÷ 70
- **34.29 km/h**, not 35

</details>

**8.** A train 200 m long runs at 54 km/h. How long does it take to cross a bridge of 550 m?

<details><summary>Show the working</summary>

- Distance = 200 + 550 = 750 m
- Speed = 15 m/s
- **50 seconds**

</details>

**9.** A train 200 m long runs at 54 km/h. How long does it take to pass a pole?

<details><summary>Show the working</summary>

- 54 km/h = 54 × 5 ÷ 18 = 15 m/s
- 200 ÷ 15 = **13.33 seconds**

</details>

**10.** A train 300 m long runs at 36 km/h. How long does it take to cross a bridge of 150 m?

<details><summary>Show the working</summary>

- Distance = 300 + 150 = 450 m
- Speed = 10 m/s
- **45 seconds**

</details>

**11.** Two cars start 220 km apart and drive towards each other at 70 and 40 km/h. When do they meet?

<details><summary>Show the working</summary>

- They come nearer by 70 + 40 = 110 km each hour
- 220 ÷ 110 = **2 hours**

</details>

**12.** A boat goes 8 km/h in still water and the stream flows at 3 km/h. How long does it take to go 55 km down the stream and come back?

<details><summary>Show the working</summary>

- Down: 55 ÷ 11 = 5 h
- Up: 55 ÷ 5 = 11 h
- **16 hours**

</details>

**13.** Two cars start 500 km apart and drive towards each other at 60 and 40 km/h. When do they meet?

<details><summary>Show the working</summary>

- They come nearer by 60 + 40 = 100 km each hour
- 500 ÷ 100 = **5 hours**

</details>

**14.** A train 200 m long runs at 54 km/h. How long does it take to cross a bridge of 400 m?

<details><summary>Show the working</summary>

- Distance = 200 + 400 = 600 m
- Speed = 15 m/s
- **40 seconds**

</details>

**15.** A car goes at 36 km/h. How far does it go in 4 hours?

<details><summary>Show the working</summary>

- 36 × 4 = **144 km**

</details>

**16.** A boat goes 7 km/h in still water and the stream flows at 2 km/h. How long does it take to go 45 km down the stream and come back?

<details><summary>Show the working</summary>

- Down: 45 ÷ 9 = 5 h
- Up: 45 ÷ 5 = 9 h
- **14 hours**

</details>

**17.** A train 300 m long runs at 60 km/h. How long does it take to cross a bridge of 400 m?

<details><summary>Show the working</summary>

- Distance = 300 + 400 = 700 m
- Speed = 16.67 m/s
- **42 seconds**

</details>

**18.** A person goes to a place at 50 km/h and comes back by the same road at 40 km/h. Find the average speed.

<details><summary>Show the working</summary>

- 2ab ÷ (a + b) = 2 × 50 × 40 ÷ 90
- **44.44 km/h**, not 45

</details>

**19.** A person goes to a place at 120 km/h and comes back by the same road at 50 km/h. Find the average speed.

<details><summary>Show the working</summary>

- 2ab ÷ (a + b) = 2 × 120 × 50 ÷ 170
- **70.59 km/h**, not 85

</details>

**20.** A car goes at 60 km/h. How far does it go in 2 hours?

<details><summary>Show the working</summary>

- 60 × 2 = **120 km**

</details>

### Time and work

Find how much is done in one day. Then turn it round.

**1.** A and B together finish a job in 6 days. A alone needs 8 days. How long does B need alone?

<details><summary>Show the working</summary>

- B in one day: 1/6 − 1/8 = 1/24
- **24 days**

</details>

**2.** One pipe fills a tank in 15 hours. Another empties it in 30 hours. Both are open. When is the tank full?

<details><summary>Show the working</summary>

- In one hour: 1/15 − 1/30 = 1/30
- **30 hours**

</details>

**3.** One pipe fills a tank in 6 hours. Another empties it in 36 hours. Both are open. When is the tank full?

<details><summary>Show the working</summary>

- In one hour: 1/6 − 1/36 = 5/36
- **7.2 hours**

</details>

**4.** A can do a job in 8 days and B in 6 days. How long do they take together?

<details><summary>Show the working</summary>

- In one day: 1/8 + 1/6 = 7/24
- **3.43 days**

</details>

**5.** A needs 12 days and B needs 6 days for a job. They work together for 2 days, then A leaves. How many more days does B need?

<details><summary>Show the working</summary>

- Done together: 2 × 1/4 = 1/2
- Left: 1/2
- 1/2 × 6 = **3 days**

</details>

**6.** A can do a job in 30 days and B in 24 days. How long do they take together?

<details><summary>Show the working</summary>

- In one day: 1/30 + 1/24 = 3/40
- **13.33 days**

</details>

**7.** 6 people finish a job in 12 days. How long do 5 people need?

<details><summary>Show the working</summary>

- Work = 6 × 12 = 72 person-days
- 72 ÷ 5 = **14.4 days**

</details>

**8.** A can do a job in 18 days and B in 15 days. How long do they take together?

<details><summary>Show the working</summary>

- In one day: 1/18 + 1/15 = 11/90
- **8.18 days**

</details>

**9.** A needs 8 days and B needs 9 days for a job. They work together for 2 days, then A leaves. How many more days does B need?

<details><summary>Show the working</summary>

- Done together: 2 × 17/72 = 17/36
- Left: 19/36
- 19/36 × 9 = **4.75 days**

</details>

**10.** A and B together finish a job in 24 days. A alone needs 30 days. How long does B need alone?

<details><summary>Show the working</summary>

- B in one day: 1/24 − 1/30 = 1/120
- **120 days**

</details>

**11.** A can do a job in 15 days and B in 24 days. How long do they take together?

<details><summary>Show the working</summary>

- In one day: 1/15 + 1/24 = 13/120
- **9.23 days**

</details>

**12.** 15 people finish a job in 20 days. How long do 9 people need?

<details><summary>Show the working</summary>

- Work = 15 × 20 = 300 person-days
- 300 ÷ 9 = **33.33 days**

</details>

**13.** A and B together finish a job in 12 days. A alone needs 36 days. How long does B need alone?

<details><summary>Show the working</summary>

- B in one day: 1/12 − 1/36 = 1/18
- **18 days**

</details>

**14.** 10 people finish a job in 12 days. How long do 4 people need?

<details><summary>Show the working</summary>

- Work = 10 × 12 = 120 person-days
- 120 ÷ 4 = **30 days**

</details>

**15.** One pipe fills a tank in 9 hours. Another empties it in 10 hours. Both are open. When is the tank full?

<details><summary>Show the working</summary>

- In one hour: 1/9 − 1/10 = 1/90
- **90 hours**

</details>

**16.** 8 people finish a job in 15 days. How long do 4 people need?

<details><summary>Show the working</summary>

- Work = 8 × 15 = 120 person-days
- 120 ÷ 4 = **30 days**

</details>

**17.** One pipe fills a tank in 6 hours. Another empties it in 20 hours. Both are open. When is the tank full?

<details><summary>Show the working</summary>

- In one hour: 1/6 − 1/20 = 7/60
- **8.57 hours**

</details>

**18.** 8 people finish a job in 10 days. How long do 5 people need?

<details><summary>Show the working</summary>

- Work = 8 × 10 = 80 person-days
- 80 ÷ 5 = **16 days**

</details>

**19.** A needs 30 days and B needs 18 days for a job. They work together for 3 days, then A leaves. How many more days does B need?

<details><summary>Show the working</summary>

- Done together: 3 × 4/45 = 4/15
- Left: 11/15
- 11/15 × 18 = **13.2 days**

</details>

**20.** A needs 6 days and B needs 36 days for a job. They work together for 2 days, then A leaves. How many more days does B need?

<details><summary>Show the working</summary>

- Done together: 2 × 7/36 = 7/18
- Left: 11/18
- 11/18 × 36 = **22 days**

</details>

## Recall

**A car goes to a town at 30 km/h and returns at 70 km/h. Find the average speed.**

**42 km/h**. 2 × 30 × 70/100.

---

**A 200 m train at 90 km/h crosses a bridge of 300 m. How long does it take?**

**20 s**. 500 m at 25 m/s.

---

**A and B finish a job in 8 days. A alone takes 12. How long does B alone take?**

**24 days**. 1/8 − 1/12 = 1/24.

---

**A boat goes 15 km/h in still water and the stream is 3 km/h. How long does it need for 36 km downstream?**

**2 h**. The downstream speed is 18 km/h.
