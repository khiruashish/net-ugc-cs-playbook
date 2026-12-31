# Memory management

Sharing memory: allocation, paging, segmentation, demand paging, page replacement, thrashing

## Start

### The idea in one minute

A theatre has 100 seats and groups of different sizes arrive. Seat groups together and gaps remain. Give every person any free seat and nothing is wasted, but you need a list of who sits where. That is paging.

### Words you need first

| Word | Meaning |
|---|---|
| **Logical address** | seen by the program |
| **Physical address** | the real place |
| **Page** | a piece of the program |
| **Frame** | a place of the same size in memory |
| **Fragmentation** | wasted space |
| **Page fault** | the page is not in memory |

### The whole picture

```mermaid
flowchart LR
N0["Logical address: page + offset"]
N1["Page table"]
N2["Physical address: frame + offset"]
N3["Memory"]
N0 --> N1
N1 --> N2
N2 --> N3
```

### Contiguous memory allocation

Each process gets one unbroken piece. First fit: first hole. Best fit: smallest hole. Worst fit: largest hole.

**Advantages**

- Simple, quick addressing

**Disadvantages and limits**

- Gaps between pieces (external fragmentation)

### Swapping

A whole process goes to disk and returns later.

**Advantages**

- More processes than memory can hold

**Disadvantages and limits**

- Slow

### Paging: the basics

Equal pieces: pages go into any frames, and a page table remembers where.

**Example:** Page size 1000, address 2345: page 2, offset 345. If page 2 is in frame 7, the address is 7345.

**Advantages**

- No external fragmentation

**Disadvantages and limits**

- Last page is partly empty (internal)
- The table takes memory
- An extra memory access without a TLB

### Segmentation: the basics

Pieces with meaning and different lengths: code, data, stack.

**Advantages**

- Easy to share and protect

**Disadvantages and limits**

- External fragmentation

### Demand paging: the basics

Bring a page only when it is used.

```mermaid
flowchart TD
A[Use a page] --> Q{In memory?}
Q -->|Yes| G[Go on]
Q -->|No: page fault| D[Read it from disk] --> T[Correct the page table] --> G
```

**Advantages**

- Quick start, less memory

**Disadvantages and limits**

- The first use causes a page fault, which is very slow

### Page replacement: the basics

Memory is full: which page must go?

**Main points**

- **FIFO:** the oldest; simple, may get worse with more frames (Belady)
- **Optimal:** not used for the longest time in future; best, impossible in practice
- **LRU:** not used for the longest time in the past; good, costly to record

**Where it is used**

- Whenever more programs are open than fit in memory

### Allocation of frames

Equal shares or by size. Global replacement may take from others; local may not.

**Advantages**

- **Local:** one process cannot harm others
- **Global:** better total use

**Disadvantages and limits**

- **Local:** frames may lie unused
- **Global:** running time changes with other programs

### Thrashing

Processes have too few frames and spend their time moving pages.

**Picture it:** A tiny desk: you change books all the time and read nothing.

**Where it is used**

- **Cure:** fewer processes, working set model, more memory

### Memory-mapped files: the basics

A file is treated like a part of memory.

**Advantages**

- Simple reading and writing
- Sharing between processes

**Disadvantages and limits**

- Not suited to every device; errors are harder to handle

## Lesson

### First walk-through

Many programs share one memory. The OS gives each its place and keeps them apart. The program uses **logical addresses**; the **MMU** hardware turns them into **physical addresses**.

**Contiguous allocation:** one continuous block each. **First fit** (first hole that works), **best fit** (smallest that works), **worst fit** (largest).

**Fragmentation** is wasted space. **External:** many small holes between blocks. **Internal:** unused space inside a block.

**Paging:** cut the program into equal **pages** and memory into equal **frames**. Any page goes to any frame, as listed in the **page table**. No external fragmentation. **Segmentation** cuts by meaning (code, data, stack) with different sizes.

**Worked example.** Page size 1 KB, logical address 2100: page = 2100 / 1024 = 2, offset = 2100 − 2048 = 52. If page 2 is in frame 5, the physical address is 5 × 1024 + 52 = 5172.

**TLB** remembers recent page entries. **Worked example.** TLB 10 ns, memory 100 ns, hit rate 80%: 0.8 × 110 + 0.2 × 210 = 130 ns.

**Virtual memory / demand paging:** load a page only when needed. If it is missing, a **page fault** brings it from the disk.

**Page replacement:** **FIFO** (oldest out), **LRU** (least recently used out), **Optimal** (not needed for the longest time; ideal only).

**Worked example.** Pages 1, 2, 3, 1, 4, 2 with 3 frames, FIFO: 1, 2, 3 fault; 1 hits; 4 faults and removes 1; 2 hits. Total 4 faults.

**Thrashing:** so many page faults that the system mostly swaps. Fix with fewer programs or the **working set** model.

**Exam tip.** **Belady's anomaly:** in FIFO, more frames can cause more faults. LRU and Optimal never do this.

**Quick check.** Which has internal fragmentation, paging or segmentation?

<details>
<summary>Show the answer</summary>

Paging, in the last page.

</details>

### Swapping and contiguous allocation

**Swapping** moves a whole process to disk and back.

```mermaid
flowchart LR
  R["Placement"] --> N0["First fit: first hole big enough"]
  R --> N1["Best fit: smallest hole that fits"]
  R --> N2["Worst fit: largest hole"]
  R --> N3["Next fit: start from the last place"]
```

**Worked example.** Holes of 100, 500, 200, 300 and 600 KB. A 212 KB process arrives. **First fit:** 500. **Best fit:** 300 (leaves 88). **Worst fit:** 600.

**Compaction** pushes programs together to join the holes, but it costs time. A **base register** and **limit register** keep each program inside its area.

### Swap time and page table entries

**Worked example.** Swap out and in a 100 MB process. Transfer 50 MB a second, plus 8 ms delay each way. One way: 2 s + 0.008 s. Both: **4.016 s**. So systems swap pages, not whole processes.

**Which part must a page table entry contain?** The **frame number**. The page number is not stored: it is the position in the table.

**Worked example.** 64 pages of 512 bytes and 32 frames. Logical address: 6 + 9 = 15 bits. Physical: 5 + 9 = 14 bits.

**Worked example.** LRU with 3 frames: 1, 2, 3, 2, 4, 2, 5, 2, 3, 4. Faults: 1, 2, 3, 4 (removes 1), 5 (removes 3), 3 (removes 4), 4 (removes 5): **7**.

**Internal** fragmentation: fixed blocks and paging. **External:** variable blocks and segmentation.

### Paging: address arithmetic

**Worked example.** Logical address 16 bits, page 1 KB. Offset 10 bits, page number 6 bits, so at most 64 pages.

**Worked example.** Physical memory 32 KB with 1 KB frames: 32 frames, so 5 frame bits. Physical address = 15 bits.

**Page table entry:** frame number, valid bit, dirty bit, reference bit, protection bits.

| Table type | Idea |
|---|---|
| Multilevel | A table of tables; missing parts need no space |
| Hashed | A hash of the page number leads to a list |
| Inverted | One entry for each **frame**, for the whole system |

**Worked example.** Two-level paging without a TLB needs 3 memory visits for each data access: 2 tables + the data.

### Page tables for very large memories

| Kind | Idea |
|---|---|
| Hierarchical | A page table of page tables. Too many levels for 64 bits |
| Hashed | The page number is hashed to find its entry |
| Clustered | Each hashed entry covers several pages; good for **sparse** addresses |
| Inverted | One entry for each real **frame**, for all processes together |

**Worked example.** 32-bit addresses, 4 KB pages, 4-byte entries: 2²⁰ pages, so the table takes **4 MB**.

**Swap time:** = 20 MB at 40 MB/s with 10 ms delay: 510 ms one way, 1020 ms out and in.

**With page faults:** average = (1 − p) × memory time + p × fault time. Example: 100 ns, 10 ms, p = 1 in 10,000: about 1100 ns.

### Segmentation, worked

![Segments 0, 1 and 2 of a program placed at 1400, 6300 and 4300 in memory](/assets/diagrams/segmentation-map.svg)

| Segment | Base | Limit |
|---|---|---|
| 0 | 1400 | 1000 |
| 1 | 6300 | 400 |
| 2 | 4300 | 400 |

**Worked example.** (2, 53) → 4300 + 53 = 4353. (1, 399) → 6699. (1, 400) → **trap**, because the offset must be less than the limit.

**Paged segmentation** cuts each segment into pages and gets the good points of both.

### Demand paging and its cost

Steps of a page fault: trap → find a free frame → read the page from disk → fix the table → restart the instruction.

```mermaid
flowchart TD
  N0["Reference to a page not in RAM"] --> N1
  N1["Trap to the OS"] --> N2
  N2["Find a free frame or a victim"] --> N3
  N3["Read the page from disk"] --> N4
  N4["Update the table"] --> N5
  N5["Restart the instruction"]
```

**Worked example.** Memory 200 ns, page fault 8 ms, fault rate p. Effective time = (1 − p) × 200 + p × 8,000,000 ns. If 1 in 1000 faults, it is about 8200 ns: **about 40 times slower**. So faults must be very rare.

### Rows or columns first? Page faults, worked

```c
int a[8][64];                  // stored row by row
for (i...) for (j...) a[i][j]  // row order
for (j...) for (i...) a[i][j]  // column order
```

Let one page hold 64 integers, so each row fills a page. There are only 2 free frames.

- **Row order:** one fault for each row: **8** faults.
- **Column order:** each step goes to another page: 8 × 64 = **512** faults.

The same work, 64 times more faults. Go through arrays in the order in which they are stored.

**Fewest frames for a process** is set by the **instruction set**: all pages that one instruction may touch must fit.

**Thrashing** comes when **too many** programs run with too few frames each.

### Page replacement, worked three ways

Pages 7, 0, 1, 2, 0, 3, 0, 4, 2, 3 with 3 frames.

| | 7 | 0 | 1 | 2 | 0 | 3 | 0 | 4 | 2 | 3 | Faults |
|---|---|---|---|---|---|---|---|---|---|---|---|
| FIFO | F | F | F | F | | F | F | F | F | F | 9 |
| LRU | F | F | F | F | | F | | F | F | F | 8 |
| Optimal | F | F | F | F | | F | | F | | | 6 |

LRU is a good, practical guess at Optimal. True LRU is costly, so systems use the **clock (second chance)** method: a page used recently gets one more chance.

### Which page is best to throw out?

| Used lately | Changed | Class |
|---|---|---|
| 0 | 0 | Best to remove |
| 0 | 1 | Must be written to disk first |
| 1 | 0 | Probably needed soon |
| 1 | 1 | Worst: needed soon and must be written |

**Demand cleaning:** write a changed page only when it is chosen for removal. **Precleaning:** write changed pages in groups beforehand.

**Internal gap:** = a 37 KB process with 4 KB pages needs 10 pages, so 3 KB is wasted.

### Frame allocation, thrashing and memory-mapped files

**Equal** allocation gives everyone the same. **Proportional** gives by size: 62 free frames for processes of 10 and 127 pages gives about 4 and 57. **Global** replacement may take a frame from others; **local** may not.

```mermaid
flowchart TD
  N0["Too few frames"] --> N1
  N1["More page faults"] --> N2
  N2["CPU waits for the disk"] --> N3
  N3["OS adds more processes"] --> N0
```

**Working set:** the pages used in the last Δ steps. If the working sets of all processes together exceed the memory, pause one.

**Memory-mapped file:** a file appears as part of memory, so reading a variable reads the file. Two processes can share it.

## Examples

### Paging and segmentation addresses

Paging: divide by the page size. Segmentation: check the limit first, then add the base.

**1.** Segments 0, 1, 2 have bases 711, 1670, 2834 and limits 168, 719, 452. Find the physical address of segment 1, offset 944.

<details><summary>Show the working</summary>

- Is 944 less than the limit 719?
- **No. This is an addressing error (trap).**

</details>

**2.** Segments 0, 1, 2 have bases 6891, 7715, 7118 and limits 680, 548, 631. Find the physical address of segment 1, offset 623.

<details><summary>Show the working</summary>

- Is 623 less than the limit 548?
- **No. This is an addressing error (trap).**

</details>

**3.** Segments 0, 1, 2 have bases 7313, 2425, 6853 and limits 501, 165, 524. Find the physical address of segment 1, offset 200.

<details><summary>Show the working</summary>

- Is 200 less than the limit 165?
- **No. This is an addressing error (trap).**

</details>

**4.** The page size is 512 bytes. Page 3 is in frame 7. Change logical address 1782 to a physical address.

<details><summary>Show the working</summary>

- 1782 ÷ 512 = page 3, offset 246
- 7 × 512 + 246 = **3830**

</details>

**5.** Segments 0, 1, 2 have bases 8346, 3502, 1791 and limits 201, 496, 736. Find the physical address of segment 2, offset 116.

<details><summary>Show the working</summary>

- Is 116 less than the limit 736?
- Yes. 1791 + 116 = **1907**

</details>

**6.** Addresses have 24 bits and pages are 512 bytes. Each page table entry takes 2 bytes. How many pages are there, and how big is the page table?

<details><summary>Show the working</summary>

- Offset = 9 bits, so the page number has 24 − 9 = 15 bits
- Pages = 2¹⁵ = **32,768**
- Table = 32,768 × 2 = **64 KB**

</details>

**7.** The page size is 512 bytes. Page 1 is in frame 5. Change logical address 636 to a physical address.

<details><summary>Show the working</summary>

- 636 ÷ 512 = page 1, offset 124
- 5 × 512 + 124 = **2684**

</details>

**8.** The page size is 512 bytes. Page 3 is in frame 5. Change logical address 1632 to a physical address.

<details><summary>Show the working</summary>

- 1632 ÷ 512 = page 3, offset 96
- 5 × 512 + 96 = **2656**

</details>

**9.** Addresses have 16 bits and pages are 2048 bytes. Each page table entry takes 8 bytes. How many pages are there, and how big is the page table?

<details><summary>Show the working</summary>

- Offset = 11 bits, so the page number has 16 − 11 = 5 bits
- Pages = 2⁵ = **32**
- Table = 32 × 8 = **256 bytes**

</details>

**10.** Addresses have 32 bits and pages are 512 bytes. Each page table entry takes 4 bytes. How many pages are there, and how big is the page table?

<details><summary>Show the working</summary>

- Offset = 9 bits, so the page number has 32 − 9 = 23 bits
- Pages = 2²³ = **8,388,608**
- Table = 8,388,608 × 4 = **32 MB**

</details>

**11.** The page size is 256 bytes. Page 3 is in frame 13. Change logical address 884 to a physical address.

<details><summary>Show the working</summary>

- 884 ÷ 256 = page 3, offset 116
- 13 × 256 + 116 = **3444**

</details>

**12.** Segments 0, 1, 2 have bases 4563, 2625, 8103 and limits 745, 760, 746. Find the physical address of segment 1, offset 246.

<details><summary>Show the working</summary>

- Is 246 less than the limit 760?
- Yes. 2625 + 246 = **2871**

</details>

**13.** Addresses have 20 bits and pages are 4096 bytes. Each page table entry takes 2 bytes. How many pages are there, and how big is the page table?

<details><summary>Show the working</summary>

- Offset = 12 bits, so the page number has 20 − 12 = 8 bits
- Pages = 2⁸ = **256**
- Table = 256 × 2 = **512 bytes**

</details>

**14.** Segments 0, 1, 2 have bases 4578, 6876, 8044 and limits 889, 531, 364. Find the physical address of segment 2, offset 626.

<details><summary>Show the working</summary>

- Is 626 less than the limit 364?
- **No. This is an addressing error (trap).**

</details>

**15.** The page size is 4096 bytes. Page 3 is in frame 22. Change logical address 15672 to a physical address.

<details><summary>Show the working</summary>

- 15672 ÷ 4096 = page 3, offset 3384
- 22 × 4096 + 3384 = **93496**

</details>

**16.** Segments 0, 1, 2 have bases 6339, 1016, 1404 and limits 552, 834, 545. Find the physical address of segment 0, offset 175.

<details><summary>Show the working</summary>

- Is 175 less than the limit 552?
- Yes. 6339 + 175 = **6514**

</details>

**17.** Segments 0, 1, 2 have bases 6063, 8185, 3509 and limits 127, 876, 500. Find the physical address of segment 1, offset 764.

<details><summary>Show the working</summary>

- Is 764 less than the limit 876?
- Yes. 8185 + 764 = **8949**

</details>

**18.** The page size is 4096 bytes. Page 3 is in frame 15. Change logical address 12570 to a physical address.

<details><summary>Show the working</summary>

- 12570 ÷ 4096 = page 3, offset 282
- 15 × 4096 + 282 = **61722**

</details>

**19.** The page size is 256 bytes. Page 3 is in frame 4. Change logical address 839 to a physical address.

<details><summary>Show the working</summary>

- 839 ÷ 256 = page 3, offset 71
- 4 × 256 + 71 = **1095**

</details>

**20.** Segments 0, 1, 2 have bases 8335, 1047, 8279 and limits 559, 700, 301. Find the physical address of segment 2, offset 789.

<details><summary>Show the working</summary>

- Is 789 less than the limit 301?
- **No. This is an addressing error (trap).**

</details>

### FIFO page replacement

The page that came in first goes out first. A hit does not change the order.

**1.** There are 3 empty frames. The pages asked for are 4, 1, 4, 6, 0, 6, 0, 4, 3, 6, 0, 6. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 4 fault; 1 fault; 4 hit; 6 fault; 0 fault (out 4); 6 hit; 0 hit; 4 fault (out 1); 3 fault (out 6); 6 fault (out 0); 0 fault (out 4); 6 hit
- **8 faults**, 4 hits

</details>

**2.** There are 4 empty frames. The pages asked for are 6, 5, 2, 1, 4, 2, 0, 1, 6, 1, 4, 6. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 6 fault; 5 fault; 2 fault; 1 fault; 4 fault (out 6); 2 hit; 0 fault (out 5); 1 hit; 6 fault (out 2); 1 hit; 4 hit; 6 hit
- **7 faults**, 5 hits

</details>

**3.** There are 4 empty frames. The pages asked for are 6, 4, 1, 5, 0, 6, 2, 6, 5, 2, 6, 0. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 6 fault; 4 fault; 1 fault; 5 fault; 0 fault (out 6); 6 fault (out 4); 2 fault (out 1); 6 hit; 5 hit; 2 hit; 6 hit; 0 hit
- **7 faults**, 5 hits

</details>

**4.** There are 3 empty frames. The pages asked for are 3, 0, 6, 0, 6, 5, 4, 6, 5, 4, 3, 2. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 3 fault; 0 fault; 6 fault; 0 hit; 6 hit; 5 fault (out 3); 4 fault (out 0); 6 hit; 5 hit; 4 hit; 3 fault (out 6); 2 fault (out 5)
- **7 faults**, 5 hits

</details>

**5.** There are 3 empty frames. The pages asked for are 1, 3, 6, 3, 5, 0, 3, 0, 1, 5, 0, 6. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 1 fault; 3 fault; 6 fault; 3 hit; 5 fault (out 1); 0 fault (out 3); 3 fault (out 6); 0 hit; 1 fault (out 5); 5 fault (out 0); 0 fault (out 3); 6 fault (out 1)
- **10 faults**, 2 hits

</details>

**6.** There are 4 empty frames. The pages asked for are 5, 1, 0, 3, 4, 1, 5, 0, 6, 1, 2, 5. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 5 fault; 1 fault; 0 fault; 3 fault; 4 fault (out 5); 1 hit; 5 fault (out 1); 0 hit; 6 fault (out 0); 1 fault (out 3); 2 fault (out 4); 5 hit
- **9 faults**, 3 hits

</details>

**7.** There are 3 empty frames. The pages asked for are 1, 6, 2, 6, 3, 4, 0, 6, 3, 1, 4, 1. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 1 fault; 6 fault; 2 fault; 6 hit; 3 fault (out 1); 4 fault (out 6); 0 fault (out 2); 6 fault (out 3); 3 fault (out 4); 1 fault (out 0); 4 fault (out 6); 1 hit
- **10 faults**, 2 hits

</details>

**8.** There are 3 empty frames. The pages asked for are 5, 0, 5, 1, 3, 1, 5, 1, 0, 2, 1, 2. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 5 fault; 0 fault; 5 hit; 1 fault; 3 fault (out 5); 1 hit; 5 fault (out 0); 1 hit; 0 fault (out 1); 2 fault (out 3); 1 fault (out 5); 2 hit
- **8 faults**, 4 hits

</details>

**9.** There are 3 empty frames. The pages asked for are 4, 2, 5, 3, 4, 1, 6, 1, 6, 1, 2, 1. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 4 fault; 2 fault; 5 fault; 3 fault (out 4); 4 fault (out 2); 1 fault (out 5); 6 fault (out 3); 1 hit; 6 hit; 1 hit; 2 fault (out 4); 1 hit
- **8 faults**, 4 hits

</details>

**10.** There are 3 empty frames. The pages asked for are 3, 1, 5, 4, 3, 0, 4, 5, 4, 0, 6, 2. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 3 fault; 1 fault; 5 fault; 4 fault (out 3); 3 fault (out 1); 0 fault (out 5); 4 hit; 5 fault (out 4); 4 fault (out 3); 0 hit; 6 fault (out 0); 2 fault (out 5)
- **10 faults**, 2 hits

</details>

**11.** There are 3 empty frames. The pages asked for are 0, 2, 6, 0, 4, 0, 2, 1, 0, 2, 0, 5. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 0 fault; 2 fault; 6 fault; 0 hit; 4 fault (out 0); 0 fault (out 2); 2 fault (out 6); 1 fault (out 4); 0 hit; 2 hit; 0 hit; 5 fault (out 0)
- **8 faults**, 4 hits

</details>

**12.** There are 3 empty frames. The pages asked for are 3, 5, 1, 4, 2, 5, 1, 3, 2, 3, 1, 0. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 3 fault; 5 fault; 1 fault; 4 fault (out 3); 2 fault (out 5); 5 fault (out 1); 1 fault (out 4); 3 fault (out 2); 2 fault (out 5); 3 hit; 1 hit; 0 fault (out 1)
- **10 faults**, 2 hits

</details>

**13.** There are 4 empty frames. The pages asked for are 3, 5, 2, 4, 2, 5, 0, 5, 1, 0, 2, 1. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 3 fault; 5 fault; 2 fault; 4 fault; 2 hit; 5 hit; 0 fault (out 3); 5 hit; 1 fault (out 5); 0 hit; 2 hit; 1 hit
- **6 faults**, 6 hits

</details>

**14.** There are 3 empty frames. The pages asked for are 6, 4, 1, 3, 6, 4, 3, 4, 2, 0, 1, 4. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 6 fault; 4 fault; 1 fault; 3 fault (out 6); 6 fault (out 4); 4 fault (out 1); 3 hit; 4 hit; 2 fault (out 3); 0 fault (out 6); 1 fault (out 4); 4 fault (out 2)
- **10 faults**, 2 hits

</details>

**15.** There are 3 empty frames. The pages asked for are 6, 2, 1, 5, 1, 4, 0, 4, 1, 4, 5, 4. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 6 fault; 2 fault; 1 fault; 5 fault (out 6); 1 hit; 4 fault (out 2); 0 fault (out 1); 4 hit; 1 fault (out 5); 4 hit; 5 fault (out 4); 4 fault (out 0)
- **9 faults**, 3 hits

</details>

**16.** There are 3 empty frames. The pages asked for are 2, 0, 6, 1, 6, 3, 1, 0, 6, 0, 4, 0. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 2 fault; 0 fault; 6 fault; 1 fault (out 2); 6 hit; 3 fault (out 0); 1 hit; 0 fault (out 6); 6 fault (out 1); 0 hit; 4 fault (out 3); 0 hit
- **8 faults**, 4 hits

</details>

**17.** There are 3 empty frames. The pages asked for are 1, 2, 5, 6, 3, 4, 6, 0, 1, 2, 3, 2. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 1 fault; 2 fault; 5 fault; 6 fault (out 1); 3 fault (out 2); 4 fault (out 5); 6 hit; 0 fault (out 6); 1 fault (out 3); 2 fault (out 4); 3 fault (out 0); 2 hit
- **10 faults**, 2 hits

</details>

**18.** There are 3 empty frames. The pages asked for are 2, 5, 3, 0, 4, 5, 6, 5, 2, 5, 4, 5. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 2 fault; 5 fault; 3 fault; 0 fault (out 2); 4 fault (out 5); 5 fault (out 3); 6 fault (out 0); 5 hit; 2 fault (out 4); 5 hit; 4 fault (out 5); 5 fault (out 6)
- **10 faults**, 2 hits

</details>

**19.** There are 4 empty frames. The pages asked for are 3, 2, 5, 4, 2, 3, 2, 4, 5, 3, 1, 5. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 3 fault; 2 fault; 5 fault; 4 fault; 2 hit; 3 hit; 2 hit; 4 hit; 5 hit; 3 hit; 1 fault (out 3); 5 hit
- **5 faults**, 7 hits

</details>

**20.** There are 4 empty frames. The pages asked for are 5, 2, 6, 0, 1, 3, 0, 4, 1, 5, 4, 0. How many page faults happen with FIFO?

<details><summary>Show the working</summary>

- 5 fault; 2 fault; 6 fault; 0 fault; 1 fault (out 5); 3 fault (out 2); 0 hit; 4 fault (out 6); 1 hit; 5 fault (out 0); 4 hit; 0 fault (out 1)
- **9 faults**, 3 hits

</details>

### LRU page replacement

The page not used for the longest time goes out. A hit makes a page fresh again.

**1.** There are 4 empty frames. The pages asked for are 0, 4, 1, 4, 0, 6, 5, 4, 2, 6, 3, 6. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 0 fault; 4 fault; 1 fault; 4 hit; 0 hit; 6 fault; 5 fault (out 1); 4 hit; 2 fault (out 0); 6 hit; 3 fault (out 5); 6 hit
- **7 faults**, 5 hits

</details>

**2.** There are 3 empty frames. The pages asked for are 1, 3, 2, 5, 6, 4, 6, 4, 6, 2, 1, 2. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 1 fault; 3 fault; 2 fault; 5 fault (out 1); 6 fault (out 3); 4 fault (out 2); 6 hit; 4 hit; 6 hit; 2 fault (out 5); 1 fault (out 4); 2 hit
- **8 faults**, 4 hits

</details>

**3.** There are 3 empty frames. The pages asked for are 4, 3, 0, 5, 2, 3, 1, 3, 5, 6, 5, 4. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 4 fault; 3 fault; 0 fault; 5 fault (out 4); 2 fault (out 3); 3 fault (out 0); 1 fault (out 5); 3 hit; 5 fault (out 2); 6 fault (out 1); 5 hit; 4 fault (out 3)
- **10 faults**, 2 hits

</details>

**4.** There are 4 empty frames. The pages asked for are 1, 4, 0, 1, 6, 3, 2, 1, 6, 5, 3, 0. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 1 fault; 4 fault; 0 fault; 1 hit; 6 fault; 3 fault (out 4); 2 fault (out 0); 1 hit; 6 hit; 5 fault (out 3); 3 fault (out 2); 0 fault (out 1)
- **9 faults**, 3 hits

</details>

**5.** There are 3 empty frames. The pages asked for are 1, 3, 5, 4, 3, 4, 2, 0, 1, 2, 5, 6. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 1 fault; 3 fault; 5 fault; 4 fault (out 1); 3 hit; 4 hit; 2 fault (out 5); 0 fault (out 3); 1 fault (out 4); 2 hit; 5 fault (out 0); 6 fault (out 1)
- **9 faults**, 3 hits

</details>

**6.** There are 3 empty frames. The pages asked for are 2, 5, 2, 0, 5, 2, 0, 2, 5, 6, 2, 4. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 2 fault; 5 fault; 2 hit; 0 fault; 5 hit; 2 hit; 0 hit; 2 hit; 5 hit; 6 fault (out 0); 2 hit; 4 fault (out 5)
- **5 faults**, 7 hits

</details>

**7.** There are 3 empty frames. The pages asked for are 3, 4, 3, 1, 4, 0, 5, 6, 4, 0, 2, 1. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 3 fault; 4 fault; 3 hit; 1 fault; 4 hit; 0 fault (out 3); 5 fault (out 1); 6 fault (out 4); 4 fault (out 0); 0 fault (out 5); 2 fault (out 6); 1 fault (out 4)
- **10 faults**, 2 hits

</details>

**8.** There are 3 empty frames. The pages asked for are 5, 3, 4, 0, 6, 0, 1, 0, 5, 2, 4, 5. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 5 fault; 3 fault; 4 fault; 0 fault (out 5); 6 fault (out 3); 0 hit; 1 fault (out 4); 0 hit; 5 fault (out 6); 2 fault (out 1); 4 fault (out 0); 5 hit
- **9 faults**, 3 hits

</details>

**9.** There are 4 empty frames. The pages asked for are 4, 6, 5, 3, 6, 1, 4, 1, 6, 3, 1, 0. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 4 fault; 6 fault; 5 fault; 3 fault; 6 hit; 1 fault (out 4); 4 fault (out 5); 1 hit; 6 hit; 3 hit; 1 hit; 0 fault (out 4)
- **7 faults**, 5 hits

</details>

**10.** There are 3 empty frames. The pages asked for are 3, 1, 2, 6, 1, 4, 3, 1, 3, 1, 2, 0. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 3 fault; 1 fault; 2 fault; 6 fault (out 3); 1 hit; 4 fault (out 2); 3 fault (out 6); 1 hit; 3 hit; 1 hit; 2 fault (out 4); 0 fault (out 3)
- **8 faults**, 4 hits

</details>

**11.** There are 4 empty frames. The pages asked for are 6, 4, 5, 3, 6, 0, 1, 4, 0, 4, 2, 1. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 6 fault; 4 fault; 5 fault; 3 fault; 6 hit; 0 fault (out 4); 1 fault (out 5); 4 fault (out 3); 0 hit; 4 hit; 2 fault (out 6); 1 hit
- **8 faults**, 4 hits

</details>

**12.** There are 4 empty frames. The pages asked for are 2, 1, 3, 0, 1, 0, 2, 3, 1, 2, 0, 4. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 2 fault; 1 fault; 3 fault; 0 fault; 1 hit; 0 hit; 2 hit; 3 hit; 1 hit; 2 hit; 0 hit; 4 fault (out 3)
- **5 faults**, 7 hits

</details>

**13.** There are 3 empty frames. The pages asked for are 0, 1, 2, 6, 0, 4, 1, 2, 1, 0, 2, 4. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 0 fault; 1 fault; 2 fault; 6 fault (out 0); 0 fault (out 1); 4 fault (out 2); 1 fault (out 6); 2 fault (out 0); 1 hit; 0 fault (out 4); 2 hit; 4 fault (out 1)
- **10 faults**, 2 hits

</details>

**14.** There are 3 empty frames. The pages asked for are 5, 0, 6, 1, 0, 1, 4, 6, 2, 5, 0, 6. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 5 fault; 0 fault; 6 fault; 1 fault (out 5); 0 hit; 1 hit; 4 fault (out 6); 6 fault (out 0); 2 fault (out 1); 5 fault (out 4); 0 fault (out 6); 6 fault (out 2)
- **10 faults**, 2 hits

</details>

**15.** There are 3 empty frames. The pages asked for are 4, 0, 5, 1, 0, 2, 5, 1, 5, 6, 4, 5. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 4 fault; 0 fault; 5 fault; 1 fault (out 4); 0 hit; 2 fault (out 5); 5 fault (out 1); 1 fault (out 0); 5 hit; 6 fault (out 2); 4 fault (out 1); 5 hit
- **9 faults**, 3 hits

</details>

**16.** There are 3 empty frames. The pages asked for are 5, 3, 0, 3, 4, 6, 3, 4, 2, 4, 2, 0. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 5 fault; 3 fault; 0 fault; 3 hit; 4 fault (out 5); 6 fault (out 0); 3 hit; 4 hit; 2 fault (out 6); 4 hit; 2 hit; 0 fault (out 3)
- **7 faults**, 5 hits

</details>

**17.** There are 3 empty frames. The pages asked for are 6, 4, 2, 4, 0, 1, 2, 0, 4, 5, 0, 2. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 6 fault; 4 fault; 2 fault; 4 hit; 0 fault (out 6); 1 fault (out 2); 2 fault (out 4); 0 hit; 4 fault (out 1); 5 fault (out 2); 0 hit; 2 fault (out 4)
- **9 faults**, 3 hits

</details>

**18.** There are 4 empty frames. The pages asked for are 0, 4, 6, 1, 3, 1, 3, 4, 1, 0, 4, 1. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 0 fault; 4 fault; 6 fault; 1 fault; 3 fault (out 0); 1 hit; 3 hit; 4 hit; 1 hit; 0 fault (out 6); 4 hit; 1 hit
- **6 faults**, 6 hits

</details>

**19.** There are 4 empty frames. The pages asked for are 0, 2, 5, 6, 4, 3, 4, 0, 5, 1, 2, 1. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 0 fault; 2 fault; 5 fault; 6 fault; 4 fault (out 0); 3 fault (out 2); 4 hit; 0 fault (out 5); 5 fault (out 6); 1 fault (out 3); 2 fault (out 4); 1 hit
- **10 faults**, 2 hits

</details>

**20.** There are 4 empty frames. The pages asked for are 4, 0, 4, 5, 6, 1, 5, 3, 4, 6, 5, 2. How many page faults happen with LRU?

<details><summary>Show the working</summary>

- 4 fault; 0 fault; 4 hit; 5 fault; 6 fault; 1 fault (out 0); 5 hit; 3 fault (out 4); 4 fault (out 6); 6 fault (out 1); 5 hit; 2 fault (out 3)
- **9 faults**, 3 hits

</details>

### Optimal page replacement

The page that will not be needed for the longest time goes out.

**1.** There are 3 empty frames. The pages asked for are 3, 6, 0, 3, 0, 6, 2, 0, 4, 2, 5, 0. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 3 fault; 6 fault; 0 fault; 3 hit; 0 hit; 6 hit; 2 fault (out 3); 0 hit; 4 fault (out 6); 2 hit; 5 fault (out 2); 0 hit
- **6 faults**, 6 hits

</details>

**2.** There are 3 empty frames. The pages asked for are 5, 1, 2, 3, 6, 4, 2, 1, 3, 6, 1, 0. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 5 fault; 1 fault; 2 fault; 3 fault (out 5); 6 fault (out 3); 4 fault (out 6); 2 hit; 1 hit; 3 fault (out 2); 6 fault (out 4); 1 hit; 0 fault (out 1)
- **9 faults**, 3 hits

</details>

**3.** There are 4 empty frames. The pages asked for are 3, 1, 4, 0, 2, 1, 4, 6, 5, 6, 5, 1. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 3 fault; 1 fault; 4 fault; 0 fault; 2 fault (out 3); 1 hit; 4 hit; 6 fault (out 4); 5 fault (out 0); 6 hit; 5 hit; 1 hit
- **7 faults**, 5 hits

</details>

**4.** There are 3 empty frames. The pages asked for are 2, 6, 3, 1, 2, 4, 5, 6, 1, 6, 0, 4. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 2 fault; 6 fault; 3 fault; 1 fault (out 3); 2 hit; 4 fault (out 2); 5 fault (out 4); 6 hit; 1 hit; 6 hit; 0 fault (out 6); 4 fault (out 1)
- **8 faults**, 4 hits

</details>

**5.** There are 3 empty frames. The pages asked for are 0, 4, 5, 1, 4, 2, 5, 0, 5, 2, 5, 4. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 0 fault; 4 fault; 5 fault; 1 fault (out 0); 4 hit; 2 fault (out 1); 5 hit; 0 fault (out 4); 5 hit; 2 hit; 5 hit; 4 fault (out 5)
- **7 faults**, 5 hits

</details>

**6.** There are 3 empty frames. The pages asked for are 6, 2, 5, 0, 4, 6, 0, 4, 1, 5, 0, 1. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 6 fault; 2 fault; 5 fault; 0 fault (out 2); 4 fault (out 5); 6 hit; 0 hit; 4 hit; 1 fault (out 6); 5 fault (out 4); 0 hit; 1 hit
- **7 faults**, 5 hits

</details>

**7.** There are 3 empty frames. The pages asked for are 4, 3, 4, 5, 4, 6, 4, 6, 5, 2, 4, 3. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 4 fault; 3 fault; 4 hit; 5 fault; 4 hit; 6 fault (out 3); 4 hit; 6 hit; 5 hit; 2 fault (out 5); 4 hit; 3 fault (out 4)
- **6 faults**, 6 hits

</details>

**8.** There are 4 empty frames. The pages asked for are 3, 5, 4, 6, 0, 5, 1, 4, 5, 1, 4, 6. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 3 fault; 5 fault; 4 fault; 6 fault; 0 fault (out 3); 5 hit; 1 fault (out 0); 4 hit; 5 hit; 1 hit; 4 hit; 6 hit
- **6 faults**, 6 hits

</details>

**9.** There are 4 empty frames. The pages asked for are 5, 0, 1, 3, 5, 2, 5, 3, 0, 4, 5, 1. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 5 fault; 0 fault; 1 fault; 3 fault; 5 hit; 2 fault (out 1); 5 hit; 3 hit; 0 hit; 4 fault (out 0); 5 hit; 1 fault (out 5)
- **7 faults**, 5 hits

</details>

**10.** There are 4 empty frames. The pages asked for are 2, 4, 0, 2, 0, 3, 1, 6, 4, 0, 4, 2. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 2 fault; 4 fault; 0 fault; 2 hit; 0 hit; 3 fault; 1 fault (out 3); 6 fault (out 1); 4 hit; 0 hit; 4 hit; 2 hit
- **6 faults**, 6 hits

</details>

**11.** There are 4 empty frames. The pages asked for are 5, 2, 0, 6, 4, 6, 4, 5, 0, 6, 0, 5. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 5 fault; 2 fault; 0 fault; 6 fault; 4 fault (out 2); 6 hit; 4 hit; 5 hit; 0 hit; 6 hit; 0 hit; 5 hit
- **5 faults**, 7 hits

</details>

**12.** There are 3 empty frames. The pages asked for are 4, 1, 4, 2, 1, 5, 2, 5, 4, 6, 3, 0. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 4 fault; 1 fault; 4 hit; 2 fault; 1 hit; 5 fault (out 1); 2 hit; 5 hit; 4 hit; 6 fault (out 4); 3 fault (out 2); 0 fault (out 5)
- **7 faults**, 5 hits

</details>

**13.** There are 3 empty frames. The pages asked for are 6, 4, 5, 4, 6, 0, 6, 3, 4, 0, 4, 1. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 6 fault; 4 fault; 5 fault; 4 hit; 6 hit; 0 fault (out 5); 6 hit; 3 fault (out 6); 4 hit; 0 hit; 4 hit; 1 fault (out 4)
- **6 faults**, 6 hits

</details>

**14.** There are 4 empty frames. The pages asked for are 1, 4, 2, 3, 4, 6, 1, 3, 6, 3, 6, 1. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 1 fault; 4 fault; 2 fault; 3 fault; 4 hit; 6 fault (out 4); 1 hit; 3 hit; 6 hit; 3 hit; 6 hit; 1 hit
- **5 faults**, 7 hits

</details>

**15.** There are 3 empty frames. The pages asked for are 1, 6, 5, 2, 4, 5, 2, 3, 0, 4, 0, 6. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 1 fault; 6 fault; 5 fault; 2 fault (out 1); 4 fault (out 6); 5 hit; 2 hit; 3 fault (out 5); 0 fault (out 2); 4 hit; 0 hit; 6 fault (out 4)
- **8 faults**, 4 hits

</details>

**16.** There are 3 empty frames. The pages asked for are 0, 6, 0, 4, 5, 0, 2, 6, 1, 2, 3, 1. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 0 fault; 6 fault; 0 hit; 4 fault; 5 fault (out 4); 0 hit; 2 fault (out 0); 6 hit; 1 fault (out 6); 2 hit; 3 fault (out 5); 1 hit
- **7 faults**, 5 hits

</details>

**17.** There are 3 empty frames. The pages asked for are 2, 4, 1, 6, 1, 3, 4, 6, 2, 6, 1, 5. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 2 fault; 4 fault; 1 fault; 6 fault (out 2); 1 hit; 3 fault (out 1); 4 hit; 6 hit; 2 fault (out 4); 6 hit; 1 fault (out 6); 5 fault (out 3)
- **8 faults**, 4 hits

</details>

**18.** There are 3 empty frames. The pages asked for are 4, 1, 5, 3, 1, 3, 2, 0, 4, 1, 2, 3. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 4 fault; 1 fault; 5 fault; 3 fault (out 5); 1 hit; 3 hit; 2 fault (out 3); 0 fault (out 2); 4 hit; 1 hit; 2 fault (out 4); 3 fault (out 1)
- **8 faults**, 4 hits

</details>

**19.** There are 3 empty frames. The pages asked for are 1, 3, 2, 1, 6, 2, 5, 2, 5, 6, 2, 1. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 1 fault; 3 fault; 2 fault; 1 hit; 6 fault (out 3); 2 hit; 5 fault (out 1); 2 hit; 5 hit; 6 hit; 2 hit; 1 fault (out 2)
- **6 faults**, 6 hits

</details>

**20.** There are 3 empty frames. The pages asked for are 5, 1, 3, 1, 2, 6, 3, 2, 4, 5, 1, 6. How many page faults happen with Optimal?

<details><summary>Show the working</summary>

- 5 fault; 1 fault; 3 fault; 1 hit; 2 fault (out 1); 6 fault (out 5); 3 hit; 2 hit; 4 fault (out 3); 5 fault (out 2); 1 fault (out 4); 6 hit
- **8 faults**, 4 hits

</details>

### Effective access time

Average of the two cases, each multiplied by how often it happens.

**1.** The TLB takes 10 ns and is right 98% of the time. Memory takes 200 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 10 + 200 = 210 ns
- TLB miss: 10 + 200 + 200 = 410 ns
- 0.98 × 210 + 0.02 × 410 = **214 ns**

</details>

**2.** The TLB takes 20 ns and is right 90% of the time. Memory takes 100 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 20 + 100 = 120 ns
- TLB miss: 20 + 100 + 100 = 220 ns
- 0.9 × 120 + 0.1 × 220 = **130 ns**

</details>

**3.** The TLB takes 20 ns and is right 98% of the time. Memory takes 100 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 20 + 100 = 120 ns
- TLB miss: 20 + 100 + 100 = 220 ns
- 0.98 × 120 + 0.02 × 220 = **122 ns**

</details>

**4.** The TLB takes 10 ns and is right 80% of the time. Memory takes 150 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 10 + 150 = 160 ns
- TLB miss: 10 + 150 + 150 = 310 ns
- 0.8 × 160 + 0.2 × 310 = **190 ns**

</details>

**5.** Memory takes 100 ns and a page fault takes 10 ms. One access in 5,000 faults. Find the effective access time.

<details><summary>Show the working</summary>

- Fault rate p = 0.0002, and 10 ms = 10,000,000 ns
- (1 − p) × 100 + p × 10,000,000
- **2,100 ns**

</details>

**6.** Memory takes 200 ns and a page fault takes 10 ms. One access in 2,000 faults. Find the effective access time.

<details><summary>Show the working</summary>

- Fault rate p = 0.0005, and 10 ms = 10,000,000 ns
- (1 − p) × 200 + p × 10,000,000
- **5,199.9 ns**

</details>

**7.** Memory takes 200 ns and a page fault takes 5 ms. One access in 1,000 faults. Find the effective access time.

<details><summary>Show the working</summary>

- Fault rate p = 0.001, and 5 ms = 5,000,000 ns
- (1 − p) × 200 + p × 5,000,000
- **5,199.8 ns**

</details>

**8.** The TLB takes 10 ns and is right 90% of the time. Memory takes 100 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 10 + 100 = 110 ns
- TLB miss: 10 + 100 + 100 = 210 ns
- 0.9 × 110 + 0.1 × 210 = **120 ns**

</details>

**9.** The TLB takes 10 ns and is right 85% of the time. Memory takes 150 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 10 + 150 = 160 ns
- TLB miss: 10 + 150 + 150 = 310 ns
- 0.85 × 160 + 0.15 × 310 = **182.5 ns**

</details>

**10.** Memory takes 100 ns and a page fault takes 5 ms. One access in 100,000 faults. Find the effective access time.

<details><summary>Show the working</summary>

- Fault rate p = 0.00001, and 5 ms = 5,000,000 ns
- (1 − p) × 100 + p × 5,000,000
- **150 ns**

</details>

**11.** The TLB takes 20 ns and is right 80% of the time. Memory takes 100 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 20 + 100 = 120 ns
- TLB miss: 20 + 100 + 100 = 220 ns
- 0.8 × 120 + 0.2 × 220 = **140 ns**

</details>

**12.** The TLB takes 10 ns and is right 95% of the time. Memory takes 200 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 10 + 200 = 210 ns
- TLB miss: 10 + 200 + 200 = 410 ns
- 0.95 × 210 + 0.05 × 410 = **220 ns**

</details>

**13.** Memory takes 200 ns and a page fault takes 8 ms. One access in 2,000 faults. Find the effective access time.

<details><summary>Show the working</summary>

- Fault rate p = 0.0005, and 8 ms = 8,000,000 ns
- (1 − p) × 200 + p × 8,000,000
- **4,199.9 ns**

</details>

**14.** Memory takes 100 ns and a page fault takes 8 ms. One access in 10,000 faults. Find the effective access time.

<details><summary>Show the working</summary>

- Fault rate p = 0.0001, and 8 ms = 8,000,000 ns
- (1 − p) × 100 + p × 8,000,000
- **900 ns**

</details>

**15.** The TLB takes 5 ns and is right 95% of the time. Memory takes 100 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 5 + 100 = 105 ns
- TLB miss: 5 + 100 + 100 = 205 ns
- 0.95 × 105 + 0.05 × 205 = **110 ns**

</details>

**16.** The TLB takes 20 ns and is right 80% of the time. Memory takes 150 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 20 + 150 = 170 ns
- TLB miss: 20 + 150 + 150 = 320 ns
- 0.8 × 170 + 0.2 × 320 = **200 ns**

</details>

**17.** Memory takes 200 ns and a page fault takes 8 ms. One access in 10,000 faults. Find the effective access time.

<details><summary>Show the working</summary>

- Fault rate p = 0.0001, and 8 ms = 8,000,000 ns
- (1 − p) × 200 + p × 8,000,000
- **1,000 ns**

</details>

**18.** The TLB takes 20 ns and is right 90% of the time. Memory takes 150 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 20 + 150 = 170 ns
- TLB miss: 20 + 150 + 150 = 320 ns
- 0.9 × 170 + 0.1 × 320 = **185 ns**

</details>

**19.** Memory takes 100 ns and a page fault takes 5 ms. One access in 5,000 faults. Find the effective access time.

<details><summary>Show the working</summary>

- Fault rate p = 0.0002, and 5 ms = 5,000,000 ns
- (1 − p) × 100 + p × 5,000,000
- **1,100 ns**

</details>

**20.** The TLB takes 5 ns and is right 80% of the time. Memory takes 200 ns. The page table is in memory (one level). Find the effective access time.

<details><summary>Show the working</summary>

- TLB hit: 5 + 200 = 205 ns
- TLB miss: 5 + 200 + 200 = 405 ns
- 0.8 × 205 + 0.2 × 405 = **245 ns**

</details>

### First fit, best fit and worst fit

After each step, write the new size of the hole. The rest of a hole can be used again.

**1.** Free holes are 450, 200, 350, 300, 500 KB, in this order. Place processes of 460, 400, 160, 360 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 460 KB goes in hole 5 (500 KB), 40 KB left
- 400 KB goes in hole 1 (450 KB), 50 KB left
- 160 KB goes in hole 3 (350 KB), 190 KB left
- 360 KB does not fit anywhere and must wait
- **Some process has to wait**. Holes now: 50, 200, 190, 300, 40 KB

</details>

**2.** Free holes are 350, 150, 250, 550, 200 KB, in this order. Place processes of 487, 312, 227, 280 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 487 KB goes in hole 4 (550 KB), 63 KB left
- 312 KB goes in hole 1 (350 KB), 38 KB left
- 227 KB goes in hole 3 (250 KB), 23 KB left
- 280 KB does not fit anywhere and must wait
- **Some process has to wait**. Holes now: 38, 150, 23, 63, 200 KB

</details>

**3.** Free holes are 150, 550, 450, 250, 200 KB, in this order. Place processes of 472, 267, 160, 427 KB with best fit.

<details><summary>Show the working</summary>

- Take the smallest hole that is big enough.
- 472 KB goes in hole 2 (550 KB), 78 KB left
- 267 KB goes in hole 3 (450 KB), 183 KB left
- 160 KB goes in hole 3 (183 KB), 23 KB left
- 427 KB does not fit anywhere and must wait
- **Some process has to wait**. Holes now: 150, 78, 23, 250, 200 KB

</details>

**4.** Free holes are 400, 450, 500, 600, 200 KB, in this order. Place processes of 452, 167, 267, 412 KB with best fit.

<details><summary>Show the working</summary>

- Take the smallest hole that is big enough.
- 452 KB goes in hole 3 (500 KB), 48 KB left
- 167 KB goes in hole 5 (200 KB), 33 KB left
- 267 KB goes in hole 1 (400 KB), 133 KB left
- 412 KB goes in hole 2 (450 KB), 38 KB left
- **All are placed**. Holes now: 133, 38, 48, 600, 33 KB

</details>

**5.** Free holes are 500, 650, 400, 250, 550 KB, in this order. Place processes of 460, 232, 180, 327 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 460 KB goes in hole 2 (650 KB), 190 KB left
- 232 KB goes in hole 5 (550 KB), 318 KB left
- 180 KB goes in hole 1 (500 KB), 320 KB left
- 327 KB goes in hole 3 (400 KB), 73 KB left
- **All are placed**. Holes now: 320, 190, 73, 250, 318 KB

</details>

**6.** Free holes are 500, 300, 550, 350, 250 KB, in this order. Place processes of 120, 267, 387, 200 KB with best fit.

<details><summary>Show the working</summary>

- Take the smallest hole that is big enough.
- 120 KB goes in hole 5 (250 KB), 130 KB left
- 267 KB goes in hole 2 (300 KB), 33 KB left
- 387 KB goes in hole 1 (500 KB), 113 KB left
- 200 KB goes in hole 4 (350 KB), 150 KB left
- **All are placed**. Holes now: 113, 33, 550, 150, 130 KB

</details>

**7.** Free holes are 150, 650, 250, 450, 100 KB, in this order. Place processes of 107, 427, 332, 340 KB with best fit.

<details><summary>Show the working</summary>

- Take the smallest hole that is big enough.
- 107 KB goes in hole 1 (150 KB), 43 KB left
- 427 KB goes in hole 4 (450 KB), 23 KB left
- 332 KB goes in hole 2 (650 KB), 318 KB left
- 340 KB does not fit anywhere and must wait
- **Some process has to wait**. Holes now: 43, 318, 250, 23, 100 KB

</details>

**8.** Free holes are 650, 300, 450, 550, 400 KB, in this order. Place processes of 367, 200, 327, 140 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 367 KB goes in hole 1 (650 KB), 283 KB left
- 200 KB goes in hole 4 (550 KB), 350 KB left
- 327 KB goes in hole 3 (450 KB), 123 KB left
- 140 KB goes in hole 5 (400 KB), 260 KB left
- **All are placed**. Holes now: 283, 300, 123, 350, 260 KB

</details>

**9.** Free holes are 150, 350, 400, 600, 450 KB, in this order. Place processes of 112, 340, 480, 172 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 112 KB goes in hole 4 (600 KB), 488 KB left
- 340 KB goes in hole 4 (488 KB), 148 KB left
- 480 KB does not fit anywhere and must wait
- 172 KB goes in hole 5 (450 KB), 278 KB left
- **Some process has to wait**. Holes now: 150, 350, 400, 148, 278 KB

</details>

**10.** Free holes are 250, 550, 200, 350, 150 KB, in this order. Place processes of 267, 172, 200, 167 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 267 KB goes in hole 2 (550 KB), 283 KB left
- 172 KB goes in hole 4 (350 KB), 178 KB left
- 200 KB goes in hole 2 (283 KB), 83 KB left
- 167 KB goes in hole 1 (250 KB), 83 KB left
- **All are placed**. Holes now: 83, 83, 200, 178, 150 KB

</details>

**11.** Free holes are 350, 300, 400, 150, 200 KB, in this order. Place processes of 120, 260, 340, 392 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 120 KB goes in hole 3 (400 KB), 280 KB left
- 260 KB goes in hole 1 (350 KB), 90 KB left
- 340 KB does not fit anywhere and must wait
- 392 KB does not fit anywhere and must wait
- **Some process has to wait**. Holes now: 90, 300, 280, 150, 200 KB

</details>

**12.** Free holes are 400, 250, 100, 650, 500 KB, in this order. Place processes of 327, 420, 452, 152 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 327 KB goes in hole 4 (650 KB), 323 KB left
- 420 KB goes in hole 5 (500 KB), 80 KB left
- 452 KB does not fit anywhere and must wait
- 152 KB goes in hole 1 (400 KB), 248 KB left
- **Some process has to wait**. Holes now: 248, 250, 100, 323, 80 KB

</details>

**13.** Free holes are 250, 350, 550, 200, 450 KB, in this order. Place processes of 452, 267, 212, 387 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 452 KB goes in hole 3 (550 KB), 98 KB left
- 267 KB goes in hole 5 (450 KB), 183 KB left
- 212 KB goes in hole 2 (350 KB), 138 KB left
- 387 KB does not fit anywhere and must wait
- **Some process has to wait**. Holes now: 250, 138, 98, 200, 183 KB

</details>

**14.** Free holes are 400, 550, 250, 100, 500 KB, in this order. Place processes of 292, 492, 332, 467 KB with first fit.

<details><summary>Show the working</summary>

- Take the first hole that is big enough, always starting from the front.
- 292 KB goes in hole 1 (400 KB), 108 KB left
- 492 KB goes in hole 2 (550 KB), 58 KB left
- 332 KB goes in hole 5 (500 KB), 168 KB left
- 467 KB does not fit anywhere and must wait
- **Some process has to wait**. Holes now: 108, 58, 250, 100, 168 KB

</details>

**15.** Free holes are 600, 550, 300, 200, 400 KB, in this order. Place processes of 427, 392, 140, 307 KB with best fit.

<details><summary>Show the working</summary>

- Take the smallest hole that is big enough.
- 427 KB goes in hole 2 (550 KB), 123 KB left
- 392 KB goes in hole 5 (400 KB), 8 KB left
- 140 KB goes in hole 4 (200 KB), 60 KB left
- 307 KB goes in hole 1 (600 KB), 293 KB left
- **All are placed**. Holes now: 293, 123, 300, 60, 8 KB

</details>

**16.** Free holes are 200, 600, 400, 500, 150 KB, in this order. Place processes of 192, 112, 212, 332 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 192 KB goes in hole 2 (600 KB), 408 KB left
- 112 KB goes in hole 4 (500 KB), 388 KB left
- 212 KB goes in hole 2 (408 KB), 196 KB left
- 332 KB goes in hole 3 (400 KB), 68 KB left
- **All are placed**. Holes now: 200, 196, 68, 388, 150 KB

</details>

**17.** Free holes are 650, 550, 450, 100, 250 KB, in this order. Place processes of 307, 147, 112, 460 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 307 KB goes in hole 1 (650 KB), 343 KB left
- 147 KB goes in hole 2 (550 KB), 403 KB left
- 112 KB goes in hole 3 (450 KB), 338 KB left
- 460 KB does not fit anywhere and must wait
- **Some process has to wait**. Holes now: 343, 403, 338, 100, 250 KB

</details>

**18.** Free holes are 550, 250, 100, 600, 500 KB, in this order. Place processes of 427, 107, 460, 140 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 427 KB goes in hole 4 (600 KB), 173 KB left
- 107 KB goes in hole 1 (550 KB), 443 KB left
- 460 KB goes in hole 5 (500 KB), 40 KB left
- 140 KB goes in hole 1 (443 KB), 303 KB left
- **All are placed**. Holes now: 303, 250, 100, 173, 40 KB

</details>

**19.** Free holes are 650, 200, 250, 600, 150 KB, in this order. Place processes of 387, 380, 287, 480 KB with first fit.

<details><summary>Show the working</summary>

- Take the first hole that is big enough, always starting from the front.
- 387 KB goes in hole 1 (650 KB), 263 KB left
- 380 KB goes in hole 4 (600 KB), 220 KB left
- 287 KB does not fit anywhere and must wait
- 480 KB does not fit anywhere and must wait
- **Some process has to wait**. Holes now: 263, 200, 250, 220, 150 KB

</details>

**20.** Free holes are 150, 600, 550, 400, 250 KB, in this order. Place processes of 432, 252, 400, 267 KB with worst fit.

<details><summary>Show the working</summary>

- Take the largest hole.
- 432 KB goes in hole 2 (600 KB), 168 KB left
- 252 KB goes in hole 3 (550 KB), 298 KB left
- 400 KB goes in hole 4 (400 KB), 0 KB left
- 267 KB goes in hole 3 (298 KB), 31 KB left
- **All are placed**. Holes now: 150, 168, 31, 0, 250 KB

</details>

## Remember

### Logical and physical addresses

**Start here.** Each program believes that it owns memory from 0. The *memory management unit* changes each logical address into a physical one while the program runs.

The simplest way uses two registers: if address < **limit**, physical = address + **base**. If not, trap.

### Contiguous allocation

| Fragmentation | Where the waste is | In |
|---|---|---|
| Internal | Inside a given block | Fixed partitions, paging |
| External | Between blocks; enough in total, but in pieces | Variable partitions, segmentation |

| Fit | Choose | Note |
|---|---|---|
| First | The first hole that is large enough | Fast |
| Best | The smallest that is large enough | Leaves tiny holes |
| Worst | The largest | Usually the poorest |

**Worked example.** Holes 100, 500, 200, 300, 600; requests 212, 417, 112, 426.

- First fit: 212 → 500, 417 → 600, 112 → the 288 left of the 500, 426 → **waits**.
- Best fit: 212 → 300, 417 → 500, 112 → 200, 426 → 600. **All fit.**

**Compaction** moves processes together. It needs run-time binding. **Swapping** moves whole processes to disk and back.

### Paging

**Start here.** Cut the program into equal *pages* and memory into equal *frames*. Any page can go in any free frame, so there is no external fragmentation. A **page table** remembers where each went.

```mermaid
flowchart LR
  A["Logical address: page p, offset d"] --> T{"p in TLB?"}
  T -->|Yes| F["frame f"]
  T -->|No| PT[Page table in memory] --> F
  F --> P["Physical address: f, d"]
```

**Worked example.** Page size 1 KB, logical address 2,300. Page = 2300 div 1024 = **2**; offset = 2300 − 2048 = **252**. If page 2 is in frame 5: 5 × 1024 + 252 = **5,372**. The offset never changes.

**Sizes.** 32-bit address, 4 KB pages, 4-byte entries: 12 offset bits, 2²⁰ pages, so the table takes **4 MB** for each process.

| Answer to large tables | Idea |
|---|---|
| Multilevel | Page the page table: 10 + 10 + 12 bits |
| Hashed | Hash of the page number |
| Inverted | One entry per **frame** for the whole system |

**Effective access time** with TLB time t, memory m, hit rate h: h(t + m) + (1 − h)(t + 2m). For t = 20, m = 100, h = 0.8: 96 + 44 = **140 ns**. With k levels a miss costs t + (k + 1)m.

**Best page size** = √(2 × process size × entry size). It balances the table size against internal waste, which is about half a page per process.

### Segmentation

Divide by *meaning*: code, stack, data. A segment has its own length.

| | Paging | Segmentation |
|---|---|---|
| Size | Equal | Different |
| Seen by the programmer | No | Yes |
| Fragmentation | Internal | External |
| Table entry | Frame | Base and limit |

*Example.* Segment 2 has base 4300 and limit 400. Address (2, 53) is **4353**. Address (2, 450) is a **trap**. Segments can themselves be paged.

### Demand paging

**Start here.** Load a page only when it is touched. A 1 GB program can then run in 100 MB.

```mermaid
flowchart TD
  A[Access a page] --> V{In memory?}
  V -->|Yes| U[Use it]
  V -->|No: page fault| O[Trap to the OS]
  O --> F{Free frame?}
  F -->|No| R["Choose a victim; write it if dirty"]
  F -->|Yes| L[Read the page from disk]
  R --> L
  L --> T[Update the table, restart the instruction]
  T --> A
```

**Time** = (1 − p) × memory + p × fault time. For 200 ns, 8 ms and p = 1/1000: about **8.2 µs**, 40 times slower. So faults must be very rare.

**Copy-on-write:** after fork, both share pages until one writes.

### Page replacement

Reference string 1 2 3 4 1 2 5 1 2 3 4 5:

| Method | Faults, 3 frames | Faults, 4 frames |
|---|---|---|
| FIFO | 9 | 10 |
| LRU | 10 | 8 |
| Optimal | 7 | 6 |

**Belady's anomaly:** with FIFO, *more* frames gave *more* faults here. LRU and optimal are **stack algorithms** and never do this.

| Method | Removes | Note |
|---|---|---|
| FIFO | The oldest | Simple |
| Optimal | The one not needed for longest | Impossible in practice; a yardstick |
| LRU | The one not used for longest | Needs hardware help |
| Second chance (clock) | FIFO, but skips pages with reference bit 1 and clears it | Good approximation of LRU |

**Least possible faults** = number of *different* pages in the string.

### Frames and thrashing

- **Allocation:** equal, or proportional to size. *Example:* 62 frames for processes of 10 and 127 pages: 10/137 × 62 = **4** and 127/137 × 62 = **57**.
- **Global** replacement may take frames from others; **local** only from itself.
- **Thrashing:** too many processes, too few frames. All wait for pages, CPU use falls, the OS admits more processes, and it gets worse.
- **Cures:** the **working set** (pages used in the last Δ references; suspend a process if the sum is above memory), or control the page-fault *frequency*.

*Working set.* For … 2 6 1 5 7 7 7 7 5 1 with Δ = 10 it is {1, 2, 5, 6, 7}, size **5**.

### Memory-mapped files

A file is mapped to a range of addresses. Reading memory then reads the file through page faults. It avoids copying, and two processes can share it. In Java: `FileChannel.map`.

**Kernel memory:** the *buddy system* (sizes are powers of 2) and *slab allocation* (caches of equal objects).

**Expert note.** Loop order matters. For an `int a[128][128]` with rows of one page each and few frames, going row by row gives 128 faults. Going column by column can give 128 × 128 = **16,384**.

## Recall

**Logical address space of 16 pages of 2 KB. How many bits has an address?**

**15**. 4 + 11.

---

**t = 10 ns, m = 80 ns, h = 0.9. Find the effective access time.**

**98 ns**. 0.9 × 90 + 0.1 × 170.

---

**Can segmentation without paging have internal fragmentation?**

**No**; it has external fragmentation.

---

**Which algorithm shows Belady's anomaly?**

**FIFO**.
