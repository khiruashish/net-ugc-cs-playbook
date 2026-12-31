# Storage and files

Disk scheduling, disk structure, file access, directories, allocation methods, free space

## Start

### The idea in one minute

A disk is a warehouse with a man who walks to fetch boxes. If he plans his walk, he fetches more. If shelves are labelled, he finds boxes at once.

### Words you need first

| Word | Meaning |
|---|---|
| **Track** | a circle on the disk |
| **Sector** | a part of a track |
| **Cylinder** | the same track on all plates |
| **Seek** | moving the arm |
| **Inode** | record of a file in UNIX |
| **Mount** | attach a file system |

### The whole picture

```mermaid
flowchart LR
N0["Application"]
N1["File system"]
N2["Device driver"]
N3["Controller"]
N4["Disk"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Mass-storage and disk structure

A hard disk has turning plates and a moving arm. Time = seek + rotation + transfer. An SSD has no moving parts.

**Advantages**

- **Hard disk:** cheap space
- **SSD:** very fast, silent

**Disadvantages and limits**

- **Hard disk:** slow arm
- **SSD:** costs more, cells wear out

### Disk scheduling: the basics

The order in which requests are served.

**Main points**

- **FCFS:** fair, much walking
- **SSTF:** nearest first; far ones may starve
- **SCAN:** like a lift
- **C-SCAN:** one direction only, equal waiting
- **LOOK:** turns at the last request

**Where it is used**

- Servers with hard disks; an SSD has no arm, so order matters little

### RAID structure

Several disks work as one for speed, safety or both.

**Main points**

- **0:** striping, fast, no safety
- **1:** mirror, safe, half the space
- **5:** parity spread, one disk may fail
- **6:** two may fail
- **10:** mirror plus stripes

```mermaid
flowchart TD
D[Data] --> A[RAID 0: parts on two disks]
D --> B[RAID 1: same copy on two disks]
D --> C[RAID 5: parts and parity on three or more]
```

**Advantages**

- Speed and safety

**Disadvantages and limits**

- More disks to buy; parity slows down small writes

**Where it is used**

- Servers, film studios

> **Common mistake:** RAID is not a backup. A deleted file is deleted on all disks.

### Access methods

Sequential: from the beginning, like a tape. Direct: jump to any block. Indexed: look in a list first.

**Where it is used**

- **Sequential:** films
- **Direct:** databases
- **Indexed:** large lists of records

### Directory structure

Single level, two levels, tree, or graph with links.

```mermaid
flowchart TD
R[Root] --> H[home]
R --> B[bin]
H --> A[asha]
H --> V[ravi]
A --> N[notes.txt]
```

**Advantages**

- **Tree:** order, equal names in different folders

**Disadvantages and limits**

- **Graph:** cycles make deleting difficult

### Mounting and file sharing

Mounting attaches another disk to a folder. Sharing needs owners, groups and rights.

**Advantages**

- One tree for all disks; teamwork

**Disadvantages and limits**

- Wrong rights open private files

### Allocation methods: the basics

How blocks belong to files.

**Main points**

- **Contiguous:** side by side; fast, but gaps and hard to grow
- **Linked:** a chain; no gaps, but slow jumps
- **Indexed:** a list of blocks; quick jumps, but a list for every file

```mermaid
flowchart LR
X[Index block] --> B1[Block 9]
X --> B2[Block 16]
X --> B3[Block 1]
```

**Where it is used**

- **Contiguous:** DVDs
- **Linked:** FAT
- **Indexed:** UNIX inodes

### Free-space management

Bitmap (one bit for a block), linked list, grouping, counting.

**Example:** 1 GB disk with 4 KB blocks: 262,144 blocks, so 32 KB for the bitmap.

**Advantages**

- **Bitmap:** easy to find neighbouring blocks
- **Linked list:** no extra space

**Disadvantages and limits**

- **Bitmap:** must be in memory to be quick
- **Linked list:** slow to walk through

### Efficiency, performance and recovery

Caching keeps used blocks in memory. Journaling writes the plan first, so a crash can be repaired. Backups save the rest.

**Disadvantages and limits**

- Data in the cache is lost if power fails before it is written

### File-system structure and implementation

A file system is built in layers: logical file system (names and rights), file organisation (which blocks), basic file system (orders to the driver), I/O control. On disk it keeps a boot block, a superblock with the size and free blocks, directories, and a control block for each file.

**Advantages**

- The layers can serve several file systems

**Disadvantages and limits**

- Each layer costs a little time

**Where it is used**

- ext4, NTFS, FAT

### Directory implementation

How names are found in a folder. Linear list: read name after name. Hash table: calculate the place from the name.

**Advantages**

- **List:** simple
- **Hash:** quick

**Disadvantages and limits**

- **List:** slow in large folders
- **Hash:** two names may meet in one place; fixed size

### I/O hardware

A device is joined through a port and a bus to a controller. The processor can ask again and again (polling), be called (interrupt), or let DMA move large blocks.

**Advantages**

- DMA and interrupts keep the processor free

**Disadvantages and limits**

- Polling wastes time if the device is slow

### Application I/O interface

The kernel shows many devices in a few simple kinds: block (disk), character (keyboard), network (socket), clock. A call may wait (blocking) or return at once (non-blocking).

**Advantages**

- A program need not know the maker of the device

**Disadvantages and limits**

- Special abilities of a device need special calls

### Kernel I/O subsystem

Services for all devices: scheduling, buffering (a waiting place between fast and slow), caching (a copy of used data), spooling (a queue for a printer), error handling.

> **Common mistake:** A buffer may hold the only copy of the data. A cache always holds a second copy.

### Transforming I/O requests to hardware operations

Follow one read: the program calls read → the kernel looks in the cache → if absent, the driver orders the controller → DMA brings the block → an interrupt reports it → the process gets its data and is ready again.

```mermaid
flowchart LR
N0["Program"]
N1["Kernel cache"]
N2["Driver"]
N3["Controller"]
N4["Disk"]
N5["Interrupt"]
N6["Data to program"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
N5 --> N6
```

## Lesson

### First walk-through

A hard disk has spinning plates. Each has circular **tracks**, cut into **sectors**. Tracks at the same position on all plates form a **cylinder**.

**Access time = seek time** (move the arm) **+ rotational delay** (wait for the sector) **+ transfer time**.

**Worked example.** 6000 turns per minute = 100 per second, so one turn takes 10 ms. Average rotational delay is half: 5 ms.

**Disk scheduling** orders the requests to move the arm less:

- **FCFS:** in arrival order. **SSTF:** nearest first (may starve far ones).
- **SCAN (elevator):** go to one end, then back. **C-SCAN:** serve one way only, then jump back.
- **LOOK / C-LOOK:** the same, but turn at the last request instead of the end.

**Worked example.** Head at 50; requests 82, 170, 43, 140. FCFS: 32 + 88 + 127 + 97 = 344. SSTF: 50→43→82→140→170 = 7 + 39 + 58 + 30 = 134.

**File access:** **sequential** (in order, like a tape), **direct** (jump anywhere) and **indexed**. **Directories:** single-level, two-level, tree and graph.

**File allocation:**

- **Contiguous:** all together. Fast, but causes external fragmentation.
- **Linked:** each block points to the next. No gaps, but no quick jump. **FAT** keeps these links in a table.
- **Indexed:** one block lists all the others. UNIX **inodes** use this with direct and indirect pointers.

**Free space:** **bit vector** (one bit per block), linked list, grouping.

**RAID** joins disks: **0** stripes (fast, no safety), **1** mirrors, **5** spreads parity.

**Exam tip.** SSDs have no moving arm, so seek time does not matter.

**Quick check.** Which allocation gives the fastest direct access but causes external fragmentation?

<details>
<summary>Show the answer</summary>

Contiguous.

</details>

### Disk capacity and transfer time

**Worked example.** 4 surfaces, 1000 tracks each, 100 sectors per track, 512 bytes per sector: 4 × 1000 × 100 × 512 = 204,800,000 bytes ≈ 205 MB.

**Worked example.** 7200 turns per minute = 120 per second, so 8.33 ms per turn and 4.17 ms average wait. Reading 1 of 100 sectors takes 0.083 ms. With a 5 ms seek, the total ≈ **9.25 ms**, nearly all of it waiting.

### All disk scheduling methods on one example

Requests 98, 183, 37, 122, 14, 124, 65, 67. Head at 53. Tracks 0 to 199.

![Head movement for FCFS, SSTF and LOOK on the same requests, starting at track 53](/assets/diagrams/disk-scheduling.svg)

*Read from top to bottom. A long sideways line is a long head movement.*

| Method | Path | Movement |
|---|---|---|
| FCFS | In the order given | 640 |
| SSTF | 65, 67, 37, 14, 98, 122, 124, 183 | 236 |
| SCAN (towards 0) | 37, 14, 0, 65, …, 183 | 236 |
| LOOK (towards 0) | 37, 14, 65, …, 183 | 208 |
| C-SCAN (upwards) | 65, …, 183, 199, 0, 14, 37 | 382 |
| C-LOOK (upwards) | 65, …, 183, 14, 37 | 322 |

C-SCAN and C-LOOK here count the return jump.

### RAID levels

![RAID 0, 1 and 5: where the data and parity blocks go](/assets/diagrams/raid-levels.svg)

| Level | Idea | Disks for 4 disks of data | Survives |
|---|---|---|---|
| 0 | Striping | 4 | Nothing |
| 1 | Mirror | 8 | One in each pair |
| 4 | Parity on one disk | 5 | Any one |
| 5 | Parity spread around | 5 | Any one |
| 6 | Two parities | 6 | Any two |

**Worked example.** Parity is XOR. Data 1011 and 0110 give parity 1101. If the first disk is lost: 0110 ⊕ 1101 = 1011. It is back.

### RAID levels to match; SCAN and LOOK

| Level | Key phrase |
|---|---|
| 0 | Striping only |
| 1 | Mirror; good for log files |
| 2 | Memory-style error-correcting code |
| 3 | Bit-interleaved parity |
| 4 | Block-interleaved parity, one parity disk |
| 5 | Block-interleaved, **distributed** parity |
| 6 | P + Q, survives two failures |

**Worked example.** Head 50, moving up, tracks 0–199, requests 10, 40, 70, 120. **C-LOOK:** 50 → 120, jump to 10, → 40: 70 + 110 + 30 = 210. **C-SCAN:** 50 → 199, 0, → 40: 149 + 199 + 40 = 388.

Some books do not count the jump: read the question.

### Allocation methods, worked

**Worked example.** Block 4 KB, block address 4 bytes, inode with 12 direct pointers, 1 single, 1 double and 1 triple indirect. Pointers per block = 4096/4 = 1024.

- Direct: 12 × 4 KB = 48 KB
- Single: 1024 × 4 KB = 4 MB
- Double: 1024² × 4 KB = 4 GB
- Triple: 1024³ × 4 KB = 4 TB

| | Contiguous | Linked | Indexed |
|---|---|---|---|
| Direct access | Quick | Slow | Quick |
| Growing a file | Hard | Easy | Easy |
| Waste | External gaps | Pointers | Index block |

### Linked allocation and seek facts

**Linked allocation:** no external gaps; a file can grow; but jumping to block n means reading all before it, so **random access is slow**. The pointer takes a few bytes, so the data in a block is not a power of 2. A **FAT** in memory cures the slow jumps.

**SSTF with ties:** follow the rule in the question.

**Worked example.** Head 20; requests 6, 30, 22, 14. SSTF: 22 (2), then 14 and 30 are both 8 away. If you go up first: 30 (8), 14 (16), 6 (8): total 34.

**Seek time** depends on how far the arm must move and on its inertia: it has to start and stop.

### Layers of a file system; largest file; tape

**From program to device:** application → logical file system (names, rights) → file organisation module (logical to physical blocks) → basic file system (commands) → I/O control (drivers) → device.

**Largest file with an inode, worked:** blocks of 1 KB, addresses of 4 bytes, so 256 addresses in a block. 12 direct: 12 KB. Single indirect: 256 KB. Double indirect: 256 × 256 KB = 64 MB. Total about **64.3 MB**.

**Tape, worked:** 100 inches/s, 1000 bytes/inch, 50,000 bytes in blocks of 1000 with a gap of 0.5 inch. Data 50 inches, 50 gaps 25 inches: 75 inches: **0.75 s**. A larger blocking factor means fewer gaps.

### Directories, mounting and sharing

**Single-level:** one list; names clash. **Two-level:** one list for each user. **Tree:** folders in folders. **Acyclic graph:** one file in two folders through **links**. A **hard link** is another name for the same file. A **soft link** is a note saying where it is; if the file is deleted, the note leads nowhere.

```mermaid
flowchart TD
  N0["Root"] --> N1
  N1["home"] --> N2
  N2["ashish"] --> N3
  N3["notes.txt"]
```

**Mounting** joins a disk to a folder of the tree, such as a pen drive at /media/usb. **Sharing** needs an owner, a group and permissions.

### Free space, efficiency and recovery

**Bit vector:** 0011… one bit for each block. Example: A 1 TB disk with 4 KB blocks has 2²⁸ blocks, so the map needs 2²⁸ bits = 32 MB.

**Linked list**, **grouping** and **counting** (first free block + how many) are others.

**Buffer cache** keeps recent blocks in memory. **Read-ahead** fetches the next ones early. After a crash a **consistency checker** (fsck) repairs the structure. A **journal** writes the plan first, so repair is quick.

### I/O hardware and the kernel I/O subsystem

A **controller** runs the device, and a **device driver** is the program that knows how to talk to it. **Block devices** (disk) move blocks. **Character devices** (keyboard) move single characters.

```mermaid
flowchart TD
  N0["Program"] --> N1
  N1["Kernel I/O subsystem: buffer, cache, spool"] --> N2
  N2["Device driver"] --> N3
  N3["Controller"] --> N4
  N4["Device"]
```

The kernel offers: **scheduling** (order), **buffering** (hold data between fast and slow), **caching** (keep a copy), **spooling** (queue print jobs on disk) and error handling.

### Buffer and spooling: the difference

A **buffer** is a small area of memory, in RAM or on disk, that holds data on its way in or out. A **spool** is a queue of whole jobs, usually on disk, for a device that can serve only one job at a time.

A buffer is like a bucket under a slow tap. A spool is like a tray of papers waiting for one clerk.

```mermaid
flowchart LR
  A["Program 1"] --> S["Spool on disk: job 1, job 2, job 3"]
  B["Program 2"] --> S
  C["Program 3"] --> S
  S --> P["Printer: one job at a time"]
```

| Point | Buffer | Spool |
|---|---|---|
| Holds | A part of the data | Whole jobs |
| Place | Usually RAM | Usually disk |
| Main reason | The two sides have different speeds | The device cannot be shared by two jobs at once |
| Example | Keys you type, a video that loads ahead | Print queue |

**Advantage of spooling:** you can send a document to the printer and go on working. **Disadvantage:** it needs disk space, and a job may wait long.

**Exam note.** Some questions describe spooling as "placing items in a buffer so that a device can take them when it is ready". Accept that as true. A statement that a buffer is **not** an area in RAM or on disk is false.

### Files on tape: the best order

On a tape you must pass all earlier files. If all are used equally often, store them **shortest first**.

**Worked example.** Lengths 10, 5, 3. In that order the reading times are 10, 15, 18: average 14.3. Shortest first: 3, 8, 18: average **9.67**.

If they are used with different chances, sort by length ÷ chance, smallest first.

**C-SCAN** goes to the end and returns **without** serving on the way back.

## Examples

### Disk scheduling: FCFS and SSTF

Head movement is the sum of all the distances.

**1.** The head is at track 97 (tracks 0 to 199). Requests: 151, 113, 118, 11, 188, 198, 133. Find the head movement with SSTF.

<details><summary>Show the working</summary>

- Always go to the nearest track.
- 97 → 113 → 118 → 133 → 151 → 188 → 198 → 11
- 16 + 5 + 15 + 18 + 37 + 10 + 187
- **288 tracks**

</details>

**2.** The head is at track 126 (tracks 0 to 199). Requests: 175, 179, 89, 26, 82, 22, 195. Find the head movement with SSTF.

<details><summary>Show the working</summary>

- Always go to the nearest track.
- 126 → 89 → 82 → 26 → 22 → 175 → 179 → 195
- 37 + 7 + 56 + 4 + 153 + 4 + 16
- **277 tracks**

</details>

**3.** The head is at track 92 (tracks 0 to 199). Requests: 8, 98, 140, 148, 176, 120, 175. Find the head movement with FCFS.

<details><summary>Show the working</summary>

- Go in the order asked.
- 92 → 8 → 98 → 140 → 148 → 176 → 120 → 175
- 84 + 90 + 42 + 8 + 28 + 56 + 55
- **363 tracks**

</details>

**4.** The head is at track 56 (tracks 0 to 199). Requests: 51, 37, 79, 128, 154, 44, 120. Find the head movement with FCFS.

<details><summary>Show the working</summary>

- Go in the order asked.
- 56 → 51 → 37 → 79 → 128 → 154 → 44 → 120
- 5 + 14 + 42 + 49 + 26 + 110 + 76
- **322 tracks**

</details>

**5.** The head is at track 79 (tracks 0 to 199). Requests: 159, 184, 16, 18, 15, 70, 84. Find the head movement with FCFS.

<details><summary>Show the working</summary>

- Go in the order asked.
- 79 → 159 → 184 → 16 → 18 → 15 → 70 → 84
- 80 + 25 + 168 + 2 + 3 + 55 + 14
- **347 tracks**

</details>

**6.** The head is at track 47 (tracks 0 to 199). Requests: 24, 107, 31, 80, 94, 135, 175. Find the head movement with FCFS.

<details><summary>Show the working</summary>

- Go in the order asked.
- 47 → 24 → 107 → 31 → 80 → 94 → 135 → 175
- 23 + 83 + 76 + 49 + 14 + 41 + 40
- **326 tracks**

</details>

**7.** The head is at track 123 (tracks 0 to 199). Requests: 120, 75, 146, 170, 55, 63, 97. Find the head movement with FCFS.

<details><summary>Show the working</summary>

- Go in the order asked.
- 123 → 120 → 75 → 146 → 170 → 55 → 63 → 97
- 3 + 45 + 71 + 24 + 115 + 8 + 34
- **300 tracks**

</details>

**8.** The head is at track 139 (tracks 0 to 199). Requests: 143, 142, 113, 3, 70, 144, 190. Find the head movement with SSTF.

<details><summary>Show the working</summary>

- Always go to the nearest track.
- 139 → 142 → 143 → 144 → 113 → 70 → 3 → 190
- 3 + 1 + 1 + 31 + 43 + 67 + 187
- **333 tracks**

</details>

**9.** The head is at track 90 (tracks 0 to 199). Requests: 67, 95, 133, 120, 91, 25, 73. Find the head movement with SSTF.

<details><summary>Show the working</summary>

- Always go to the nearest track.
- 90 → 91 → 95 → 73 → 67 → 25 → 120 → 133
- 1 + 4 + 22 + 6 + 42 + 95 + 13
- **183 tracks**

</details>

**10.** The head is at track 90 (tracks 0 to 199). Requests: 86, 5, 131, 138, 126, 84, 159. Find the head movement with SSTF.

<details><summary>Show the working</summary>

- Always go to the nearest track.
- 90 → 86 → 84 → 126 → 131 → 138 → 159 → 5
- 4 + 2 + 42 + 5 + 7 + 21 + 154
- **235 tracks**

</details>

**11.** The head is at track 92 (tracks 0 to 199). Requests: 156, 20, 96, 146, 34, 8, 104. Find the head movement with SSTF.

<details><summary>Show the working</summary>

- Always go to the nearest track.
- 92 → 96 → 104 → 146 → 156 → 34 → 20 → 8
- 4 + 8 + 42 + 10 + 122 + 14 + 12
- **212 tracks**

</details>

**12.** The head is at track 142 (tracks 0 to 199). Requests: 50, 91, 115, 49, 37, 136, 192. Find the head movement with FCFS.

<details><summary>Show the working</summary>

- Go in the order asked.
- 142 → 50 → 91 → 115 → 49 → 37 → 136 → 192
- 92 + 41 + 24 + 66 + 12 + 99 + 56
- **390 tracks**

</details>

**13.** The head is at track 102 (tracks 0 to 199). Requests: 111, 129, 142, 48, 99, 38, 105. Find the head movement with FCFS.

<details><summary>Show the working</summary>

- Go in the order asked.
- 102 → 111 → 129 → 142 → 48 → 99 → 38 → 105
- 9 + 18 + 13 + 94 + 51 + 61 + 67
- **313 tracks**

</details>

**14.** The head is at track 84 (tracks 0 to 199). Requests: 64, 56, 161, 4, 138, 94, 174. Find the head movement with SSTF.

<details><summary>Show the working</summary>

- Always go to the nearest track.
- 84 → 94 → 64 → 56 → 4 → 138 → 161 → 174
- 10 + 30 + 8 + 52 + 134 + 23 + 13
- **270 tracks**

</details>

**15.** The head is at track 75 (tracks 0 to 199). Requests: 122, 56, 96, 36, 177, 169, 141. Find the head movement with SSTF.

<details><summary>Show the working</summary>

- Always go to the nearest track.
- 75 → 56 → 36 → 96 → 122 → 141 → 169 → 177
- 19 + 20 + 60 + 26 + 19 + 28 + 8
- **180 tracks**

</details>

**16.** The head is at track 97 (tracks 0 to 199). Requests: 188, 11, 176, 54, 102, 70, 79. Find the head movement with FCFS.

<details><summary>Show the working</summary>

- Go in the order asked.
- 97 → 188 → 11 → 176 → 54 → 102 → 70 → 79
- 91 + 177 + 165 + 122 + 48 + 32 + 9
- **644 tracks**

</details>

**17.** The head is at track 60 (tracks 0 to 199). Requests: 19, 100, 62, 198, 85, 46, 146. Find the head movement with FCFS.

<details><summary>Show the working</summary>

- Go in the order asked.
- 60 → 19 → 100 → 62 → 198 → 85 → 46 → 146
- 41 + 81 + 38 + 136 + 113 + 39 + 100
- **548 tracks**

</details>

**18.** The head is at track 64 (tracks 0 to 199). Requests: 190, 122, 134, 94, 89, 195, 48. Find the head movement with SSTF.

<details><summary>Show the working</summary>

- Always go to the nearest track.
- 64 → 48 → 89 → 94 → 122 → 134 → 190 → 195
- 16 + 41 + 5 + 28 + 12 + 56 + 5
- **163 tracks**

</details>

**19.** The head is at track 119 (tracks 0 to 199). Requests: 135, 40, 14, 15, 192, 96, 50. Find the head movement with SSTF.

<details><summary>Show the working</summary>

- Always go to the nearest track.
- 119 → 135 → 96 → 50 → 40 → 15 → 14 → 192
- 16 + 39 + 46 + 10 + 25 + 1 + 178
- **315 tracks**

</details>

**20.** The head is at track 61 (tracks 0 to 199). Requests: 155, 41, 52, 181, 47, 98, 31. Find the head movement with SSTF.

<details><summary>Show the working</summary>

- Always go to the nearest track.
- 61 → 52 → 47 → 41 → 31 → 98 → 155 → 181
- 9 + 5 + 6 + 10 + 67 + 57 + 26
- **180 tracks**

</details>

### Disk scheduling: SCAN, C-SCAN, LOOK and C-LOOK

SCAN goes to the end of the disk. LOOK stops at the last request. The C types serve only in one direction. We count the jump of C-SCAN and C-LOOK as movement. Some books do not, so read the question.

**1.** The head is at track 87 (tracks 0 to 199). Requests: 120, 101, 52, 77, 14, 109, 61. Find the head movement with LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, then come back.
- 87 → 101 → 109 → 120 → 77 → 61 → 52 → 14
- 14 + 8 + 11 + 43 + 16 + 9 + 38
- **139 tracks**

</details>

**2.** The head is at track 78 (tracks 0 to 199). Requests: 194, 114, 127, 60, 22, 87, 79. Find the head movement with C-SCAN, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the end (199), jump to 0, then go up again. The jump is counted here.
- 78 → 79 → 87 → 114 → 127 → 194 → 199 → 0 → 22 → 60
- 1 + 8 + 27 + 13 + 67 + 5 + 199 + 22 + 38
- **380 tracks**

</details>

**3.** The head is at track 82 (tracks 0 to 199). Requests: 138, 16, 2, 170, 107, 153, 157. Find the head movement with C-LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, jump to the lowest request, then go up again.
- 82 → 107 → 138 → 153 → 157 → 170 → 2 → 16
- 25 + 31 + 15 + 4 + 13 + 168 + 14
- **270 tracks**

</details>

**4.** The head is at track 135 (tracks 0 to 199). Requests: 61, 85, 140, 117, 7, 17, 171. Find the head movement with C-LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, jump to the lowest request, then go up again.
- 135 → 140 → 171 → 7 → 17 → 61 → 85 → 117
- 5 + 31 + 164 + 10 + 44 + 24 + 32
- **310 tracks**

</details>

**5.** The head is at track 59 (tracks 0 to 199). Requests: 26, 64, 164, 197, 167, 23, 191. Find the head movement with LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, then come back.
- 59 → 64 → 164 → 167 → 191 → 197 → 26 → 23
- 5 + 100 + 3 + 24 + 6 + 171 + 3
- **312 tracks**

</details>

**6.** The head is at track 127 (tracks 0 to 199). Requests: 149, 27, 188, 133, 4, 6, 54. Find the head movement with C-LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, jump to the lowest request, then go up again.
- 127 → 133 → 149 → 188 → 4 → 6 → 27 → 54
- 6 + 16 + 39 + 184 + 2 + 21 + 27
- **295 tracks**

</details>

**7.** The head is at track 103 (tracks 0 to 199). Requests: 45, 158, 155, 106, 115, 141, 113. Find the head movement with C-SCAN, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the end (199), jump to 0, then go up again. The jump is counted here.
- 103 → 106 → 113 → 115 → 141 → 155 → 158 → 199 → 0 → 45
- 3 + 7 + 2 + 26 + 14 + 3 + 41 + 199 + 45
- **340 tracks**

</details>

**8.** The head is at track 95 (tracks 0 to 199). Requests: 40, 145, 156, 47, 157, 152, 148. Find the head movement with SCAN, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the end of the disk (199), then come back.
- 95 → 145 → 148 → 152 → 156 → 157 → 199 → 47 → 40
- 50 + 3 + 4 + 4 + 1 + 42 + 152 + 7
- **263 tracks**

</details>

**9.** The head is at track 57 (tracks 0 to 199). Requests: 139, 32, 155, 158, 5, 40, 24. Find the head movement with C-LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, jump to the lowest request, then go up again.
- 57 → 139 → 155 → 158 → 5 → 24 → 32 → 40
- 82 + 16 + 3 + 153 + 19 + 8 + 8
- **289 tracks**

</details>

**10.** The head is at track 88 (tracks 0 to 199). Requests: 98, 189, 31, 180, 39, 12, 144. Find the head movement with SCAN, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the end of the disk (199), then come back.
- 88 → 98 → 144 → 180 → 189 → 199 → 39 → 31 → 12
- 10 + 46 + 36 + 9 + 10 + 160 + 8 + 19
- **298 tracks**

</details>

**11.** The head is at track 102 (tracks 0 to 199). Requests: 17, 187, 57, 11, 184, 171, 160. Find the head movement with LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, then come back.
- 102 → 160 → 171 → 184 → 187 → 57 → 17 → 11
- 58 + 11 + 13 + 3 + 130 + 40 + 6
- **261 tracks**

</details>

**12.** The head is at track 97 (tracks 0 to 199). Requests: 196, 151, 23, 130, 14, 83, 174. Find the head movement with LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, then come back.
- 97 → 130 → 151 → 174 → 196 → 83 → 23 → 14
- 33 + 21 + 23 + 22 + 113 + 60 + 9
- **281 tracks**

</details>

**13.** The head is at track 54 (tracks 0 to 199). Requests: 26, 112, 171, 32, 18, 93, 110. Find the head movement with C-LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, jump to the lowest request, then go up again.
- 54 → 93 → 110 → 112 → 171 → 18 → 26 → 32
- 39 + 17 + 2 + 59 + 153 + 8 + 6
- **284 tracks**

</details>

**14.** The head is at track 103 (tracks 0 to 199). Requests: 116, 87, 159, 96, 13, 74, 100. Find the head movement with SCAN, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the end of the disk (199), then come back.
- 103 → 116 → 159 → 199 → 100 → 96 → 87 → 74 → 13
- 13 + 43 + 40 + 99 + 4 + 9 + 13 + 61
- **282 tracks**

</details>

**15.** The head is at track 69 (tracks 0 to 199). Requests: 82, 31, 190, 60, 126, 50, 107. Find the head movement with LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, then come back.
- 69 → 82 → 107 → 126 → 190 → 60 → 50 → 31
- 13 + 25 + 19 + 64 + 130 + 10 + 19
- **280 tracks**

</details>

**16.** The head is at track 107 (tracks 0 to 199). Requests: 78, 41, 133, 193, 116, 130, 2. Find the head movement with C-SCAN, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the end (199), jump to 0, then go up again. The jump is counted here.
- 107 → 116 → 130 → 133 → 193 → 199 → 0 → 2 → 41 → 78
- 9 + 14 + 3 + 60 + 6 + 199 + 2 + 39 + 37
- **369 tracks**

</details>

**17.** The head is at track 55 (tracks 0 to 199). Requests: 41, 58, 79, 50, 190, 130, 143. Find the head movement with C-LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, jump to the lowest request, then go up again.
- 55 → 58 → 79 → 130 → 143 → 190 → 41 → 50
- 3 + 21 + 51 + 13 + 47 + 149 + 9
- **293 tracks**

</details>

**18.** The head is at track 73 (tracks 0 to 199). Requests: 116, 177, 133, 160, 136, 48, 21. Find the head movement with C-LOOK, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the last request, jump to the lowest request, then go up again.
- 73 → 116 → 133 → 136 → 160 → 177 → 21 → 48
- 43 + 17 + 3 + 24 + 17 + 156 + 27
- **287 tracks**

</details>

**19.** The head is at track 73 (tracks 0 to 199). Requests: 42, 116, 122, 184, 83, 166, 62. Find the head movement with C-SCAN, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the end (199), jump to 0, then go up again. The jump is counted here.
- 73 → 83 → 116 → 122 → 166 → 184 → 199 → 0 → 42 → 62
- 10 + 33 + 6 + 44 + 18 + 15 + 199 + 42 + 20
- **387 tracks**

</details>

**20.** The head is at track 41 (tracks 0 to 199). Requests: 27, 127, 171, 24, 111, 197, 80. Find the head movement with SCAN, moving towards larger numbers first.

<details><summary>Show the working</summary>

- Go up to the end of the disk (199), then come back.
- 41 → 80 → 111 → 127 → 171 → 197 → 199 → 27 → 24
- 39 + 31 + 16 + 44 + 26 + 2 + 172 + 3
- **333 tracks**

</details>

## Remember

### Disk structure

**Start here.** A disk is a stack of spinning plates. The arm moves to the track (*seek*), waits for the sector to turn (*rotation*), then reads (*transfer*).

> Time = seek + ½ rotation + transfer

**Worked example.** Seek 5 ms, 6,000 rpm, 500 sectors a track, read 1 sector. One turn is 10 ms. 5 + 5 + 10/500 = **10.02 ms**. The mechanical part is nearly all of it.

**Capacity** = surfaces × tracks × sectors × bytes. A **cylinder** is the same track on all surfaces.

An **SSD** has no moving parts: no seek time. It must erase a whole block before rewriting, and cells wear out, so it uses *wear levelling*.

### Disk scheduling

Requests 82, 170, 43, 140, 24, 16, 190. Head at 50, moving to larger numbers, disk 0 to 199.

| Method | Order served | Head movement |
|---|---|---|
| FCFS | 82, 170, 43, 140, 24, 16, 190 | **642** |
| SSTF | 43, 24, 16, 82, 140, 170, 190 | **208** |
| SCAN | 82, 140, 170, 190, 199, 43, 24, 16 | **332** |
| C-SCAN | 82, 140, 170, 190, 199, 0, 16, 24, 43 | **391** |
| LOOK | 82, 140, 170, 190, 43, 24, 16 | **314** |
| C-LOOK | 82, 140, 170, 190, 16, 24, 43 | **341** |

| Method | Point |
|---|---|
| FCFS | Fair, slow |
| SSTF | Nearest first; far requests may starve |
| SCAN (lift) | To the end, then back |
| C-SCAN | To the end, jumps to 0, serves in one direction only: more even waiting |
| LOOK, C-LOOK | As SCAN and C-SCAN, but turn at the last request |

**Trap.** Books differ about counting the return jump in C-SCAN. Read what the question says.

**Management:** low-level formatting (sectors), partitions, logical formatting (file system), boot block, bad blocks (spare sectors).

### RAID

**Start here.** Several disks work as one: for speed, for safety, or both.

| Level | Method | Useful space (n disks) | Survives |
|---|---|---|---|
| 0 | Striping | n | **No** failure |
| 1 | Mirroring | n/2 | 1 disk in each pair |
| 2 | Bits, Hamming code | – | 1 (not used today) |
| 3 | Bytes, one parity disk | n − 1 | 1 |
| 4 | Blocks, one parity disk | n − 1 | 1; the parity disk is a bottleneck |
| **5** | Blocks, parity **spread** | n − 1 | 1 |
| 6 | Two parities | n − 2 | **2** |
| 10 | Stripe of mirrors | n/2 | 1 in each pair |

**Parity is XOR.** Data 1010, 0110, 1100 have parity 0000. If the second disk fails: 1010 ⊕ 1100 ⊕ 0000 = **0110**, recovered.

A small write in RAID 5 costs **4** I/Os: read old data and old parity, write new data and new parity. **RAID is not a backup:** a wrong delete is copied at once.

### Files and directories

| Access | How |
|---|---|
| Sequential | One after another; tape, logs |
| Direct | Any block by number |
| Indexed | Through an index |

| Directory | Note |
|---|---|
| Single level | All names must differ |
| Two level | One for each user |
| Tree | Folders in folders |
| Acyclic graph | Sharing by links |
| General graph | Cycles possible; needs garbage collection |

**Hard link:** another name for the same inode; the file lives until the last name is removed. **Symbolic link:** a small file with a path; it breaks if the target is deleted, but can cross file systems.

**Mounting** joins a file system to a folder of the tree. **Sharing and protection:** Unix gives r = 4, w = 2, x = 1 for owner, group and others. **754** means rwx, r-x, r--.

### Inside a file system

```mermaid
flowchart TD
  A[Application] --> L["Logical file system: names, directories, inodes"]
  L --> O["File organisation: logical to physical blocks"]
  O --> B[Basic file system: buffers and cache]
  B --> D[Device driver]
  D --> H[(Disk)]
```

#### Allocation methods

| | Contiguous | Linked | Indexed |
|---|---|---|---|
| Idea | Neighbouring blocks | Each block points to the next | One block holds all pointers |
| Direct access | Yes | **No** | Yes |
| External fragmentation | **Yes** | No | No |
| Growing | Hard | Easy | Easy up to the limit |
| Weak point | Finding space | One bad pointer loses the rest | Index space for small files |

**FAT** is linked allocation with all the pointers kept in one table.

**Unix inode.** 12 direct pointers, then single, double and triple indirect. For 4 KB blocks and 4-byte pointers, one block holds 1,024 pointers:

| Part | Size |
|---|---|
| 12 direct | 48 KB |
| Single | 4 MB |
| Double | 4 GB |
| Triple | **4 TB** |

#### Free space

- **Bit vector:** one bit per block. A 1 TB disk with 4 KB blocks needs 2²⁸ bits = **32 MB**.
- **Linked list, grouping, counting** (start block and length).

**Directory implementation:** a linear list is simple but slow; a hash table is fast.

#### Efficiency and recovery

- A buffer cache, read-ahead and delayed writes improve speed.
- After a crash, `fsck` compares directories with blocks. **Journaling** (ext4, NTFS) writes the change to a log first, so recovery is fast. **Copy-on-write** systems (ZFS, Btrfs) never overwrite old data.

### I/O systems

| Hardware part | Job |
|---|---|
| Port, bus | Connection |
| Controller | Electronics of the device: status, control and data registers |
| Driver | Software that hides the differences |

**Kernel I/O subsystem:** scheduling, **buffering** (speeds differ), **caching** (a faster copy), **spooling** (a queue for a device that serves one job at a time, such as a printer), error handling.

| | Meaning |
|---|---|
| Block device | Disk: blocks, seek |
| Character device | Keyboard: a stream |
| Blocking call | Waits for the result |
| Non-blocking | Returns at once with what there is |
| Asynchronous | Returns at once; tells you later when all is done |

**From read() to the hardware:** check the cache → if absent, block the process → driver sets up the controller → DMA → interrupt → driver marks completion → process becomes ready.

## Recall

**Which RAID level with 5 disks of 1 TB gives 3 TB?**

**RAID 6**.

---

**What is the average rotational delay at 7,200 rpm?**

**4.17 ms**.

---

**Which allocation method supports direct access without external fragmentation?**

**Indexed**.

---

**What does `chmod 640` allow for the group?**

**Read only**.
