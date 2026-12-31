# Searching and sorting

Linear and binary search; bubble, insertion, merge, quick, heap, radix sort

## Start

### The idea in one minute

You arrange playing cards in your hand by putting each new card in its right place. You already know insertion sort.

### Words you need first

| Word | Meaning |
|---|---|
| **Key** | the value used for comparing |
| **Stable** | equal items keep their order |
| **In place** | needs almost no extra memory |
| **Pivot** | the item used to divide |

### The whole picture

```mermaid
flowchart TD
R["Sorting"]
R --> A0["Simple n² - bubble selection insertion"]
R --> A1["Fast n log n - merge quick heap"]
R --> A2["Without comparing - counting radix bucket"]
```

### Linear search

Look at each item in turn.

**Advantages**

- Works on any list

**Disadvantages and limits**

- Slow, O(n)

### Binary search

Look at the middle of a sorted list and throw away half.

```mermaid
flowchart LR
N0["1 to 100: ask 50"]
N1["Higher: ask 75"]
N2["Lower: ask 62"]
N3["Again until found"]
N0 --> N1
N1 --> N2
N2 --> N3
```

**Advantages**

- **O(log n):** 1,000,000 items in at most 20 looks

**Disadvantages and limits**

- The list must be sorted and quick to jump in

### Bubble, selection and insertion sort

Bubble swaps neighbours, selection picks the smallest each time, insertion puts each into its place.

**Advantages**

- Easy, no extra memory
- Insertion is quick for nearly sorted or small lists

**Disadvantages and limits**

- O(n²) for large lists

### Merge sort

Cut in halves, sort each, join them.

```mermaid
flowchart TD
A[8 3 5 1] --> B[8 3]
A --> C[5 1]
B --> D[3 8]
C --> E[1 5]
D --> F[1 3 5 8]
E --> F
```

**Advantages**

- Always O(n log n)
- Stable
- Good for files on disk

**Disadvantages and limits**

- Needs extra memory of size n

### Quick sort

Choose a pivot, put smaller ones left and larger ones right, repeat.

```mermaid
flowchart TD
A[4 7 2 9 1, pivot 4] --> B[2 1]
A --> P[4]
A --> C[7 9]
```

**Advantages**

- Usually the quickest in practice
- Little extra memory

**Disadvantages and limits**

- O(n²) with unlucky pivots
- Not stable

### Heap sort

Make a heap, take the largest again and again.

**Advantages**

- Always O(n log n) without extra memory

**Disadvantages and limits**

- Not stable
- Often slower than quick sort

### Sorting without comparing

Counting sort counts each value. Radix sort sorts digit by digit. Bucket sort spreads into boxes.

**Advantages**

- Can be linear

**Disadvantages and limits**

- Only for limited kinds of keys

### How to choose

Small list: insertion. General: quick. Must be stable or on disk: merge. Guaranteed time and little memory: heap. Small whole numbers: counting.

**Where it is used**

- Libraries often mix methods, for example merge with insertion for small parts

## Lesson

### First walk-through

**Searching**

- **Linear search:** look one by one. O(n). Works on any list.
- **Binary search:** needs a sorted list. Look at the middle, throw away half, repeat. O(log n). It is how you find a word in a dictionary.

**Worked example.** 1000 sorted items: binary search needs at most 10 looks, because 2¹⁰ = 1024.

**Sorting**

- **Bubble:** swap neighbours that are out of order. O(n²), best O(n) if you stop early.
- **Selection:** find the smallest, put it first. O(n²) always, but few swaps.
- **Insertion:** place each item into its spot, like cards in hand. O(n²), best O(n). Good for nearly sorted lists.
- **Merge:** split in half, sort each, join. O(n log n) always. Needs O(n) extra space.
- **Quick:** choose a **pivot**, smaller to the left, larger to the right, repeat. Average O(n log n), worst O(n²).
- **Heap:** build a heap and take out the top each time. O(n log n), no extra space.
- **Counting** and **radix:** sort by digits without comparing. About O(n) for small ranges.

**Worked example.** Insertion sort on 5, 2, 4: start 5. Insert 2: 2 5. Insert 4: 2 4 5.

**Stable** sorts keep the order of equal items: bubble, insertion, merge, counting, radix. **Not stable:** selection, quick, heap. **In-place** means little extra space.

**Exam tip.** No comparison sort can beat O(n log n) in the worst case. Quick sort's worst case with a first-item pivot is an already sorted list. Building a heap takes O(n).

**Quick check.** Which sort is stable and always O(n log n)?

<details>
<summary>Show the answer</summary>

Merge sort.

</details>

### Searching in detail

```mermaid
flowchart TD
  S["Look for 23 in a sorted list"] --> M["Compare with the middle"]
  M -->|"equal"| F["Found"]
  M -->|"23 is smaller"| L["Keep the left half"]
  M -->|"23 is larger"| R["Keep the right half"]
  L --> M
  R --> M
```

Binary search for 23 in 2, 5, 8, 12, 16, 23, 38, 56, 72, 91 (places 0 to 9):

| low | high | mid | Value | Do |
|---|---|---|---|---|
| 0 | 9 | 4 | 16 | Go right |
| 5 | 9 | 7 | 56 | Go left |
| 5 | 6 | 5 | 23 | Found |

**Interpolation search** guesses the place from the value, as you open a dictionary near the end for "W". It averages O(log log n) for evenly spread data and O(n) at worst.

### Bubble, selection and insertion, worked on 5, 1, 4, 2

| Pass | Bubble | Selection | Insertion |
|---|---|---|---|
| 1 | 1 4 2 5 | 1 5 4 2 | 1 5 4 2 |
| 2 | 1 2 4 5 | 1 2 4 5 | 1 4 5 2 |
| 3 | 1 2 4 5 | 1 2 4 5 | 1 2 4 5 |

**Inversions** are pairs in the wrong order. Here they are (5,1), (5,4), (5,2), (4,2) = 4. Bubble and insertion sort make exactly that many swaps or shifts.

### Merge sort, worked

```mermaid
flowchart TD
  A["8 3 5 1"] --> B["8 3"] --> D["3 8"]
  A --> C["5 1"] --> E["1 5"]
  D --> F["1 3 5 8"]
  E --> F
```

Merging lists of m and n items needs at most m + n − 1 comparisons.

### Quick sort, worked

List 7, 2, 9, 4, 5 with the last item 5 as pivot (Lomuto). Smaller ones go left: 2, 4. Then the pivot: 2, 4, **5**, 7, 9. The pivot is now in its final place. Repeat on both sides.

```mermaid
flowchart TD
  A["5 1 4 2, pivot 4"] --> B["Smaller: 1 2"]
  A --> C["4 in its place"]
  A --> D["Larger: 5"]
  B --> E["1 2 4 5"]
  C --> E
  D --> E
```

**Worst case:** always picking the smallest or largest, T(n) = T(n − 1) + n = O(n²). **Fix:** random pivot or the middle of three.

**Quickselect** finds the k-th smallest in O(n) on average, going into one side only.

### Heap, counting, radix, bucket and shell sort

| Sort | Best | Average | Worst | Space | Stable |
|---|---|---|---|---|---|
| Bubble (with early stop) | n | n² | n² | 1 | Yes |
| Selection | n² | n² | n² | 1 | No |
| Insertion | n | n² | n² | 1 | Yes |
| Merge | n log n | n log n | n log n | n | Yes |
| Quick | n log n | n log n | n² | log n | No |
| Heap | n log n | n log n | n log n | 1 | No |
| Counting | n + k | n + k | n + k | n + k | Yes |
| Radix | d(n + k) | d(n + k) | d(n + k) | n + k | Yes |

**Worked example.** Radix sort of 170, 45, 75, 90: by units 170, 90, 45, 75; by tens 45, 170, 75, 90; by hundreds 45, 75, 90, 170.

**Bucket sort** spreads items into ranges and sorts each. **Shell sort** is insertion sort with large jumps first.

### Sorting strings, and passes of radix sort

Comparing two strings of length n takes up to n steps. So merge sort of n strings of length n costs n log n comparisons × n = **O(n² log n)**.

**Radix sort** with d digits and base k makes d passes, each looking at n items and k buckets. Example: 9 items with 5 octal digits: 5 passes.

**In a sorted array** the smallest, largest and median are found at once, in O(1); inserting takes O(n).

### Which sort should I choose?

Nearly sorted or very small: insertion. Must be stable: merge. Little memory and a guaranteed time: heap. General use: quick. Small whole numbers: counting or radix.

### The second smallest, and small facts

**Tournament idea:** find the smallest with n − 1 comparisons, as in a knock-out cup. The second smallest must have lost **directly** to the smallest, so look only at those ⌈log₂ n⌉ losers. Total **n + ⌈log₂ n⌉ − 2**.

**Worked example.** n = 16: 16 + 4 − 2 = 18.

**Whole numbers from a small range** can be sorted in linear time (counting or radix sort).

**Stable:** bubble, insertion, merge. **Not stable:** quick, shell, heap, selection.

## Examples

### Binary search

Middle = (low + high) ÷ 2, rounded down. Places start at 0.

**1.** Search for 34 by binary search in 12, 34, 40, 46, 58, 62, 63, 74, 76, 82, 85, 92. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 11, middle 5: 62 is too big, go left
- low 0, high 4, middle 2: 40 is too big, go left
- low 0, high 1, middle 0: 12 is too small, go right
- low 1, high 1, middle 1: 34, found
- **4 items**, found at place 1 (counting from 0)

</details>

**2.** Search for 14 by binary search in 6, 14, 17, 24, 48, 49, 59, 68, 70, 82, 87. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 10, middle 5: 49 is too big, go left
- low 0, high 4, middle 2: 17 is too big, go left
- low 0, high 1, middle 0: 6 is too small, go right
- low 1, high 1, middle 1: 14, found
- **4 items**, found at place 1 (counting from 0)

</details>

**3.** Search for 16 by binary search in 2, 10, 14, 16, 28, 37, 55, 65, 85. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 8, middle 4: 28 is too big, go left
- low 0, high 3, middle 1: 10 is too small, go right
- low 2, high 3, middle 2: 14 is too small, go right
- low 3, high 3, middle 3: 16, found
- **4 items**, found at place 3 (counting from 0)

</details>

**4.** Search for 42 by binary search in 4, 9, 42, 44, 56, 62, 65, 71, 74, 95, 96. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 10, middle 5: 62 is too big, go left
- low 0, high 4, middle 2: 42, found
- **2 items**, found at place 2 (counting from 0)

</details>

**5.** Search for 93 by binary search in 8, 40, 41, 44, 55, 57, 64, 69, 70, 72, 74, 86, 89, 93. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 13, middle 6: 64 is too small, go right
- low 7, high 13, middle 10: 74 is too small, go right
- low 11, high 13, middle 12: 89 is too small, go right
- low 13, high 13, middle 13: 93, found
- **4 items**, found at place 13 (counting from 0)

</details>

**6.** Search for 47 by binary search in 8, 15, 17, 20, 21, 25, 29, 39, 52, 62, 72, 75, 91. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 12, middle 6: 29 is too small, go right
- low 7, high 12, middle 9: 62 is too big, go left
- low 7, high 8, middle 7: 39 is too small, go right
- low 8, high 8, middle 8: 52 is too big, go left
- **4 items**, and it is not there

</details>

**7.** Search for 94 by binary search in 7, 16, 23, 35, 37, 39, 45, 46, 49, 64, 82, 88. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 11, middle 5: 39 is too small, go right
- low 6, high 11, middle 8: 49 is too small, go right
- low 9, high 11, middle 10: 82 is too small, go right
- low 11, high 11, middle 11: 88 is too small, go right
- **4 items**, and it is not there

</details>

**8.** Search for 73 by binary search in 3, 16, 17, 51, 54, 63, 73, 88, 95. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 8, middle 4: 54 is too small, go right
- low 5, high 8, middle 6: 73, found
- **2 items**, found at place 6 (counting from 0)

</details>

**9.** Search for 13 by binary search in 2, 11, 13, 39, 41, 49, 55, 71, 77, 94. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 9, middle 4: 41 is too big, go left
- low 0, high 3, middle 1: 11 is too small, go right
- low 2, high 3, middle 2: 13, found
- **3 items**, found at place 2 (counting from 0)

</details>

**10.** Search for 62 by binary search in 7, 12, 22, 27, 47, 49, 52, 62, 81, 95. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 9, middle 4: 47 is too small, go right
- low 5, high 9, middle 7: 62, found
- **2 items**, found at place 7 (counting from 0)

</details>

**11.** Search for 61 by binary search in 8, 11, 15, 30, 31, 33, 46, 50, 54, 59, 61, 77, 78, 82, 83, 86. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 15, middle 7: 50 is too small, go right
- low 8, high 15, middle 11: 77 is too big, go left
- low 8, high 10, middle 9: 59 is too small, go right
- low 10, high 10, middle 10: 61, found
- **4 items**, found at place 10 (counting from 0)

</details>

**12.** Search for 50 by binary search in 13, 17, 21, 34, 44, 51, 62, 70, 83, 84, 90. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 10, middle 5: 51 is too big, go left
- low 0, high 4, middle 2: 21 is too small, go right
- low 3, high 4, middle 3: 34 is too small, go right
- low 4, high 4, middle 4: 44 is too small, go right
- **4 items**, and it is not there

</details>

**13.** Search for 77 by binary search in 4, 8, 21, 24, 27, 30, 34, 40, 47, 66, 67, 77, 85, 93, 96. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 14, middle 7: 40 is too small, go right
- low 8, high 14, middle 11: 77, found
- **2 items**, found at place 11 (counting from 0)

</details>

**14.** Search for 57 by binary search in 22, 28, 30, 39, 40, 44, 48, 50, 56, 57, 64. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 10, middle 5: 44 is too small, go right
- low 6, high 10, middle 8: 56 is too small, go right
- low 9, high 10, middle 9: 57, found
- **3 items**, found at place 9 (counting from 0)

</details>

**15.** Search for 65 by binary search in 12, 32, 33, 41, 45, 62, 65, 72, 83. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 8, middle 4: 45 is too small, go right
- low 5, high 8, middle 6: 65, found
- **2 items**, found at place 6 (counting from 0)

</details>

**16.** Search for 8 by binary search in 1, 17, 25, 41, 43, 49, 62, 64, 76, 90, 91, 97, 98. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 12, middle 6: 62 is too big, go left
- low 0, high 5, middle 2: 25 is too big, go left
- low 0, high 1, middle 0: 1 is too small, go right
- low 1, high 1, middle 1: 17 is too big, go left
- **4 items**, and it is not there

</details>

**17.** Search for 54 by binary search in 9, 11, 16, 35, 37, 52, 53, 63, 71, 73, 79, 86, 98. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 12, middle 6: 53 is too small, go right
- low 7, high 12, middle 9: 73 is too big, go left
- low 7, high 8, middle 7: 63 is too big, go left
- **3 items**, and it is not there

</details>

**18.** Search for 95 by binary search in 20, 26, 27, 33, 36, 46, 50, 63, 78, 81, 93. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 10, middle 5: 46 is too small, go right
- low 6, high 10, middle 8: 78 is too small, go right
- low 9, high 10, middle 9: 81 is too small, go right
- low 10, high 10, middle 10: 93 is too small, go right
- **4 items**, and it is not there

</details>

**19.** Search for 82 by binary search in 2, 5, 13, 14, 19, 24, 29, 35, 38, 54, 69, 82, 95. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 12, middle 6: 29 is too small, go right
- low 7, high 12, middle 9: 54 is too small, go right
- low 10, high 12, middle 11: 82, found
- **3 items**, found at place 11 (counting from 0)

</details>

**20.** Search for 31 by binary search in 4, 7, 11, 24, 30, 31, 35, 38, 44, 47, 49, 63, 97. How many items are looked at?

<details><summary>Show the working</summary>

- low 0, high 12, middle 6: 35 is too big, go left
- low 0, high 5, middle 2: 11 is too small, go right
- low 3, high 5, middle 4: 30 is too small, go right
- low 5, high 5, middle 5: 31, found
- **4 items**, found at place 5 (counting from 0)

</details>

### Passes of bubble, selection and insertion sort

Exams often show the list after some passes and ask which sort it is.

**1.** Do 3 passes of selection sort (small to large) on 6, 38, 12, 44, 56, 11.

<details><summary>Show the working</summary>

- Each pass puts the smallest one left in its place.
- After pass 1: 6, 38, 12, 44, 56, 11
- After pass 2: 6, 11, 12, 44, 56, 38
- **After pass 3: 6, 11, 12, 44, 56, 38**

</details>

**2.** Do 2 passes of selection sort (small to large) on 55, 51, 48, 29, 30, 59.

<details><summary>Show the working</summary>

- Each pass puts the smallest one left in its place.
- After pass 1: 29, 51, 48, 55, 30, 59
- **After pass 2: 29, 30, 48, 55, 51, 59**

</details>

**3.** Do 2 passes of bubble sort (small to large) on 13, 39, 54, 24, 52, 32.

<details><summary>Show the working</summary>

- Each pass carries the largest one left to the end.
- After pass 1: 13, 39, 24, 52, 32, 54
- **After pass 2: 13, 24, 39, 32, 52, 54**
- Total swaps to sort fully = number of pairs in the wrong order = 6

</details>

**4.** Do 3 passes of insertion sort (small to large) on 25, 49, 6, 50, 54, 57.

<details><summary>Show the working</summary>

- Each pass puts the next item in its place among those on its left.
- After pass 1: 25, 49, 6, 50, 54, 57
- After pass 2: 6, 25, 49, 50, 54, 57
- **After pass 3: 6, 25, 49, 50, 54, 57**
- Total swaps to sort fully = number of pairs in the wrong order = 2

</details>

**5.** Do 3 passes of selection sort (small to large) on 45, 35, 42, 20, 25, 36.

<details><summary>Show the working</summary>

- Each pass puts the smallest one left in its place.
- After pass 1: 20, 35, 42, 45, 25, 36
- After pass 2: 20, 25, 42, 45, 35, 36
- **After pass 3: 20, 25, 35, 45, 42, 36**

</details>

**6.** Do 3 passes of insertion sort (small to large) on 47, 51, 42, 56, 50, 45.

<details><summary>Show the working</summary>

- Each pass puts the next item in its place among those on its left.
- After pass 1: 47, 51, 42, 56, 50, 45
- After pass 2: 42, 47, 51, 56, 50, 45
- **After pass 3: 42, 47, 51, 56, 50, 45**
- Total swaps to sort fully = number of pairs in the wrong order = 8

</details>

**7.** Do 2 passes of insertion sort (small to large) on 12, 22, 59, 25, 43, 24.

<details><summary>Show the working</summary>

- Each pass puts the next item in its place among those on its left.
- After pass 1: 12, 22, 59, 25, 43, 24
- **After pass 2: 12, 22, 59, 25, 43, 24**
- Total swaps to sort fully = number of pairs in the wrong order = 5

</details>

**8.** Do 3 passes of selection sort (small to large) on 59, 17, 51, 3, 34, 4.

<details><summary>Show the working</summary>

- Each pass puts the smallest one left in its place.
- After pass 1: 3, 17, 51, 59, 34, 4
- After pass 2: 3, 4, 51, 59, 34, 17
- **After pass 3: 3, 4, 17, 59, 34, 51**

</details>

**9.** Do 3 passes of selection sort (small to large) on 12, 35, 13, 5, 58, 28.

<details><summary>Show the working</summary>

- Each pass puts the smallest one left in its place.
- After pass 1: 5, 35, 13, 12, 58, 28
- After pass 2: 5, 12, 13, 35, 58, 28
- **After pass 3: 5, 12, 13, 35, 58, 28**

</details>

**10.** Do 3 passes of insertion sort (small to large) on 34, 53, 58, 23, 50, 10.

<details><summary>Show the working</summary>

- Each pass puts the next item in its place among those on its left.
- After pass 1: 34, 53, 58, 23, 50, 10
- After pass 2: 34, 53, 58, 23, 50, 10
- **After pass 3: 23, 34, 53, 58, 50, 10**
- Total swaps to sort fully = number of pairs in the wrong order = 10

</details>

**11.** Do 3 passes of insertion sort (small to large) on 44, 22, 29, 37, 53, 13.

<details><summary>Show the working</summary>

- Each pass puts the next item in its place among those on its left.
- After pass 1: 22, 44, 29, 37, 53, 13
- After pass 2: 22, 29, 44, 37, 53, 13
- **After pass 3: 22, 29, 37, 44, 53, 13**
- Total swaps to sort fully = number of pairs in the wrong order = 8

</details>

**12.** Do 3 passes of bubble sort (small to large) on 29, 51, 23, 4, 40, 27.

<details><summary>Show the working</summary>

- Each pass carries the largest one left to the end.
- After pass 1: 29, 23, 4, 40, 27, 51
- After pass 2: 23, 4, 29, 27, 40, 51
- **After pass 3: 4, 23, 27, 29, 40, 51**
- Total swaps to sort fully = number of pairs in the wrong order = 9

</details>

**13.** Do 3 passes of bubble sort (small to large) on 14, 34, 38, 36, 10, 39.

<details><summary>Show the working</summary>

- Each pass carries the largest one left to the end.
- After pass 1: 14, 34, 36, 10, 38, 39
- After pass 2: 14, 34, 10, 36, 38, 39
- **After pass 3: 14, 10, 34, 36, 38, 39**
- Total swaps to sort fully = number of pairs in the wrong order = 5

</details>

**14.** Do 3 passes of bubble sort (small to large) on 3, 1, 53, 21, 35, 11.

<details><summary>Show the working</summary>

- Each pass carries the largest one left to the end.
- After pass 1: 1, 3, 21, 35, 11, 53
- After pass 2: 1, 3, 21, 11, 35, 53
- **After pass 3: 1, 3, 11, 21, 35, 53**
- Total swaps to sort fully = number of pairs in the wrong order = 6

</details>

**15.** Do 3 passes of selection sort (small to large) on 1, 58, 41, 33, 20, 14.

<details><summary>Show the working</summary>

- Each pass puts the smallest one left in its place.
- After pass 1: 1, 58, 41, 33, 20, 14
- After pass 2: 1, 14, 41, 33, 20, 58
- **After pass 3: 1, 14, 20, 33, 41, 58**

</details>

**16.** Do 2 passes of bubble sort (small to large) on 7, 27, 54, 42, 56, 49.

<details><summary>Show the working</summary>

- Each pass carries the largest one left to the end.
- After pass 1: 7, 27, 42, 54, 49, 56
- **After pass 2: 7, 27, 42, 49, 54, 56**
- Total swaps to sort fully = number of pairs in the wrong order = 3

</details>

**17.** Do 3 passes of insertion sort (small to large) on 37, 33, 28, 38, 14, 26.

<details><summary>Show the working</summary>

- Each pass puts the next item in its place among those on its left.
- After pass 1: 33, 37, 28, 38, 14, 26
- After pass 2: 28, 33, 37, 38, 14, 26
- **After pass 3: 28, 33, 37, 38, 14, 26**
- Total swaps to sort fully = number of pairs in the wrong order = 11

</details>

**18.** Do 2 passes of bubble sort (small to large) on 52, 34, 57, 20, 18, 51.

<details><summary>Show the working</summary>

- Each pass carries the largest one left to the end.
- After pass 1: 34, 52, 20, 18, 51, 57
- **After pass 2: 34, 20, 18, 51, 52, 57**
- Total swaps to sort fully = number of pairs in the wrong order = 10

</details>

**19.** Do 2 passes of bubble sort (small to large) on 10, 8, 40, 39, 57, 27.

<details><summary>Show the working</summary>

- Each pass carries the largest one left to the end.
- After pass 1: 8, 10, 39, 40, 27, 57
- **After pass 2: 8, 10, 39, 27, 40, 57**
- Total swaps to sort fully = number of pairs in the wrong order = 5

</details>

**20.** Do 3 passes of selection sort (small to large) on 30, 27, 21, 56, 59, 41.

<details><summary>Show the working</summary>

- Each pass puts the smallest one left in its place.
- After pass 1: 21, 27, 30, 56, 59, 41
- After pass 2: 21, 27, 30, 56, 59, 41
- **After pass 3: 21, 27, 30, 56, 59, 41**

</details>

### Quick sort partition and merge sort

After a partition the pivot is in its final place, with smaller items on its left.

**1.** Sort 54, 67, 73, 71, 72, 76, 35, 13 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 54, 67 ∣ 71, 73 ∣ 72, 76 ∣ 13, 35
- Merge: 54, 67, 71, 73 ∣ 13, 35, 72, 76
- Merge: 13, 35, 54, 67, 71, 72, 73, 76
- **13, 35, 54, 67, 71, 72, 73, 76**

</details>

**2.** Sort 73, 67, 61, 21, 10, 74, 86, 8 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 67, 73 ∣ 21, 61 ∣ 10, 74 ∣ 8, 86
- Merge: 21, 61, 67, 73 ∣ 8, 10, 74, 86
- Merge: 8, 10, 21, 61, 67, 73, 74, 86
- **8, 10, 21, 61, 67, 73, 74, 86**

</details>

**3.** Sort 6, 4, 83, 82, 22, 75, 21, 25 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 4, 6 ∣ 82, 83 ∣ 22, 75 ∣ 21, 25
- Merge: 4, 6, 82, 83 ∣ 21, 22, 25, 75
- Merge: 4, 6, 21, 22, 25, 75, 82, 83
- **4, 6, 21, 22, 25, 75, 82, 83**

</details>

**4.** Do one partition of quick sort on 53, 62, 87, 22, 16, 20, 60 with the last item as the pivot (Lomuto method).

<details><summary>Show the working</summary>

- 53 ≤ 60, goes to place 0: 53, 62, 87, 22, 16, 20, 60
- 22 ≤ 60, goes to place 1: 53, 22, 87, 62, 16, 20, 60
- 16 ≤ 60, goes to place 2: 53, 22, 16, 62, 87, 20, 60
- 20 ≤ 60, goes to place 3: 53, 22, 16, 20, 87, 62, 60
- Put the pivot after them: **53, 22, 16, 20, 60, 62, 87**
- 60 is now in its final place, 4.

</details>

**5.** Do one partition of quick sort on 47, 53, 5, 35, 22, 89, 23 with the last item as the pivot (Lomuto method).

<details><summary>Show the working</summary>

- 5 ≤ 23, goes to place 0: 5, 53, 47, 35, 22, 89, 23
- 22 ≤ 23, goes to place 1: 5, 22, 47, 35, 53, 89, 23
- Put the pivot after them: **5, 22, 23, 35, 53, 89, 47**
- 23 is now in its final place, 2.

</details>

**6.** Sort 23, 30, 78, 19, 62, 1, 49, 41 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 23, 30 ∣ 19, 78 ∣ 1, 62 ∣ 41, 49
- Merge: 19, 23, 30, 78 ∣ 1, 41, 49, 62
- Merge: 1, 19, 23, 30, 41, 49, 62, 78
- **1, 19, 23, 30, 41, 49, 62, 78**

</details>

**7.** Do one partition of quick sort on 38, 37, 85, 13, 84, 73, 68 with the last item as the pivot (Lomuto method).

<details><summary>Show the working</summary>

- 38 ≤ 68, goes to place 0: 38, 37, 85, 13, 84, 73, 68
- 37 ≤ 68, goes to place 1: 38, 37, 85, 13, 84, 73, 68
- 13 ≤ 68, goes to place 2: 38, 37, 13, 85, 84, 73, 68
- Put the pivot after them: **38, 37, 13, 68, 84, 73, 85**
- 68 is now in its final place, 3.

</details>

**8.** Sort 49, 18, 78, 40, 42, 10, 12, 70 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 18, 49 ∣ 40, 78 ∣ 10, 42 ∣ 12, 70
- Merge: 18, 40, 49, 78 ∣ 10, 12, 42, 70
- Merge: 10, 12, 18, 40, 42, 49, 70, 78
- **10, 12, 18, 40, 42, 49, 70, 78**

</details>

**9.** Sort 63, 20, 38, 41, 18, 47, 29, 70 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 20, 63 ∣ 38, 41 ∣ 18, 47 ∣ 29, 70
- Merge: 20, 38, 41, 63 ∣ 18, 29, 47, 70
- Merge: 18, 20, 29, 38, 41, 47, 63, 70
- **18, 20, 29, 38, 41, 47, 63, 70**

</details>

**10.** Sort 28, 24, 41, 2, 6, 10, 18, 84 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 24, 28 ∣ 2, 41 ∣ 6, 10 ∣ 18, 84
- Merge: 2, 24, 28, 41 ∣ 6, 10, 18, 84
- Merge: 2, 6, 10, 18, 24, 28, 41, 84
- **2, 6, 10, 18, 24, 28, 41, 84**

</details>

**11.** Do one partition of quick sort on 46, 63, 88, 13, 12, 24, 65 with the last item as the pivot (Lomuto method).

<details><summary>Show the working</summary>

- 46 ≤ 65, goes to place 0: 46, 63, 88, 13, 12, 24, 65
- 63 ≤ 65, goes to place 1: 46, 63, 88, 13, 12, 24, 65
- 13 ≤ 65, goes to place 2: 46, 63, 13, 88, 12, 24, 65
- 12 ≤ 65, goes to place 3: 46, 63, 13, 12, 88, 24, 65
- 24 ≤ 65, goes to place 4: 46, 63, 13, 12, 24, 88, 65
- Put the pivot after them: **46, 63, 13, 12, 24, 65, 88**
- 65 is now in its final place, 5.

</details>

**12.** Sort 70, 14, 4, 89, 68, 53, 52, 27 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 14, 70 ∣ 4, 89 ∣ 53, 68 ∣ 27, 52
- Merge: 4, 14, 70, 89 ∣ 27, 52, 53, 68
- Merge: 4, 14, 27, 52, 53, 68, 70, 89
- **4, 14, 27, 52, 53, 68, 70, 89**

</details>

**13.** Sort 86, 81, 29, 47, 60, 54, 71, 22 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 81, 86 ∣ 29, 47 ∣ 54, 60 ∣ 22, 71
- Merge: 29, 47, 81, 86 ∣ 22, 54, 60, 71
- Merge: 22, 29, 47, 54, 60, 71, 81, 86
- **22, 29, 47, 54, 60, 71, 81, 86**

</details>

**14.** Sort 27, 83, 53, 77, 51, 70, 23, 9 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 27, 83 ∣ 53, 77 ∣ 51, 70 ∣ 9, 23
- Merge: 27, 53, 77, 83 ∣ 9, 23, 51, 70
- Merge: 9, 23, 27, 51, 53, 70, 77, 83
- **9, 23, 27, 51, 53, 70, 77, 83**

</details>

**15.** Sort 70, 82, 44, 24, 42, 76, 25, 56 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 70, 82 ∣ 24, 44 ∣ 42, 76 ∣ 25, 56
- Merge: 24, 44, 70, 82 ∣ 25, 42, 56, 76
- Merge: 24, 25, 42, 44, 56, 70, 76, 82
- **24, 25, 42, 44, 56, 70, 76, 82**

</details>

**16.** Sort 5, 12, 83, 40, 52, 1, 25, 29 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 5, 12 ∣ 40, 83 ∣ 1, 52 ∣ 25, 29
- Merge: 5, 12, 40, 83 ∣ 1, 25, 29, 52
- Merge: 1, 5, 12, 25, 29, 40, 52, 83
- **1, 5, 12, 25, 29, 40, 52, 83**

</details>

**17.** Do one partition of quick sort on 89, 72, 17, 41, 85, 60, 77 with the last item as the pivot (Lomuto method).

<details><summary>Show the working</summary>

- 72 ≤ 77, goes to place 0: 72, 89, 17, 41, 85, 60, 77
- 17 ≤ 77, goes to place 1: 72, 17, 89, 41, 85, 60, 77
- 41 ≤ 77, goes to place 2: 72, 17, 41, 89, 85, 60, 77
- 60 ≤ 77, goes to place 3: 72, 17, 41, 60, 85, 89, 77
- Put the pivot after them: **72, 17, 41, 60, 77, 89, 85**
- 77 is now in its final place, 4.

</details>

**18.** Do one partition of quick sort on 27, 56, 44, 89, 21, 50, 51 with the last item as the pivot (Lomuto method).

<details><summary>Show the working</summary>

- 27 ≤ 51, goes to place 0: 27, 56, 44, 89, 21, 50, 51
- 44 ≤ 51, goes to place 1: 27, 44, 56, 89, 21, 50, 51
- 21 ≤ 51, goes to place 2: 27, 44, 21, 89, 56, 50, 51
- 50 ≤ 51, goes to place 3: 27, 44, 21, 50, 56, 89, 51
- Put the pivot after them: **27, 44, 21, 50, 51, 89, 56**
- 51 is now in its final place, 4.

</details>

**19.** Sort 15, 5, 66, 46, 39, 55, 80, 2 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 5, 15 ∣ 46, 66 ∣ 39, 55 ∣ 2, 80
- Merge: 5, 15, 46, 66 ∣ 2, 39, 55, 80
- Merge: 2, 5, 15, 39, 46, 55, 66, 80
- **2, 5, 15, 39, 46, 55, 66, 80**

</details>

**20.** Sort 76, 47, 70, 82, 31, 41, 34, 45 with bottom-up merge sort. Show each round.

<details><summary>Show the working</summary>

- Start with 8 lists of one item. Join them two by two.
- Merge: 47, 76 ∣ 70, 82 ∣ 31, 41 ∣ 34, 45
- Merge: 47, 70, 76, 82 ∣ 31, 34, 41, 45
- Merge: 31, 34, 41, 45, 47, 70, 76, 82
- **31, 34, 41, 45, 47, 70, 76, 82**

</details>

## Remember

### Searching

| Method | Needs | Worst comparisons |
|---|---|---|
| Linear | Nothing | n |
| Binary | Sorted array | ⌊log₂ n⌋ + 1 |
| Interpolation | Sorted, evenly spread keys | n; average log log n |

**Worked example.** Search 23 in 5, 9, 12, 18, 23, 31, 40 (indexes 0 to 6). mid = 3 (18), go right; mid = 5 (31), go left; mid = 4 (23): found in **3** steps.

**Trap.** `(low + high) / 2` can overflow. Use `low + (high − low) / 2`. The JDK once had this bug.

### Sorting

**Start here.** Two questions decide which sort to use. Is it *stable* (equal keys keep their order)? Does it work *in place* (little extra memory)?

| Sort | Idea in one line |
|---|---|
| Bubble | Swap neighbours; the largest floats to the end in each pass |
| Selection | Find the smallest, put it in place |
| Insertion | Insert each card into a sorted hand |
| Merge | Sort halves, merge them |
| Quick | Partition round a pivot, sort both sides |
| Heap | Build a max-heap, move the top to the end again and again |
| Counting | Count each value |
| Radix | Stable sort by each digit, last digit first |
| Bucket | Spread into ranges, sort each |

**Insertion sort on 5, 2, 4, 1:** 2 5 4 1 → 2 4 5 1 → **1 2 4 5**. The number of shifts equals the number of *inversions* (pairs in the wrong order), here 5.

**Quicksort partition (last item as pivot)** on 7, 2, 9, 4, 5: items ≤ 5 move to the front, then the pivot goes after them: 2, 4, **5**, 7, 9. The pivot is now in its final place.

```mermaid
flowchart TD
  A["38 27 43 3"] --> B["38 27"]
  A --> C["43 3"]
  B --> D["27 38"]
  C --> E["3 43"]
  D --> F["3 27 38 43"]
  E --> F
```

| | Best | Average | Worst | Space | Stable |
|---|---|---|---|---|---|
| Bubble (with flag) | n | n² | n² | 1 | Yes |
| Selection | n² | n² | n² | 1 | No |
| Insertion | n | n² | n² | 1 | Yes |
| Merge | n log n | n log n | n log n | n | Yes |
| Quick | n log n | n log n | n² | log n | No |
| Heap | n log n | n log n | n log n | 1 | No |
| Counting | n + k | n + k | n + k | n + k | Yes |

**Which one?**

- Nearly sorted or very small: **insertion**.
- Writes are expensive: **selection** (at most n − 1 swaps).
- Must be stable, or data on disk or in a linked list: **merge**.
- Guaranteed n log n with no extra memory: **heap**.
- General use in memory: **quick** with a random pivot.
- Small integer range: **counting** or **radix**.

**Expert note.** Java sorts primitives with a dual-pivot quicksort, but objects with TimSort (merge + insertion), since objects need stability. *Introsort* starts as quicksort and changes to heapsort if the recursion gets too deep.

### Order statistics

- Minimum: n − 1 comparisons. Minimum **and** maximum: ⌈3n/2⌉ − 2, by comparing items in pairs first.
- Second largest: n + ⌈log₂ n⌉ − 2, by a knockout tournament.
- k-th smallest: quickselect, O(n) expected. **Median of medians** with groups of 5: O(n) worst.

## Recall

**How many comparisons are enough to find both the minimum and maximum of 50 numbers?**

**73**. 75 − 2.

---

**Count the inversions in 3, 1, 4, 2.**

**3**: (3, 1), (3, 2), (4, 2).

---

**Which sort is best for 1 million records that are already almost sorted?**

**Insertion sort**, O(n + inversions).
