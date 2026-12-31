# Computer basics and terminology

## Start

### The idea in one minute

A kitchen takes vegetables (input), cooks them (process), keeps some in the fridge (storage) and serves a dish (output). A computer does the same with data.

### Words you need first

| Word | Meaning |
|---|---|
| **Hardware** | parts you can touch |
| **Software** | instructions |
| **CPU** | the part that carries out instructions |
| **RAM** | quick working memory, lost when power goes |
| **ROM** | memory that keeps its content |
| **Bit** | 0 or 1 |
| **Byte** | 8 bits |

### The whole picture

```mermaid
flowchart LR
N0["Input"]
N1["Process in the CPU"]
N2["Output"]
N0 --> N1
N1 --> N2
```

### What ICT means

Information and Communication Technology: all tools that store, change and send information, from radio to smartphone.

**Advantages**

- Speed
- Reach
- Easy sharing

**Disadvantages and limits**

- **Digital divide:** not all have access
- Health and privacy risks

**Where it is used**

- Education, banking, health, government

### Types of computers: the basics

By working: analog measures, digital counts, hybrid does both. By size: micro, mini, mainframe, super. By purpose: general or special.

**Example:** A petrol pump measures the flow and calculates the price: hybrid.

**Where it is used**

- **Bank payments:** mainframe
- **Weather forecast:** supercomputer
- **Your work:** microcomputer

> **Common mistake:** A microcomputer is smaller than a minicomputer.

### Input and output devices

Input devices bring data in: keyboard, mouse, scanner, microphone. Output devices bring results out: monitor, printer, speaker.

**Where it is used**

- Choosing equipment for a classroom or an office

> **Common mistake:** A touch screen is both.

### Memory and storage

RAM is your desk: quick but cleared at the end of the day. A disk is your cupboard: slower but it keeps things.

**Main points**

- **Order of speed:** registers, cache, RAM, SSD, hard disk
- **Sizes:** KB, MB, GB, TB, each about a thousand times the last

**Advantages**

- **RAM:** fast
- **Disk:** large, keeps data

**Disadvantages and limits**

- **RAM:** empties when power goes
- **Disk:** slower

### Software: the basics

System software runs the machine (Windows, Linux, Android). Application software does your work (word processor, browser).

**Main points**

- **Open source:** anyone can see and change the code
- **Proprietary:** owned by a company

**Where it is used**

- System software runs the machine; application software does your work

### Number systems: the basics

Computers use base 2 because a switch has two states. Base 8 and base 16 are short ways to write base 2.

**Example:** 1101 in base 2 = 8 + 4 + 0 + 1 = 13.

**Where it is used**

- Colours, addresses, machine code

### Common abbreviations

Learn the full form together with the use.

**Main points**

- **URL:** address of a page
- **HTTP:** rules for sending pages
- **PDF:** fixed-layout file
- **OCR:** turns a picture of text into text
- **GPS:** finds position
- **USB:** connects devices

**Advantages**

- Easy marks if you learn a few each day

### Security words

A virus joins a file, a worm spreads alone, phishing tricks you into giving secrets, and a firewall checks traffic.

**Where it is used**

- Strong passwords, updates, backups and care with links

## Lesson

### About this topic

The risk is in full forms and in simple definitions, so practise those.

### What is ICT?

**Start here.** ICT is every technology that helps to *create, store, process, send and share* information: from radio to a cloud service. IT is about processing; the C adds **communication**.

```mermaid
flowchart LR
  I[Input] --> P["CPU: control unit, ALU, registers"] --> O[Output]
  P <--> M["Main memory: RAM, ROM"]
  M <--> S[Secondary storage]
```

| Generation | Technology | Years (about) |
|---|---|---|
| 1 | Vacuum tube | 1940–56 |
| 2 | Transistor | 1956–63 |
| 3 | Integrated circuit | 1964–71 |
| 4 | Microprocessor (VLSI) | 1971 on |
| 5 | Artificial intelligence | Present and future |

### Types of computers

Computers are grouped in three ways: by **how they work**, by **size and power**, and by **purpose**. The sheet shows every type. Each one is explained with its own picture below.

![Types of computer in one picture. By working: analog, digital, hybrid. By size: micro, mini, mainframe, super. By purpose: general, special. Other names: workstation, server, embedded](/assets/diagrams/computer-types-sheet.svg)

```mermaid
flowchart LR
  C["Computers"] --> W["By working"]
  C --> S["By size"]
  C --> P["By purpose"]
  W --> W1["Analog, digital, hybrid"]
  S --> S1["Micro, mini, mainframe, super"]
  P --> P1["General, special"]
```

**1. By how they work**

| | Analog | Digital | Hybrid |
|---|---|---|---|
| Handles | Values that change smoothly: speed, pressure, temperature | Separate values, 0 and 1 | Both |
| Main job | **Measures** | **Counts** and calculates | Measures, then calculates |
| Accuracy | Lower | High | High |
| Memory | Little or none | Large | Yes |
| Examples | Needle speedometer, slide rule | Laptop, phone, calculator | Patient monitor in a hospital, petrol pump, flight simulator, factory process control |

*Picture it.* A clock with moving hands shows time smoothly: analog. A clock with number digits jumps from 10:41 to 10:42: digital.

*Hybrid example.* A hospital monitor picks up the heartbeat as a smooth signal, changes it to numbers, and sounds an alarm if the rate is unsafe.

**2. By size and power**

| Type | Users | Where it is used | Examples |
|---|---|---|---|
| **Microcomputer** (personal computer) | Usually one | Home, office, classroom | Desktop, laptop, tablet, phone |
| **Minicomputer** (midrange) | Tens to a few hundred | Small and medium firms, laboratories | DEC PDP-8 and PDP-11, IBM AS/400 |
| **Mainframe** | Thousands at the same time | Banks, railway booking, insurance, census | IBM Z series |
| **Supercomputer** | A few very large jobs | Weather forecast, space, nuclear and medical research | PARAM (India, C-DAC), Cray, Frontier |

**Order of power:** micro < mini < mainframe < super.

**Mainframe or supercomputer?** A mainframe does **very many small jobs** together, such as bank payments. A supercomputer does **one huge calculation** as fast as possible. Its speed is given in **FLOPS** (floating-point operations per second); a mainframe's is often given in **MIPS** (million instructions per second).

**Other names you will meet**

- **Workstation:** a strong single-user computer for design, engineering and film work.
- **Server:** a computer that gives a service (files, web pages, mail) to other computers.
- **Embedded computer:** a small computer inside another machine, such as a washing machine or a car.

**3. By purpose**

- **General purpose:** does many jobs when you change the program, like a laptop.
- **Special purpose:** made for one job, like a cash machine or a traffic-light controller. It is quick at that job but cannot easily do another.

**Exam trap.** "Mini" does not mean the smallest. A **micro**computer is smaller than a **mini**computer.

### Analog computer

![Analog computer: a needle speedometer, a thermometer and a smooth signal](/assets/diagrams/computer-analog.svg)

An **analog computer** works with values that change smoothly, such as speed, heat, pressure or voltage. It does not count. It **measures**, and shows the result on a dial or a scale.

- **Features:** works with a continuous signal, gives the result at once, has little or no memory
- **Advantages:** very fast for the one job it does; good for things that change all the time; no need to turn the signal into numbers
- **Disadvantages:** less exact, because you read a needle; hard to store results; each machine does only one kind of work
- **Uses:** measuring in vehicles, laboratories and factories
- **Examples:** needle speedometer, mercury thermometer, slide rule, planimeter, and the differential analyser of the 1930s, which solved equations with turning wheels

**Exam note.** Books give the thermometer and the speedometer as examples of analog computers. Strictly, they are analog **measuring instruments**. Choose them if the question asks for an analog example. A thermometer with a number display is digital.

### Digital computer

![Digital computer: a calculator, and a signal that is only 0 or 1](/assets/diagrams/computer-digital.svg)

A **digital computer** turns everything into the two digits **0 and 1**. It **counts** and calculates with them. Almost every computer you use is digital.

- **Features:** works with separate values, follows a stored program, has a large memory
- **Advantages:** exact; stores a lot; one machine can do many jobs; data can be copied without loss
- **Disadvantages:** a real signal such as sound must first be changed into numbers; it needs programs; a very small rounding error is possible
- **Uses:** office work, banking, teaching, internet, science
- **Examples:** laptop, desktop, phone, calculator, digital watch, mainframe

**Main parts of a digital computer**

```mermaid
flowchart LR
  I["Input: keyboard, mouse"] --> C["CPU: control unit and ALU"]
  C --> O["Output: screen, printer"]
  C <--> M["Memory: RAM"]
  M <--> S["Storage: SSD, hard disk"]
```

**Micro, mini, mainframe and super are all sizes of digital computer.** So one machine can have three names: a laptop is digital by working, micro by size and general by purpose.

### Hybrid computer

![Hybrid computer: a hospital patient monitor that shows a smooth heartbeat wave and exact numbers](/assets/diagrams/computer-hybrid.svg)

A **hybrid computer** has both parts. The analog part **measures** a smooth signal. The digital part **calculates**, stores and shows numbers.

- **Features:** takes in a smooth signal and gives an exact number; works at the same moment as the event (real time)
- **Advantages:** joins the speed of analog with the accuracy and memory of digital
- **Disadvantages:** costly; harder to build and repair; usually made for one job
- **Uses:** hospitals, aircraft, petrol stations, factories, weather and defence
- **Examples:** patient monitor in intensive care, petrol pump, flight simulator, control of a chemical plant

**How the two parts meet**

```mermaid
flowchart LR
  A["Heartbeat: smooth signal"] --> B["ADC: analog to digital"]
  B --> C["Digital part calculates"]
  C --> D["72 beats a minute"]
  C --> E["DAC: digital to analog"]
  E --> F["Alarm sound"]
```

**ADC** is an analog-to-digital converter. **DAC** does the reverse.

**Three questions to find the type**

| Ask | Yes means |
|---|---|
| Does it only show a needle or a level? | Analog |
| Does it work only with numbers? | Digital |
| Does it sense a smooth signal **and** calculate with numbers? | Hybrid |

### Microcomputer

![Microcomputers: a desktop, a laptop, a tablet and a phone](/assets/diagrams/computer-micro.svg)

A **microcomputer** is small and has a **microprocessor**, a whole CPU on one chip. It is also called a personal computer (PC).

- **Features:** usually one user at a time; fits on a desk, in a bag or in a hand
- **Advantages:** cheap, small, easy to use
- **Disadvantages:** less power and storage than the larger types
- **Uses:** home, school, office, shops
- **Examples:** desktop, laptop, tablet, smartphone; early ones are the Altair 8800, the Apple II and the IBM PC

### Minicomputer

![Minicomputer: one cabinet with lights, switches and tape reels, beside a person](/assets/diagrams/computer-mini.svg)

A **minicomputer** stands between the micro and the mainframe. Tens to a few hundred people can use it together. It is also called a **midrange** computer.

- **Features:** many users, as large as a cupboard
- **Advantages:** costs much less than a mainframe; many people share it
- **Disadvantages:** less power than a mainframe; mostly replaced by servers today
- **Uses:** laboratories, factories, smaller firms
- **Examples:** DEC PDP-8, PDP-11 and VAX, IBM AS/400

**Do not be misled by the name.** Some charts show a tiny laptop above the word "minicomputer". That is wrong: a tiny laptop is a **micro**computer. The first minicomputers were "mini" only beside the room-sized machines of the 1960s.

### Mainframe computer

![Mainframe: a row of tall cabinets beside a person](/assets/diagrams/computer-mainframe.svg)

A **mainframe** serves thousands of users and handles a very large number of small jobs together. It is built to run without a stop.

- **Features:** very large memory, many users, very high reliability
- **Advantages:** handles huge amounts of data safely; parts can often be changed while it runs
- **Disadvantages:** very costly; needs a cooled room and trained staff
- **Uses:** banks, railway and airline booking, insurance, census
- **Examples:** IBM System/360 (1964), IBM Z series

### Supercomputer

![Supercomputer: many rows of cabinets that fill a hall; a person looks small beside them](/assets/diagrams/computer-super.svg)

A **supercomputer** is the fastest type. Many thousands of processors work on **one** huge problem together. This is called parallel processing.

- **Features:** speed measured in FLOPS; fills a hall
- **Advantages:** solves problems that would take other computers years
- **Disadvantages:** extremely costly; uses a great deal of electricity and cooling; needs special programs
- **Uses:** weather and climate, space, nuclear research, new medicines, training AI
- **Examples:** Cray-1 (1976), Frontier and El Capitan (USA), Fugaku (Japan); in India the **PARAM** series of C-DAC, starting with PARAM 8000 in 1991, and Pratyush for weather

**Check the news before the exam.** The list of the fastest supercomputers, **TOP500**, is made twice a year, in June and November, so the first place can change.

### Micro, mini, mainframe and super: the difference

| Point | Micro | Mini | Mainframe | Super |
|---|---|---|---|---|
| Size | Desk, bag or hand | A cupboard | A row of cabinets | A hall |
| Users | Usually one | Tens to a few hundred | Thousands | A few very large jobs |
| Power | Lowest | Medium | High | Highest |
| Cost | Lowest | Medium | High | Highest |
| Best at | Personal work | Work of one department | Very many small jobs | One huge calculation |
| Speed often given in | GHz of the processor | MIPS | MIPS | FLOPS |
| Example | Laptop | PDP-11 | IBM Z | PARAM |

### Workstation, server and embedded computer

These names tell you the **job**. They are not steps in the order of size.

**Workstation**

![Workstation: a strong tower with two screens showing a 3D shape and a graph](/assets/diagrams/computer-workstation.svg)

A strong computer for one person who does heavy work: engineering drawings, film editing, science. **Examples:** Dell Precision, HP Z series.

**Server**

![Servers: racks of many thin computers beside a person](/assets/diagrams/computer-server.svg)

A computer that gives a service to other computers, which are called **clients**. It stays on day and night. **Examples:** web server, mail server, file server, database server.

**Embedded computer**

![Embedded computer: a small chip inside a washing machine](/assets/diagrams/computer-embedded.svg)

A small computer hidden inside another machine. It runs one fixed program. **Examples:** washing machine, microwave oven, car brakes, smart meter, traffic light.

### General-purpose and special-purpose computers

**General purpose**

![General-purpose computer: one laptop that runs many different programs](/assets/diagrams/computer-general.svg)

A **general-purpose computer** is one machine for many jobs. Change the program and it does other work.

- **Features:** runs many different programs; you can add and remove them
- **Advantages:** one machine is enough for writing, sums, films and mail; new work needs only new software
- **Disadvantages:** not the best at any single job; needs more memory and power than a machine with one job
- **Uses:** home, school, office, research
- **Examples:** laptop, desktop, phone; most mainframes too

**Special purpose**

![Special-purpose computer: a cash machine](/assets/diagrams/computer-special.svg)

A **special-purpose computer** is made for one job. Its program is usually fixed inside it.

- **Features:** one task, fixed program, only the parts that the task needs
- **Advantages:** quick and reliable at its job; simple to use; can be small and use little power
- **Disadvantages:** cannot easily do other work; a new job often needs a new machine
- **Uses:** banks, stations, roads, hospitals, home machines
- **Examples:** cash machine (ATM), ticket machine, traffic-light controller, washing-machine controller

| Point | General purpose | Special purpose |
|---|---|---|
| Jobs | Many | One |
| Program | You can change it | Usually fixed |
| Speed for that job | Good | Very good |
| Cost of a change | Low: new software | High: often a new machine |

### All types on one page

| Type | Remember it as | Example |
|---|---|---|
| Analog | Measures | Needle speedometer |
| Digital | Counts | Laptop |
| Hybrid | Measures and counts | Patient monitor |
| Micro | One person | Phone |
| Mini | One department | PDP-11 |
| Mainframe | A whole bank | IBM Z |
| Super | One huge sum | PARAM |
| Workstation | One expert | 3D design computer |
| Server | Serves others | Web server |
| Embedded | Hidden inside | Washing machine |

### Memory

```mermaid
flowchart TD
  N0["Registers: fastest, smallest"] --> N1
  N1["Cache"] --> N2
  N2["RAM"] --> N3
  N3["SSD or hard disk"] --> N4
  N4["Cloud or tape: slowest, largest"]
```

| | RAM | ROM |
|---|---|---|
| Power off | **Lost** (volatile) | Kept |
| Use | Working space | Start-up instructions |

| Kind | Point |
|---|---|
| SRAM | Fast, dear: cache |
| DRAM | Needs refresh: main memory |
| PROM | Written once |
| EPROM | Erased by ultraviolet light |
| EEPROM, flash | Erased by electricity: pen drive, SSD |

**Speed, fast to slow:** registers > cache > RAM > SSD > hard disk > optical disc > tape. Cost per bit follows the same order. **Virtual memory** uses the disk as if it were RAM.

| Unit | Size |
|---|---|
| Nibble | 4 bits |
| Byte | 8 bits |
| KB, MB, GB, TB, PB, EB, ZB, YB | Each 1,024 times the one before (in most exam questions) |

*Example.* 2 GB ÷ 4 MB = 2048 ÷ 4 = **512** files.

**Speed units:** Hz (clock), MIPS, FLOPS; data in **bits** per second. 100 Mbps moves 12.5 megabytes each second at best.

### Number systems

| | Base | Digits | One digit = |
|---|---|---|---|
| Binary | 2 | 0, 1 | 1 bit |
| Octal | 8 | 0–7 | 3 bits |
| Decimal | 10 | 0–9 | – |
| Hexadecimal | 16 | 0–9, A–F | 4 bits |

*Example.* 45 = 101101₂ = 55₈ = 2D₁₆. All the methods and shortcuts, with examples: [Number system conversions](/content/paper-2/unit-02/13-number-system-conversions.md).

**Codes:** ASCII (7 bits, 128 characters), Extended ASCII (8 bits), **Unicode** (all scripts; UTF-8 is the common form).

### Devices

| Input | Output | Both |
|---|---|---|
| Keyboard, mouse, scanner, microphone, webcam, OMR, OCR, MICR, bar code reader | Monitor, printer, plotter, speaker, projector | Touch screen, modem |

| | Reads | Where |
|---|---|---|
| OMR | Marks | Answer sheets |
| OCR | Printed letters | Scanned pages |
| MICR | Magnetic ink | Bank cheques |

**Printers:** *impact* (dot matrix, daisy wheel) and *non-impact* (inkjet, laser).

### Software

```mermaid
flowchart LR
  R["Software"] --> N0["System: operating system, drivers"]
  R --> N1["Application: Word, browser"]
  R --> N2["Utility: antivirus, backup"]
```

| System | Application |
|---|---|
| Operating system, drivers, utilities, compilers | Word processor, browser, accounts |

| Licence | Price | Source code |
|---|---|---|
| Proprietary | Usually paid | Closed |
| Freeware | Free | Closed |
| Shareware | Free for a time | Closed |
| **Open source** | Often free | **Open** |

**File types:** .docx, .xlsx, .pptx; .pdf; .jpg, .png, .gif (pictures); .mp3, .wav (sound); .mp4 (video); .zip (compressed); .csv (table as text).

**Spreadsheet facts:** `=A1+B1` is relative; `=$A$1` is absolute. Shortcuts: Ctrl + C, V, X, Z, S, P, F.

### Newer terms

| Term | In one line |
|---|---|
| Artificial intelligence | Machines doing tasks that need human-like thinking |
| Machine learning | Learning from data |
| Generative AI | Makes new text, pictures, sound |
| Big data | Too large, fast or mixed for ordinary tools |
| Cloud | Computing as a rented service |
| Internet of Things | Objects that sense and connect |
| Blockchain | A shared record that is hard to change |
| AR, VR | Adds to the real world; replaces it |
| Quantum computing | Uses qubits |

### Full forms by group

| Hardware | | Network | |
|---|---|---|---|
| CPU | Central Processing Unit | LAN, MAN, WAN | Local, Metropolitan, Wide Area Network |
| ALU | Arithmetic Logic Unit | ISP | Internet Service Provider |
| RAM | Random Access Memory | HTTP(S) | HyperText Transfer Protocol (Secure) |
| ROM | Read Only Memory | HTML | HyperText Markup Language |
| BIOS | Basic Input Output System | URL | Uniform Resource Locator |
| USB | Universal Serial Bus | FTP | File Transfer Protocol |
| LCD | Liquid Crystal Display | DNS | Domain Name System |
| LED | Light Emitting Diode | TCP/IP | Transmission Control Protocol / Internet Protocol |
| SSD | Solid State Drive | VoIP | Voice over Internet Protocol |
| OMR | Optical Mark Recognition | VPN | Virtual Private Network |
| MICR | Magnetic Ink Character Recognition | WWW | World Wide Web |

## Recall

**Which memory is erased by ultraviolet light?**

**EPROM**.

---

**How many bytes are in 4 KB?**

**4,096**.

---

**Convert binary 11010 to decimal.**

**26**.

---

**Is a compiler system or application software?**

**System software**.
