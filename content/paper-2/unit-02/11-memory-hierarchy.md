# Memory hierarchy

Small fast memory near, big slow memory far: cache mapping, virtual memory, associative memory

## Start

### The idea in one minute

The book you use now is on your desk, others are on the shelf, and the rest are in the library. Closer means quicker but smaller. Computer memory is arranged in the same way.

### Words you need first

| Word | Meaning |
|---|---|
| **Access time** | how long until data arrives |
| **Hit** | found in the fast memory |
| **Miss** | not found |
| **Block** | a group of words moved together |
| **Page** | a block in virtual memory |
| **Volatile** | lost without power |

### The whole picture

```mermaid
flowchart TD
N0["Registers"]
N1["Cache"]
N2["Main memory"]
N3["Solid-state or hard disk"]
N4["Tape"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Memory hierarchy: the basics

Small fast memory near the CPU, large slow memory far away. It works because programs use the same places again and again (locality).

**Advantages**

- Speed near the fastest, cost near the cheapest

**Disadvantages and limits**

- Needs hardware and software to move data

### Main memory

RAM holds running programs. SRAM uses flip-flops; DRAM uses tiny charges that must be refreshed. ROM keeps start-up code.

**Advantages**

- **SRAM:** fast
- **DRAM:** dense and cheap

**Disadvantages and limits**

- **SRAM:** large and costly
- **DRAM:** refresh needed

### Auxiliary memory

Large permanent storage: hard disk, SSD, tape, optical disc.

**Advantages**

- Cheap and permanent

**Disadvantages and limits**

- Slow; a hard disk has moving parts

### Associative memory: the basics

Searched by content and not by address. All cells are compared at once.

**Picture it:** Asking a hall, "Who is Asha?" in place of going seat by seat.

**Advantages**

- Extremely quick search

**Disadvantages and limits**

- Costly

**Where it is used**

- TLB, network switches

### Cache memory

A small quick memory that keeps copies of recently used blocks.

**Main points**

- **Direct mapping:** one fixed place
- **Fully associative:** any place
- **Set-associative:** any place in a small set

```mermaid
flowchart LR
C[CPU asks] --> Q{In the cache?}
Q -->|Yes: hit| F[Quick answer]
Q -->|No: miss| M[Get the block from memory] --> F
```

**Example:** Cache 10 ns, memory 100 ns more on a miss, hit ratio 0.9: 10 + 0.1 × 100 = 20 ns.

**Advantages**

- Greatly reduces average time

**Disadvantages and limits**

- Copies may differ from memory
- Misses cost time

### Virtual memory: the basics

Disk space makes memory look larger. Only the needed pages are in RAM.

**Advantages**

- Large programs can run
- Programs are kept apart

**Disadvantages and limits**

- A page fault is very slow
- **Too many faults:** thrashing

### Memory management hardware

The MMU changes logical addresses to physical ones and checks permission. The TLB remembers recent translations.

**Where it is used**

- Protection between programs

### Memory size sums

Boxes = 2 to the power of the address lines. Chips needed = total bits ÷ bits in one chip.

**Example:** 16K × 8 from 4K × 4 chips: 4 rows of 2 chips = 8 chips.

> **Common mistake:** One byte is 8 bits. Many wrong answers forget it.

## Lesson

### First walk-through

Fast memory is costly and small. Cheap memory is big and slow. So computers use layers: **registers → cache → main memory (RAM) → disk**. It is like keeping today's books on your desk, others on a shelf and the rest in a library.

This works because of **locality**: programs reuse the same data soon (**temporal**) and nearby data next (**spatial**).

A **hit** means the data was found in the cache. A **miss** means we must go to main memory.

**Worked example.** Hit rate 90%, cache 10 ns, memory 100 ns. If a miss checks the cache and then memory: average = 10 + 0.1 × 100 = 20 ns.

**Cache mapping:**

- **Direct:** each block has one fixed line: block number mod number of lines. Simple, but clashes happen.
- **Fully associative:** any block goes anywhere. Flexible, but costly to search.
- **Set associative:** a fixed set, any place inside it. A middle path.

**Worked example.** Cache of 1024 lines, 16-byte blocks, 32-bit address, direct mapping: offset 4 bits, line 10 bits, tag 32 − 14 = 18 bits.

**Write-through** updates memory every time. **Write-back** updates it only when the block leaves the cache.

**Virtual memory** lets a program use more memory than the RAM has, by keeping some pages on disk. The **TLB** is a small cache for page addresses. **Associative memory** is searched by content, not by address.

**Exam tip.** RAM loses data without power. **SRAM** (used in cache) is faster; **DRAM** (used in main memory) needs refreshing.

**Quick check.** In direct mapping with 8 lines, where does block 21 go?

<details>
<summary>Show the answer</summary>

21 mod 8 = line 5.

</details>

### Types of memory: volatile and non-volatile

**Memory** is where a computer keeps data and programs. The first question is what happens when the power goes off.

| Point | Volatile | Non-volatile |
|---|---|---|
| Without power | Data is lost | Data stays |
| Used for | Work in progress | Files, start-up program |
| Speed | Usually faster | Usually slower |
| Examples | Registers, cache, RAM | ROM, hard disk, SSD, CD, tape |

![Types of memory as a tree: volatile RAM and registers in blue, non-volatile ROM and secondary memory in pink](/assets/diagrams/memory-types-tree.svg)

| Point | Primary memory | Secondary memory |
|---|---|---|
| The CPU | Reaches it directly | Must first copy the data to RAM |
| Size | Smaller | Larger |
| Cost for each bit | Higher | Lower |
| Other names | Main memory, internal memory | **Auxiliary memory, backing store**, external memory |
| Examples | RAM, ROM | Hard disk, SSD, CD, tape |

**Exam trap.** Primary does not always mean volatile. **ROM is primary and non-volatile.**

### Memory hierarchy diagram

![Memory hierarchy as a pyramid: registers, cache, main memory, SSD, hard disk, and optical disc and tape](/assets/diagrams/memory-pyramid.svg)

**Going down the pyramid:** size grows, speed falls, and cost for each bit falls. The CPU also visits the lower levels less often.

**How the CPU looks for data**

```mermaid
flowchart TD
  C["CPU needs a word"] --> R["Register?"]
  R -->|No| L1["L1 cache?"]
  L1 -->|No| L2["L2 cache?"]
  L2 -->|No| L3["L3 cache?"]
  L3 -->|No| M["Main memory?"]
  M -->|No| D["SSD or hard disk"]
```

It stops at the first place that has the data. The block is then usually copied to the levels above, so the next use is quick.

**Registers are at the top.** The three asked most often are the **accumulator** (the number being worked on), the **program counter** (address of the next instruction) and the **instruction register** (the present instruction). Each one has a picture in [CPU registers](/content/paper-2/unit-02/06-basic-computer-organization.md#every-register-explained).

### SRAM and DRAM

**RAM** (random access memory) can be read and written, and every box takes the same time to reach. It is volatile. There are two kinds.

![An SRAM cell stores a bit in two inverters that hold each other; a DRAM cell stores it as charge on a capacitor](/assets/diagrams/sram-and-dram-cell.svg)

| Point | SRAM (static) | DRAM (dynamic) |
|---|---|---|
| A bit is kept in | A flip-flop, about 6 transistors | 1 transistor and 1 capacitor |
| Refresh | Not needed | Needed, every few milliseconds |
| Speed | Faster | Slower |
| Bits on one chip | Fewer | Many more |
| Cost for each bit | Higher | Lower |
| Used as | Cache | Main memory |

**SDRAM** works in step with the clock. **DDR** SDRAM moves data twice in each clock cycle.

### ROM, PROM, EPROM, EEPROM and flash

**ROM** (read only memory) keeps its data without power. It holds the **start-up program** (BIOS or firmware) of computers, washing machines and toys.

| Type | Full name | Who writes it | How it is erased |
|---|---|---|---|
| **Mask ROM** | Read only memory | The factory | Never |
| **PROM** | Programmable ROM | The user, **once**, by burning tiny fuses | Never |
| **EPROM** | Erasable PROM | The user, many times | **Ultraviolet light** through a window, the whole chip |
| **EEPROM** | Electrically erasable PROM | The user, many times | **Electricity**, one byte at a time |
| **Flash** | A kind of EEPROM | The user, many times | Electricity, one **block** at a time |

- **Advantages of ROM:** keeps data without power, and cannot be changed by accident.
- **Disadvantages:** slow or impossible to rewrite, and EPROM must be taken out to be erased.
- **Remember:** PROM once, EPROM by light, EEPROM by electricity.

### Cache levels: L1, L2 and L3

**Cache** is a small, fast SRAM between the CPU and main memory. It keeps copies of what was used lately.

![Cache levels in a two-core processor: each core has registers, L1 for instructions and data, and L2; L3 is shared; main memory is outside](/assets/diagrams/cache-levels.svg)

| Level | Place | Typical size | Typical time | Shared? |
|---|---|---|---|---|
| **L1** | Inside each core | 32 to 64 KB each for instructions and data | About 1 ns | No |
| **L2** | Inside or beside each core | 256 KB to 2 MB | About 4 ns | Usually no |
| **L3** | On the same chip | Several MB and more | About 10 to 20 ns | Yes, by all cores |

L1 is often split in two: **L1 I** for instructions and **L1 D** for data, so both can be read at the same moment.

- **Advantages:** the CPU waits less, and there is less traffic to main memory.
- **Disadvantages:** costly, small, and copies in different cores must be kept the same (**cache coherence**).

**Worked example.** L1: 1 ns, 90% hits. L2: 4 ns, 80% of the rest. L3: 12 ns, 75% of what is left. Memory: 100 ns.

1. L3 and below: 12 + 0.25 × 100 = 37 ns
2. L2 and below: 4 + 0.2 × 37 = 11.4 ns
3. Average: 1 + 0.1 × 11.4 = **2.14 ns**

Without a cache it would be 100 ns.

### Ordering the storage hierarchy

| | Quickest and smallest → slowest and largest |
|---|---|
| Order | Registers, L1, L2, L3, main memory, SSD, magnetic disk, optical disc, tape |

Access time, size and cheapness all **grow** downwards.

**DRAM refresh overhead, worked:** 4096 rows are refreshed every 64 ms and each row takes 50 ns. 4096 × 50 ns = 0.2048 ms. Overhead = 0.2048/64 = **0.32%**.

**Two ways to read a hit-ratio question:** if the memory time is given as the time for a **miss in total**, average = h × Tc + (1 − h) × Tmiss.

### Main memory and memory chips

**SRAM** keeps a bit in about 6 transistors: fast, costly, used in cache. **DRAM** keeps it as a charge that leaks, so it must be **refreshed**: slower, cheap, used as main memory.

**Interleaving** spreads addresses over several modules. In **low-order interleaving** neighbouring words lie in different modules, so they can be read almost together.

### Memory size sums, all in one place

**1. How big is the memory?** With k address lines, size = 2ᵏ × size of one box.

- 14 address lines and 2-byte words: 2¹⁴ × 2 = 2¹⁵ bytes = **32 KB**.
- The other way: a 16 KB chip with 1-byte boxes has 2⁴ × 2¹⁰ = 2¹⁴ boxes, so **14 address lines** and 8 data lines.

**2. How many chips?** Number of chips = total bits ÷ bits in one chip.

![A 16K by 8 memory made from eight 4K by 4 chips: four rows of two chips, and a 2-to-4 decoder that picks the row](/assets/diagrams/memory-from-chips.svg)

- 16K × 8 from 4K × 4 chips: rows 16 ÷ 4 = 4, and chips in a row 8 ÷ 4 = 2. So 4 × 2 = **8 chips**.
- 128 KB from 16K × 1 chips: 128K × 8 ÷ 16K = **64 chips**.
- **Trap:** "bytes" hides a factor of 8. Change bytes to bits when the chip is given in bits.
- **Trap:** a wide data bus does not change the number of chips for a given total size. It changes only how many work side by side.

**3. What is the last address?** Last address = number of boxes − 1, because counting starts at 0.

| Size | Boxes | Last address |
|---|---|---|
| 1K | 2¹⁰ | 03FF |
| 4K | 2¹² | 0FFF |
| 16K | 2¹⁴ | 3FFF |
| 32K | 2¹⁵ | 7FFF |
| 64K | 2¹⁶ | **FFFF** |

If the block does not start at 0: last = first + size − 1. An 8K block that starts at 4000 ends at 4000 + 1FFF = **5FFF**.

**4. Large units.** Two systems are in use, so look at the options.

| Unit | In most computer sums | SI (disk makers) |
|---|---|---|
| Kilobyte, KB | 2¹⁰ bytes | 10³ bytes |
| Megabyte, MB | 2²⁰ | 10⁶ |
| Gigabyte, GB | 2³⁰ | 10⁹ |
| Terabyte, TB | 2⁴⁰ | 10¹² |
| Petabyte, PB | 2⁵⁰ | 10¹⁵ |
| Exabyte, EB | 2⁶⁰ | 10¹⁸ |
| Zettabyte, ZB | 2⁷⁰ | 10²¹ |
| Yottabyte, YB | 2⁸⁰ | 10²⁴ |

- Moving k steps up the list means 2 to the power 10k. From MB to PB is 3 steps, so 1 PB = 2³⁰ MB.
- The exact names for the powers of 2 are **kibibyte (KiB)**, mebibyte (MiB), gibibyte (GiB) and so on.
- "Brontobyte" and "geopbyte" appear in some notes, but they are **not** official units. The official steps after yotta, added in 2022, are **ronna** (10²⁷) and **quetta** (10³⁰).

**5. What moves between the levels?**

| Between | Unit moved | Who does it |
|---|---|---|
| CPU registers and cache | **Word** | The program's instructions |
| Cache and main memory | **Block** (line) | Hardware |
| Main memory and disk | **Page** | Operating system, with the MMU |

### Secondary memory: auxiliary memory and backing store

**Secondary memory**, **auxiliary memory** and **backing store** are names for the storage that keeps programs and files when the power is off. Data must be copied to RAM before the CPU can use it.

| Group | How a bit is kept | Examples |
|---|---|---|
| Magnetic | Direction of tiny magnets | Hard disk, tape, floppy, Zip |
| Optical | Pits read by a laser | CD, DVD, Blu-ray |
| Flash | Charge trapped in a transistor | SSD, pen drive, memory card |

**Three ways to reach data**

- **Sequential:** pass everything before it. Example: tape.
- **Direct:** jump near it, then wait a little. Example: disk.
- **Random:** every place takes the same time. Example: RAM.

### Hard disk: platters, tracks and sectors

![Hard disk: top view with a track and a sector, and side view with three platters, six heads and a cylinder](/assets/diagrams/hard-disk-parts.svg)

- **Platter:** a round plate with a magnetic coat. A disk has one or more. Each platter usually has **2 surfaces**.
- **Head:** reads and writes one surface.
- **Track:** one ring on a surface.
- **Sector:** a small piece of a track, usually 512 bytes or 4 KB. It is the smallest unit read or written.
- **Cylinder:** the same track on all surfaces. The heads read a whole cylinder without moving.

**Capacity = surfaces × tracks × sectors in a track × bytes in a sector**

**Worked example.** 4 platters, 1024 tracks on each surface, 64 sectors in a track, 512 bytes in a sector.

1. Surfaces = 4 × 2 = 8
2. 8 × 1024 × 64 × 512 = 268,435,456 bytes = **256 MB**

**Exam trap.** The question may give platters or surfaces. Multiply by 2 only for **platters**, unless it says that the two outer surfaces are not used.

**Time to read = seek time + rotational delay + transfer time.** Average rotational delay is half a turn. Worked sums are in [Storage and files](/content/paper-2/unit-05/08-storage-and-files.md#disk-capacity-and-transfer-time).

### Hard disk and SSD compared

![Hard disk has moving parts: spinning platter and arm. SSD has a controller and flash chips with no moving parts](/assets/diagrams/hdd-and-ssd.svg)

| Point | Hard disk | SSD |
|---|---|---|
| Inside | Spinning platters, moving heads | Flash chips, no moving parts |
| Speed | Slower, milliseconds | Much faster |
| If dropped | Can be damaged | Safer |
| Noise and power | More | Less |
| Cost for each GB | Lower | Higher |
| Limit | Parts wear out | Each cell can be written only a limited number of times |
| Good for | Large files, backup | Operating system, programs, laptops |

### Magnetic tape, floppy disk and Zip disk

#### Magnetic tape

- **Feature:** a long plastic ribbon with a magnetic coat; **sequential** access.
- **Advantage:** very cheap for each bit, holds many terabytes, and lasts for years.
- **Disadvantage:** slow to find one item, because the tape must be wound to it.
- **Used in:** backup and archives of banks and data centres.
- **Size in class notes:** 12.5 mm to 25 mm wide and 500 m to 1200 m long. Audio and video cassettes are also magnetic tape.

#### Floppy disk

- **Feature:** one thin, bendable disk in a case. The 3.5-inch size holds **1.44 MB**.
- **Advantage:** was cheap and easy to carry.
- **Disadvantage:** very small, slow and easily damaged. It is out of use now.
- **Used in:** old PCs.

| Floppy size | Capacity often given |
|---|---|
| 8 inch | 80 KB to 242 KB (early disks) |
| 5.25 inch | 1.2 MB (high density) |
| 3.5 inch | 1.44 MB (high density) |

The disk became smaller, but it held more.

**Worked example.** 2 sides × 80 tracks × 18 sectors × 512 bytes = 1,474,560 bytes, which is sold as 1.44 MB.

#### Zip disk

- **Feature:** a removable disk like a thick floppy, of 100, 250 or 750 MB.
- **Advantage:** held far more than a floppy.
- **Disadvantage:** needed its own drive, and was replaced by CDs and pen drives.
- **Used in:** backup in the 1990s.

### Optical discs: CD, DVD, Blu-ray and HVD

An **optical disc** is read with a **laser**. The surface has tiny **pits** and flat **lands** along one long spiral track.

![Reading an optical disc: a laser shines on pits and lands; a change between them is read as 1, no change as 0](/assets/diagrams/optical-disc-reading.svg)

*From the laser's side, a pit looks like a small bump, as drawn here.*

| Disc | Full name | Laser | Usual size |
|---|---|---|---|
| **CD** | Compact disc | Infrared, 780 nm | 700 MB |
| **DVD** | Digital versatile disc | Red, 650 nm | 4.7 GB (one layer), 8.5 GB (two) |
| **BD** | Blu-ray disc | Blue-violet, 405 nm | 25 GB (one layer), 50 GB (two) |
| **HVD** | Holographic versatile disc | Green and red together | Planned for terabytes; never sold widely |

**HVD in class notes:** the figures often given are up to **3.9 TB** and about 1 gigabit per second.

**Why does Blu-ray hold more?** Its laser has a **shorter wavelength**, so it can read smaller pits that are closer together.

**The letters after the name**

| Ending | Meaning | Examples |
|---|---|---|
| **-ROM** | Written in the factory; you can only read it | CD-ROM, DVD-ROM, BD-ROM |
| **-R** | **Recordable:** you can write it **once** | CD-R, DVD-R, BD-R |
| **-RW** or **-RE** | **Rewritable:** you can erase and write it many times | CD-RW, DVD-RW, BD-RE |

- **CD-R** uses a dye that the laser darkens for ever.
- **CD-RW** uses a metal layer that the laser can change between two states.
- **Advantages:** cheap, light, not harmed by magnets.
- **Disadvantages:** easily scratched, slower than a hard disk, small compared with an SSD.
- **Used in:** music, films, software, long-term copies.

### Associative memory

Ordinary memory asks "what is in box 5?". **Associative (content-addressable) memory** asks "which box holds 'Ravi'?" and checks all boxes at the same moment. A **key register** picks which bits to compare and a **match register** marks the boxes that match. It is fast but costly, so it is used for small jobs such as the TLB.

### Cache mapping, all three worked

Memory address 32 bits, cache 16 KB, block 16 bytes. Lines = 16 KB ÷ 16 = 1024.

![How a 32-bit address is split for direct, 4-way set associative and fully associative mapping](/assets/diagrams/cache-address-split.svg)

![Where memory block 12 may go in a cache of 8 lines: line 4 only, set 0 only, or any line](/assets/diagrams/cache-mapping.svg)

*Where block 12 may go in a small cache of 8 lines.*

| Mapping | Tag | Line or set | Offset |
|---|---|---|---|
| Direct | 18 | 10 (line) | 4 |
| 4-way set associative | 20 | 8 (256 sets) | 4 |
| Fully associative | 28 | 0 | 4 |

Offset = log₂ 16 = 4. For 4-way, 1024/4 = 256 sets = 2⁸. The tag is what is left of 32.

### Tag, line and word bits, worked

**Worked example.** Byte-addressed memory of 2¹⁵ bytes, blocks of 16 bytes, direct-mapped cache with 64 lines.

1. Word: 16 = 2⁴: **4** bits.
2. Line: 64 = 2⁶: **6** bits.
3. Tag: 15 − 6 − 4 = **5** bits.

**Dirty bit:** the page or block was changed after loading, so it must be written back. **Mapping:** the way main memory blocks are placed in the cache.

### Misses, replacement and writing

**Three kinds of miss:** **compulsory** (first time), **capacity** (cache too small), **conflict** (too many blocks want the same place).

```mermaid
flowchart TD
  W["CPU writes a word"] --> T["Write-through: cache and memory now"]
  W --> B["Write-back: cache now, memory later"]
```

**Replacement:** LRU, FIFO or random. Direct mapping has no choice to make.

**Writing:** **write-through** changes memory every time. **Write-back** marks the block with a **dirty bit** and writes it later. On a write miss, **write-allocate** brings the block in and **no-write-allocate** does not.

**Worked example.** Two cache levels: L1 hit 90% at 1 ns; L2 catches 80% of the rest at 10 ns; memory 100 ns. Average = 1 + 0.1 × (10 + 0.2 × 100) = 1 + 0.1 × 30 = **4 ns**.

### Ways to state memory performance

- **Hit ratio** = hits ÷ all requests. **Miss ratio** = 1 − hit ratio.
- **Hit time** and **miss penalty.** **Average time** = hit time + miss ratio × miss penalty.
- **Latency:** time to the first word. **Transfer rate (bandwidth):** data per second after that.
- **Cache trace:** a list of addresses used to test a cache design.

**Two formulas, read the question carefully:**

| Memory is asked | Average time |
|---|---|
| Only after a miss (hierarchical) | h × Tc + (1 − h)(Tc + Tm) |
| At the same time (simultaneous) | h × Tc + (1 − h) × Tm |

**Worked example.** h = 0.4, Tc = 15, Tm = 120. Hierarchical: 6 + 0.6 × 135 = 87 ns. Simultaneous: 6 + 72 = 78 ns.

The **CMOS** chip on a motherboard is a small RAM kept alive by a battery; it holds the date and set-up values.

### Working backwards from the average time

Some questions give the average and ask for the cache time or the hit ratio. Write the same formula and solve it.

**Worked example.** The average must be 28 ns. A miss takes 200 ns in total and the hit ratio is 0.9. How fast must the cache be?

1. 28 = 0.9 × Tc + 0.1 × 200
2. 28 − 20 = 8 = 0.9 × Tc
3. Tc = 8 ÷ 0.9 = **8.9 ns** (about)

**Worked example.** Cache 10 ns, a miss 110 ns in total, average 20 ns. What is the hit ratio?

1. 20 = 10h + 110(1 − h) = 110 − 100h
2. 100h = 90, so h = **0.9**

### Virtual memory and memory management hardware

The program uses **virtual addresses**. The **MMU** changes them to real ones with a **page table**, and the **TLB** remembers recent answers.

```mermaid
flowchart TD
  N0["Virtual address"] --> N1
  N1["In the TLB? Use it"] --> N2
  N2["Else look in the page table"] --> N3
  N3["In RAM? Get the frame"] --> N4
  N4["Else page fault: load from disk"]
```

**Worked example.** Virtual address 32 bits, page 4 KB = 2¹². Pages = 2²⁰. With 4-byte entries the page table is 4 MB for each process. This is why **multilevel** page tables are used.

**Tag bits of a TLB, worked.** Virtual address 32 bits, page 8 KB, TLB with 64 entries, 4-way set associative.

1. Offset: 8 KB = 2¹³, so 13 bits. The offset never goes into the TLB.
2. Page number: 32 − 13 = 19 bits.
3. Sets: 64 ÷ 4 = 16 = 2⁴, so 4 bits.
4. Tag: 19 − 4 = **15 bits**.

Protection bits in each entry say read, write or execute, so one program cannot spoil another.

## Examples

### Splitting an address for the cache

Offset from the block size, set or index from the number of sets, and the rest is the tag.

**1.** A 2-way set associative cache holds 4 KB in blocks of 32 bytes. Addresses have 24 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 32 = 5 bits
- Lines = 4 KB ÷ 32 = 128
- Sets = 128 ÷ 2 = 64, so set = 6 bits
- Tag = 24 − 6 − 5 = 13 bits
- **Tag 13, set 6, offset 5**

</details>

**2.** A fully associative cache holds 64 KB in blocks of 32 bytes. Addresses have 24 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 32 = 5 bits
- Lines = 64 KB ÷ 32 = 2,048
- There is only one set, so there are 0 set bits
- Tag = 24 − 0 − 5 = 19 bits
- **Tag 19, set 0, offset 5**

</details>

**3.** A 4-way set associative cache holds 2 KB in blocks of 64 bytes. Addresses have 16 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 64 = 6 bits
- Lines = 2 KB ÷ 64 = 32
- Sets = 32 ÷ 4 = 8, so set = 3 bits
- Tag = 16 − 3 − 6 = 7 bits
- **Tag 7, set 3, offset 6**

</details>

**4.** A direct mapped cache holds 8 KB in blocks of 32 bytes. Addresses have 16 bits. Find the tag, index and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 32 = 5 bits
- Lines = 8 KB ÷ 32 = 256
- Lines = 2⁸, so index = 8 bits
- Tag = 16 − 8 − 5 = 3 bits
- **Tag 3, index 8, offset 5**

</details>

**5.** A fully associative cache holds 32 KB in blocks of 16 bytes. Addresses have 20 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 16 = 4 bits
- Lines = 32 KB ÷ 16 = 2,048
- There is only one set, so there are 0 set bits
- Tag = 20 − 0 − 4 = 16 bits
- **Tag 16, set 0, offset 4**

</details>

**6.** A direct mapped cache holds 4 KB in blocks of 128 bytes. Addresses have 24 bits. Find the tag, index and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 128 = 7 bits
- Lines = 4 KB ÷ 128 = 32
- Lines = 2⁵, so index = 5 bits
- Tag = 24 − 5 − 7 = 12 bits
- **Tag 12, index 5, offset 7**

</details>

**7.** An 8-way set associative cache holds 256 KB in blocks of 64 bytes. Addresses have 20 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 64 = 6 bits
- Lines = 256 KB ÷ 64 = 4,096
- Sets = 4,096 ÷ 8 = 512, so set = 9 bits
- Tag = 20 − 9 − 6 = 5 bits
- **Tag 5, set 9, offset 6**

</details>

**8.** An 8-way set associative cache holds 64 KB in blocks of 128 bytes. Addresses have 24 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 128 = 7 bits
- Lines = 64 KB ÷ 128 = 512
- Sets = 512 ÷ 8 = 64, so set = 6 bits
- Tag = 24 − 6 − 7 = 11 bits
- **Tag 11, set 6, offset 7**

</details>

**9.** An 8-way set associative cache holds 16 KB in blocks of 128 bytes. Addresses have 16 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 128 = 7 bits
- Lines = 16 KB ÷ 128 = 128
- Sets = 128 ÷ 8 = 16, so set = 4 bits
- Tag = 16 − 4 − 7 = 5 bits
- **Tag 5, set 4, offset 7**

</details>

**10.** A fully associative cache holds 2 KB in blocks of 32 bytes. Addresses have 16 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 32 = 5 bits
- Lines = 2 KB ÷ 32 = 64
- There is only one set, so there are 0 set bits
- Tag = 16 − 0 − 5 = 11 bits
- **Tag 11, set 0, offset 5**

</details>

**11.** An 8-way set associative cache holds 2 KB in blocks of 8 bytes. Addresses have 32 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 8 = 3 bits
- Lines = 2 KB ÷ 8 = 256
- Sets = 256 ÷ 8 = 32, so set = 5 bits
- Tag = 32 − 5 − 3 = 24 bits
- **Tag 24, set 5, offset 3**

</details>

**12.** An 8-way set associative cache holds 8 KB in blocks of 64 bytes. Addresses have 32 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 64 = 6 bits
- Lines = 8 KB ÷ 64 = 128
- Sets = 128 ÷ 8 = 16, so set = 4 bits
- Tag = 32 − 4 − 6 = 22 bits
- **Tag 22, set 4, offset 6**

</details>

**13.** A 2-way set associative cache holds 16 KB in blocks of 128 bytes. Addresses have 16 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 128 = 7 bits
- Lines = 16 KB ÷ 128 = 128
- Sets = 128 ÷ 2 = 64, so set = 6 bits
- Tag = 16 − 6 − 7 = 3 bits
- **Tag 3, set 6, offset 7**

</details>

**14.** A direct mapped cache holds 4 KB in blocks of 8 bytes. Addresses have 20 bits. Find the tag, index and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 8 = 3 bits
- Lines = 4 KB ÷ 8 = 512
- Lines = 2⁹, so index = 9 bits
- Tag = 20 − 9 − 3 = 8 bits
- **Tag 8, index 9, offset 3**

</details>

**15.** A direct mapped cache holds 2 KB in blocks of 16 bytes. Addresses have 16 bits. Find the tag, index and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 16 = 4 bits
- Lines = 2 KB ÷ 16 = 128
- Lines = 2⁷, so index = 7 bits
- Tag = 16 − 7 − 4 = 5 bits
- **Tag 5, index 7, offset 4**

</details>

**16.** A fully associative cache holds 128 KB in blocks of 128 bytes. Addresses have 20 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 128 = 7 bits
- Lines = 128 KB ÷ 128 = 1,024
- There is only one set, so there are 0 set bits
- Tag = 20 − 0 − 7 = 13 bits
- **Tag 13, set 0, offset 7**

</details>

**17.** An 8-way set associative cache holds 256 KB in blocks of 64 bytes. Addresses have 24 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 64 = 6 bits
- Lines = 256 KB ÷ 64 = 4,096
- Sets = 4,096 ÷ 8 = 512, so set = 9 bits
- Tag = 24 − 9 − 6 = 9 bits
- **Tag 9, set 9, offset 6**

</details>

**18.** A 2-way set associative cache holds 256 KB in blocks of 128 bytes. Addresses have 24 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 128 = 7 bits
- Lines = 256 KB ÷ 128 = 2,048
- Sets = 2,048 ÷ 2 = 1,024, so set = 10 bits
- Tag = 24 − 10 − 7 = 7 bits
- **Tag 7, set 10, offset 7**

</details>

**19.** An 8-way set associative cache holds 128 KB in blocks of 32 bytes. Addresses have 24 bits. Find the tag, set and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 32 = 5 bits
- Lines = 128 KB ÷ 32 = 4,096
- Sets = 4,096 ÷ 8 = 512, so set = 9 bits
- Tag = 24 − 9 − 5 = 10 bits
- **Tag 10, set 9, offset 5**

</details>

**20.** A direct mapped cache holds 128 KB in blocks of 64 bytes. Addresses have 24 bits. Find the tag, index and offset bits.

<details><summary>Show the working</summary>

- Offset = log₂ 64 = 6 bits
- Lines = 128 KB ÷ 64 = 2,048
- Lines = 2¹¹, so index = 11 bits
- Tag = 24 − 11 − 6 = 7 bits
- **Tag 7, index 11, offset 6**

</details>

### Average memory access time

Read the question for the order: one after the other (hierarchical), or both together (simultaneous).

**1.** Cache time is 1 ns, main memory time is 50 ns, and the hit ratio is 0.96. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 1 ns and a miss costs 50 ns.
- 0.96 × 1 + 0.04 × 50
- **2.96 ns**

</details>

**2.** Cache time is 1 ns, main memory time is 50 ns, and the hit ratio is 0.95. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 1 ns and a miss costs 50 ns.
- 0.95 × 1 + 0.05 × 50
- **3.45 ns**

</details>

**3.** Cache time is 2 ns, main memory time is 100 ns, and the hit ratio is 0.9. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 2 ns and a miss costs 100 ns.
- 0.9 × 2 + 0.1 × 100
- **11.8 ns**

</details>

**4.** Cache time is 5 ns, main memory time is 200 ns, and the hit ratio is 0.98. Find the average access time when memory is tried only after the cache misses.

<details><summary>Show the working</summary>

- Every access pays for the cache. Misses also pay for memory.
- 5 + 0.02 × 200
- **9 ns**

</details>

**5.** Cache time is 15 ns, main memory time is 150 ns, and the hit ratio is 0.85. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 15 ns and a miss costs 150 ns.
- 0.85 × 15 + 0.15 × 150
- **35.25 ns**

</details>

**6.** Cache time is 5 ns, main memory time is 150 ns, and the hit ratio is 0.98. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 5 ns and a miss costs 150 ns.
- 0.98 × 5 + 0.02 × 150
- **7.9 ns**

</details>

**7.** Cache time is 2 ns, main memory time is 50 ns, and the hit ratio is 0.98. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 2 ns and a miss costs 50 ns.
- 0.98 × 2 + 0.02 × 50
- **2.96 ns**

</details>

**8.** Cache time is 15 ns, main memory time is 100 ns, and the hit ratio is 0.92. Find the average access time when memory is tried only after the cache misses.

<details><summary>Show the working</summary>

- Every access pays for the cache. Misses also pay for memory.
- 15 + 0.08 × 100
- **23 ns**

</details>

**9.** Cache time is 20 ns, main memory time is 200 ns, and the hit ratio is 0.96. Find the average access time when memory is tried only after the cache misses.

<details><summary>Show the working</summary>

- Every access pays for the cache. Misses also pay for memory.
- 20 + 0.04 × 200
- **28 ns**

</details>

**10.** Cache time is 10 ns, main memory time is 80 ns, and the hit ratio is 0.98. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 10 ns and a miss costs 80 ns.
- 0.98 × 10 + 0.02 × 80
- **11.4 ns**

</details>

**11.** Cache time is 10 ns, main memory time is 100 ns, and the hit ratio is 0.92. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 10 ns and a miss costs 100 ns.
- 0.92 × 10 + 0.08 × 100
- **17.2 ns**

</details>

**12.** Cache time is 20 ns, main memory time is 100 ns, and the hit ratio is 0.99. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 20 ns and a miss costs 100 ns.
- 0.99 × 20 + 0.01 × 100
- **20.8 ns**

</details>

**13.** Cache time is 20 ns, main memory time is 200 ns, and the hit ratio is 0.92. Find the average access time when memory is tried only after the cache misses.

<details><summary>Show the working</summary>

- Every access pays for the cache. Misses also pay for memory.
- 20 + 0.08 × 200
- **36 ns**

</details>

**14.** Cache time is 10 ns, main memory time is 50 ns, and the hit ratio is 0.95. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 10 ns and a miss costs 50 ns.
- 0.95 × 10 + 0.05 × 50
- **12 ns**

</details>

**15.** Cache time is 2 ns, main memory time is 200 ns, and the hit ratio is 0.95. Find the average access time when memory is tried only after the cache misses.

<details><summary>Show the working</summary>

- Every access pays for the cache. Misses also pay for memory.
- 2 + 0.05 × 200
- **12 ns**

</details>

**16.** Cache time is 20 ns, main memory time is 80 ns, and the hit ratio is 0.85. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 20 ns and a miss costs 80 ns.
- 0.85 × 20 + 0.15 × 80
- **29 ns**

</details>

**17.** Cache time is 20 ns, main memory time is 200 ns, and the hit ratio is 0.98. Find the average access time when memory is tried only after the cache misses.

<details><summary>Show the working</summary>

- Every access pays for the cache. Misses also pay for memory.
- 20 + 0.02 × 200
- **24 ns**

</details>

**18.** Cache time is 5 ns, main memory time is 150 ns, and the hit ratio is 0.98. Find the average access time when memory is tried only after the cache misses.

<details><summary>Show the working</summary>

- Every access pays for the cache. Misses also pay for memory.
- 5 + 0.02 × 150
- **8 ns**

</details>

**19.** Cache time is 2 ns, main memory time is 100 ns, and the hit ratio is 0.92. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 2 ns and a miss costs 100 ns.
- 0.92 × 2 + 0.08 × 100
- **9.84 ns**

</details>

**20.** Cache time is 2 ns, main memory time is 200 ns, and the hit ratio is 0.9. Find the average access time when memory is tried at the same time as the cache.

<details><summary>Show the working</summary>

- A hit costs 2 ns and a miss costs 200 ns.
- 0.9 × 2 + 0.1 × 200
- **21.8 ns**

</details>

### Disk capacity and time

Capacity = surfaces × tracks × sectors × bytes. Average rotation wait = half a turn.

**1.** A disk turns at 12,000 rpm with 256 sectors on each track. How long does it take to read one sector that is already under the head?

<details><summary>Show the working</summary>

- One turn = 5 ms
- 5 ÷ 256 sectors
- **0.02 ms**

</details>

**2.** A disk has 3 platters used on both sides, 2048 tracks on each surface, 256 sectors on each track and 512 bytes in each sector. Find its capacity.

<details><summary>Show the working</summary>

- Surfaces = 3 × 2 = 6
- 6 × 2048 × 256 × 512 = 1,610,612,736 bytes
- **1,536 MB** (1 MB = 2²⁰ bytes)

</details>

**3.** A disk turns at 7,200 rpm with 64 sectors on each track. How long does it take to read one sector that is already under the head?

<details><summary>Show the working</summary>

- One turn = 8.33 ms
- 8.33 ÷ 64 sectors
- **0.13 ms**

</details>

**4.** A disk turns at 7,200 rpm and its average seek time is 3 ms. Find the average time to reach a sector.

<details><summary>Show the working</summary>

- One turn = 60,000 ÷ 7,200 = 8.33 ms
- Average wait = half a turn = 4.17 ms
- 3 + 4.17 = **7.17 ms**

</details>

**5.** A disk turns at 15,000 rpm with 128 sectors on each track. How long does it take to read one sector that is already under the head?

<details><summary>Show the working</summary>

- One turn = 4 ms
- 4 ÷ 128 sectors
- **0.031 ms**

</details>

**6.** A disk turns at 15,000 rpm with 32 sectors on each track. How long does it take to read one sector that is already under the head?

<details><summary>Show the working</summary>

- One turn = 4 ms
- 4 ÷ 32 sectors
- **0.125 ms**

</details>

**7.** A disk turns at 3,600 rpm with 128 sectors on each track. How long does it take to read one sector that is already under the head?

<details><summary>Show the working</summary>

- One turn = 16.67 ms
- 16.67 ÷ 128 sectors
- **0.13 ms**

</details>

**8.** A disk has 5 platters used on both sides, 1024 tracks on each surface, 32 sectors on each track and 512 bytes in each sector. Find its capacity.

<details><summary>Show the working</summary>

- Surfaces = 5 × 2 = 10
- 10 × 1024 × 32 × 512 = 167,772,160 bytes
- **160 MB** (1 MB = 2²⁰ bytes)

</details>

**9.** A disk has 1 platter used on both sides, 1024 tracks on each surface, 64 sectors on each track and 512 bytes in each sector. Find its capacity.

<details><summary>Show the working</summary>

- Surfaces = 1 × 2 = 2
- 2 × 1024 × 64 × 512 = 67,108,864 bytes
- **64 MB** (1 MB = 2²⁰ bytes)

</details>

**10.** A disk has 1 platter used on both sides, 512 tracks on each surface, 64 sectors on each track and 512 bytes in each sector. Find its capacity.

<details><summary>Show the working</summary>

- Surfaces = 1 × 2 = 2
- 2 × 512 × 64 × 512 = 33,554,432 bytes
- **32 MB** (1 MB = 2²⁰ bytes)

</details>

**11.** A disk turns at 6,000 rpm with 32 sectors on each track. How long does it take to read one sector that is already under the head?

<details><summary>Show the working</summary>

- One turn = 10 ms
- 10 ÷ 32 sectors
- **0.312 ms**

</details>

**12.** A disk turns at 5,400 rpm with 63 sectors on each track. How long does it take to read one sector that is already under the head?

<details><summary>Show the working</summary>

- One turn = 11.11 ms
- 11.11 ÷ 63 sectors
- **0.176 ms**

</details>

**13.** A disk turns at 3,600 rpm with 63 sectors on each track. How long does it take to read one sector that is already under the head?

<details><summary>Show the working</summary>

- One turn = 16.67 ms
- 16.67 ÷ 63 sectors
- **0.265 ms**

</details>

**14.** A disk turns at 3,600 rpm with 64 sectors on each track. How long does it take to read one sector that is already under the head?

<details><summary>Show the working</summary>

- One turn = 16.67 ms
- 16.67 ÷ 64 sectors
- **0.26 ms**

</details>

**15.** A disk has 1 platter used on both sides, 4096 tracks on each surface, 63 sectors on each track and 512 bytes in each sector. Find its capacity.

<details><summary>Show the working</summary>

- Surfaces = 1 × 2 = 2
- 2 × 4096 × 63 × 512 = 264,241,152 bytes
- **252 MB** (1 MB = 2²⁰ bytes)

</details>

**16.** A disk turns at 5,400 rpm with 64 sectors on each track. How long does it take to read one sector that is already under the head?

<details><summary>Show the working</summary>

- One turn = 11.11 ms
- 11.11 ÷ 64 sectors
- **0.174 ms**

</details>

**17.** A disk has 2 platters used on both sides, 2048 tracks on each surface, 256 sectors on each track and 512 bytes in each sector. Find its capacity.

<details><summary>Show the working</summary>

- Surfaces = 2 × 2 = 4
- 4 × 2048 × 256 × 512 = 1,073,741,824 bytes
- **1,024 MB** (1 MB = 2²⁰ bytes)

</details>

**18.** A disk has 2 platters used on both sides, 512 tracks on each surface, 128 sectors on each track and 512 bytes in each sector. Find its capacity.

<details><summary>Show the working</summary>

- Surfaces = 2 × 2 = 4
- 4 × 512 × 128 × 512 = 134,217,728 bytes
- **128 MB** (1 MB = 2²⁰ bytes)

</details>

**19.** A disk has 2 platters used on both sides, 256 tracks on each surface, 64 sectors on each track and 512 bytes in each sector. Find its capacity.

<details><summary>Show the working</summary>

- Surfaces = 2 × 2 = 4
- 4 × 256 × 64 × 512 = 33,554,432 bytes
- **32 MB** (1 MB = 2²⁰ bytes)

</details>

**20.** A disk has 4 platters used on both sides, 4096 tracks on each surface, 128 sectors on each track and 512 bytes in each sector. Find its capacity.

<details><summary>Show the working</summary>

- Surfaces = 4 × 2 = 8
- 8 × 4096 × 128 × 512 = 2,147,483,648 bytes
- **2,048 MB** (1 MB = 2²⁰ bytes)

</details>

### Cache hits with LRU and FIFO

LRU throws out the block not used for the longest time. FIFO throws out the block that came first.

**1.** A fully associative cache has 4 empty lines and uses FIFO. Blocks are asked for in this order: 7, 6, 1, 1, 3, 6, 4, 3, 1. How many hits are there?

<details><summary>Show the working</summary>

- 7 miss; 6 miss; 1 miss; 1 hit; 3 miss; 6 hit; 4 miss, 7 leaves; 3 hit; 1 hit
- **4 hits, 5 misses**, hit ratio 0.44

</details>

**2.** A fully associative cache has 3 empty lines and uses FIFO. Blocks are asked for in this order: 3, 3, 6, 3, 5, 6, 3, 4, 7. How many hits are there?

<details><summary>Show the working</summary>

- 3 miss; 3 hit; 6 miss; 3 hit; 5 miss; 6 hit; 3 hit; 4 miss, 3 leaves; 7 miss, 6 leaves
- **4 hits, 5 misses**, hit ratio 0.44

</details>

**3.** A fully associative cache has 4 empty lines and uses LRU. Blocks are asked for in this order: 5, 1, 5, 4, 2, 4, 5, 2, 1. How many hits are there?

<details><summary>Show the working</summary>

- 5 miss; 1 miss; 5 hit; 4 miss; 2 miss; 4 hit; 5 hit; 2 hit; 1 hit
- **5 hits, 4 misses**, hit ratio 0.56

</details>

**4.** A fully associative cache has 4 empty lines and uses FIFO. Blocks are asked for in this order: 6, 5, 6, 7, 5, 5, 1, 2, 4. How many hits are there?

<details><summary>Show the working</summary>

- 6 miss; 5 miss; 6 hit; 7 miss; 5 hit; 5 hit; 1 miss; 2 miss, 6 leaves; 4 miss, 5 leaves
- **3 hits, 6 misses**, hit ratio 0.33

</details>

**5.** A fully associative cache has 3 empty lines and uses FIFO. Blocks are asked for in this order: 1, 6, 2, 4, 1, 1, 7, 4, 3. How many hits are there?

<details><summary>Show the working</summary>

- 1 miss; 6 miss; 2 miss; 4 miss, 1 leaves; 1 miss, 6 leaves; 1 hit; 7 miss, 2 leaves; 4 hit; 3 miss, 4 leaves
- **2 hits, 7 misses**, hit ratio 0.22

</details>

**6.** A fully associative cache has 3 empty lines and uses FIFO. Blocks are asked for in this order: 4, 4, 4, 3, 6, 3, 2, 4, 3. How many hits are there?

<details><summary>Show the working</summary>

- 4 miss; 4 hit; 4 hit; 3 miss; 6 miss; 3 hit; 2 miss, 4 leaves; 4 miss, 3 leaves; 3 miss, 6 leaves
- **3 hits, 6 misses**, hit ratio 0.33

</details>

**7.** A fully associative cache has 3 empty lines and uses FIFO. Blocks are asked for in this order: 1, 2, 5, 6, 5, 2, 3, 6, 1. How many hits are there?

<details><summary>Show the working</summary>

- 1 miss; 2 miss; 5 miss; 6 miss, 1 leaves; 5 hit; 2 hit; 3 miss, 2 leaves; 6 hit; 1 miss, 5 leaves
- **3 hits, 6 misses**, hit ratio 0.33

</details>

**8.** A fully associative cache has 3 empty lines and uses FIFO. Blocks are asked for in this order: 2, 7, 3, 7, 1, 1, 6, 5, 7. How many hits are there?

<details><summary>Show the working</summary>

- 2 miss; 7 miss; 3 miss; 7 hit; 1 miss, 2 leaves; 1 hit; 6 miss, 7 leaves; 5 miss, 3 leaves; 7 miss, 1 leaves
- **2 hits, 7 misses**, hit ratio 0.22

</details>

**9.** A fully associative cache has 4 empty lines and uses LRU. Blocks are asked for in this order: 2, 4, 2, 6, 4, 6, 1, 2, 5. How many hits are there?

<details><summary>Show the working</summary>

- 2 miss; 4 miss; 2 hit; 6 miss; 4 hit; 6 hit; 1 miss; 2 hit; 5 miss, 4 leaves
- **4 hits, 5 misses**, hit ratio 0.44

</details>

**10.** A fully associative cache has 3 empty lines and uses FIFO. Blocks are asked for in this order: 7, 1, 2, 4, 2, 5, 7, 7, 7. How many hits are there?

<details><summary>Show the working</summary>

- 7 miss; 1 miss; 2 miss; 4 miss, 7 leaves; 2 hit; 5 miss, 1 leaves; 7 miss, 2 leaves; 7 hit; 7 hit
- **3 hits, 6 misses**, hit ratio 0.33

</details>

**11.** A fully associative cache has 4 empty lines and uses LRU. Blocks are asked for in this order: 1, 3, 6, 3, 6, 6, 1, 7, 1. How many hits are there?

<details><summary>Show the working</summary>

- 1 miss; 3 miss; 6 miss; 3 hit; 6 hit; 6 hit; 1 hit; 7 miss; 1 hit
- **5 hits, 4 misses**, hit ratio 0.56

</details>

**12.** A fully associative cache has 4 empty lines and uses LRU. Blocks are asked for in this order: 3, 3, 2, 4, 2, 1, 5, 3, 6. How many hits are there?

<details><summary>Show the working</summary>

- 3 miss; 3 hit; 2 miss; 4 miss; 2 hit; 1 miss; 5 miss, 3 leaves; 3 miss, 4 leaves; 6 miss, 2 leaves
- **2 hits, 7 misses**, hit ratio 0.22

</details>

**13.** A fully associative cache has 3 empty lines and uses FIFO. Blocks are asked for in this order: 1, 1, 5, 5, 1, 5, 6, 4, 5. How many hits are there?

<details><summary>Show the working</summary>

- 1 miss; 1 hit; 5 miss; 5 hit; 1 hit; 5 hit; 6 miss; 4 miss, 1 leaves; 5 hit
- **5 hits, 4 misses**, hit ratio 0.56

</details>

**14.** A fully associative cache has 4 empty lines and uses FIFO. Blocks are asked for in this order: 6, 6, 1, 7, 4, 3, 4, 6, 4. How many hits are there?

<details><summary>Show the working</summary>

- 6 miss; 6 hit; 1 miss; 7 miss; 4 miss; 3 miss, 6 leaves; 4 hit; 6 miss, 1 leaves; 4 hit
- **3 hits, 6 misses**, hit ratio 0.33

</details>

**15.** A fully associative cache has 4 empty lines and uses FIFO. Blocks are asked for in this order: 2, 2, 4, 5, 6, 1, 5, 6, 3. How many hits are there?

<details><summary>Show the working</summary>

- 2 miss; 2 hit; 4 miss; 5 miss; 6 miss; 1 miss, 2 leaves; 5 hit; 6 hit; 3 miss, 4 leaves
- **3 hits, 6 misses**, hit ratio 0.33

</details>

**16.** A fully associative cache has 4 empty lines and uses LRU. Blocks are asked for in this order: 1, 6, 5, 7, 2, 2, 5, 3, 1. How many hits are there?

<details><summary>Show the working</summary>

- 1 miss; 6 miss; 5 miss; 7 miss; 2 miss, 1 leaves; 2 hit; 5 hit; 3 miss, 6 leaves; 1 miss, 7 leaves
- **2 hits, 7 misses**, hit ratio 0.22

</details>

**17.** A fully associative cache has 3 empty lines and uses LRU. Blocks are asked for in this order: 3, 1, 4, 4, 1, 5, 4, 4, 6. How many hits are there?

<details><summary>Show the working</summary>

- 3 miss; 1 miss; 4 miss; 4 hit; 1 hit; 5 miss, 3 leaves; 4 hit; 4 hit; 6 miss, 1 leaves
- **4 hits, 5 misses**, hit ratio 0.44

</details>

**18.** A fully associative cache has 3 empty lines and uses LRU. Blocks are asked for in this order: 2, 5, 3, 3, 1, 2, 7, 5, 5. How many hits are there?

<details><summary>Show the working</summary>

- 2 miss; 5 miss; 3 miss; 3 hit; 1 miss, 2 leaves; 2 miss, 5 leaves; 7 miss, 3 leaves; 5 miss, 1 leaves; 5 hit
- **2 hits, 7 misses**, hit ratio 0.22

</details>

**19.** A fully associative cache has 4 empty lines and uses FIFO. Blocks are asked for in this order: 7, 7, 1, 6, 1, 1, 6, 5, 4. How many hits are there?

<details><summary>Show the working</summary>

- 7 miss; 7 hit; 1 miss; 6 miss; 1 hit; 1 hit; 6 hit; 5 miss; 4 miss, 7 leaves
- **4 hits, 5 misses**, hit ratio 0.44

</details>

**20.** A fully associative cache has 4 empty lines and uses FIFO. Blocks are asked for in this order: 3, 3, 6, 7, 4, 1, 4, 4, 4. How many hits are there?

<details><summary>Show the working</summary>

- 3 miss; 3 hit; 6 miss; 7 miss; 4 miss; 1 miss, 3 leaves; 4 hit; 4 hit; 4 hit
- **4 hits, 5 misses**, hit ratio 0.44

</details>

## Remember

### Memory hierarchy

```mermaid
flowchart TD
  R["Registers: under 1 ns"] --> C["Cache: about 1 to 20 ns"]
  C --> M["Main memory: about 100 ns"]
  M --> S["SSD: about 100 µs"]
  S --> H["Hard disk: about 10 ms"]
```

Going down: larger, cheaper per bit, slower. It works because of **locality**: *temporal* (used again soon) and *spatial* (neighbours are used soon).

**Average access time.** With hit time h, miss rate m and miss penalty p: **h + m × p**. For 1 ns, 5%, 100 ns: **6 ns**.

**Trap.** Read the question. In *simultaneous* access, time = H·Tc + (1 − H)·Tm. In *hierarchical* access, time = H·Tc + (1 − H)(Tc + Tm).

### Cache mapping

**Start here.** The cache is smaller than memory, so where may a block go?

| Mapping | A block may go to | Theatre seats |
|---|---|---|
| Direct | One line: block mod lines | Numbered seat |
| Fully associative | Any line | Sit anywhere |
| k-way set | Any of k lines in one set: block mod sets | Numbered row, any seat |

**Worked example.** 32-bit addresses, 64 KB cache, 64-byte blocks. The cache has 1,024 lines.

| | Tag | Line or set | Offset |
|---|---|---|---|
| Direct | 16 | 10 | 6 |
| 4-way (256 sets) | 18 | 8 | 6 |
| Fully associative | 26 | – | 6 |

- **Misses (3 Cs):** compulsory (first use), capacity (cache too small), conflict (mapping). A fully associative cache has no conflict misses.
- **Write-through:** write to both. **Write-back:** write to memory only when a *dirty* block leaves.
- **On a write miss:** write-back usually goes with *write-allocate*; write-through with *no-write-allocate*.
- **Replacement:** LRU, FIFO, random. Direct mapping needs none.

### Associative memory

It is searched by **content**, not by address: "who has this tag?" All words are compared at once. It is fast but costly, and is used in the TLB and in cache tags. The *argument* register holds the search word, and the *key* register masks parts of it.

### Virtual memory

Programs use logical addresses. Hardware changes them to physical ones through a page table. The **TLB** keeps recent translations.

**Worked example.** TLB 10 ns, memory 100 ns, TLB hit rate 90%, one-level page table: 0.9 × 110 + 0.1 × 210 = **120 ns**.

More in [Unit 5](/content/paper-2/unit-05/unit.md). The memory management unit also checks protection: read, write, execute.

**Auxiliary memory.** Disk time = seek + rotational delay (half a turn on average) + transfer. At 7,200 rpm, half a turn is 60/7200/2 s = **4.17 ms**.

**Interleaving:** put neighbouring addresses in different modules, so that their accesses overlap.

## Recall

**A direct-mapped cache has 128 lines. In which line does block 1,000 go?**

**104**. 1000 − 7 × 128.

---

**A 2-way cache of 32 KB has 32-byte blocks. How many sets are there?**

**512**. 1,024 blocks ÷ 2.
