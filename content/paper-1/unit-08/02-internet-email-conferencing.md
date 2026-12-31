# Internet, e-mail and conferencing

## Start

### The idea in one minute

The internet is like the world's roads. The web, e-mail and video calls are different vehicles that use the same roads.

### Words you need first

| Word | Meaning |
|---|---|
| **Network** | connected computers |
| **Server** | a computer that gives a service |
| **Client** | a computer that asks |
| **Browser** | a program that shows web pages |
| **Bandwidth** | how much data can pass in a second |
| **IP address** | the number of a device on the network |

### The whole picture

```mermaid
flowchart LR
N0["Your phone"]
N1["Router"]
N2["Internet service provider"]
N3["Internet"]
N4["Web server"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Internet

A worldwide network of networks that use the same rules (TCP/IP). Nobody owns all of it.

**Advantages**

- Information in seconds
- Works across the world

**Disadvantages and limits**

- False information
- Security and privacy risks

**Where it is used**

- Web, e-mail, payments, online study

> **Common mistake:** The web is only one service on the internet.

### Intranet and extranet

An intranet is a private network inside one organisation that uses web tools. An extranet lets chosen outsiders enter a part of it.

**Advantages**

- **Intranet:** safe sharing, quick notices

**Disadvantages and limits**

- Needs upkeep
- No use outside without permission

**Where it is used**

- Staff portals, college networks

### E-mail: the basics

Letters sent through mail servers. SMTP sends; POP3 and IMAP bring mail to you.

**Main points**

- **To:** main reader
- **CC:** copy that all can see
- **BCC:** copy hidden from others
- **Attachment:** a file sent along

**Advantages**

- Quick, cheap, with a record

**Disadvantages and limits**

- Spam and phishing
- No tone of voice

### Audio conferencing

Several people talk together by phone or internet.

**Advantages**

- Needs little bandwidth
- Simple

**Disadvantages and limits**

- No faces or slides
- Hard to know who is speaking

### Video conferencing

People see and hear each other live and can share a screen.

**Advantages**

- Close to a real meeting
- Saves travel

**Disadvantages and limits**

- Needs good internet
- Tiring over long hours

**Where it is used**

- Online classes, interviews, telemedicine

## Lesson

### Internet and Web

**Start here.** The internet is the *road system*. The World Wide Web is one kind of *traffic* on it; e-mail is another.

| Year | Event |
|---|---|
| 1969 | ARPANET, first network |
| 1983 | TCP/IP becomes its standard |
| 1989–91 | **Tim Berners-Lee** creates the Web at CERN |
| 1995 | Public internet in India (VSNL, 15 August) |

| | Internet | Intranet | Extranet |
|---|---|---|---|
| Open to | All | Members of an organisation | Members and chosen partners |
| Example | Any public site | College staff portal | Supplier portal |

All three use the same technology. A **VPN** lets a member enter the intranet safely from outside.

**What happens when you open a page?**

```mermaid
sequenceDiagram
  participant B as Browser
  participant D as DNS
  participant W as Web server
  B->>D: Where is www.example.ac.in?
  D->>B: IP address
  B->>W: HTTPS request
  W->>B: Page
```

**Parts of a URL:** `https://www.example.ac.in/library/index.html`: protocol, host, path, file.

| Domain | For |
|---|---|
| .com, .org, .net | Commercial, organisation, network |
| .edu, .ac.in, .edu.in | Education |
| .gov.in, .nic.in | Government of India |

| Term | Means |
|---|---|
| Browser | Program that shows pages (Chrome, Firefox) |
| Search engine | *Website* that finds pages (Google, Bing) |
| Cookie | Small file kept by a site in your browser |
| Cache | Copies kept for speed |
| Blog, wiki, podcast | Diary pages; pages that many edit; audio episodes |
| Web 1.0, 2.0, 3.0 | Read; read and write; meaning and decentralised |
| Deep web | Not found by search engines (your bank page) |
| Dark web | A small hidden part that needs special software |

**Trap.** A browser is not a search engine. *Deep* web is mostly harmless.

**Connections:** dial-up, DSL, cable, **fibre** (fastest), mobile, satellite. *Bandwidth* is capacity.

**Search tips:** quotation marks for an exact phrase, `site:ac.in`, `filetype:pdf`, minus sign to leave out a word.

### E-mail

```mermaid
flowchart TD
  N0["You write in the mail app"] --> N1
  N1["Your mail server: SMTP"] --> N2
  N2["Receiver's mail server"] --> N3
  N3["Receiver reads: IMAP or POP3"]
```

`student@example.ac.in` = **user name** @ **domain**.

| Protocol | Job |
|---|---|
| **SMTP** | Sends |
| **POP3** | Downloads, usually to one device |
| **IMAP** | Keeps mail on the server; all devices agree |
| MIME | Lets mail carry pictures and files |

| Field | Who sees it? |
|---|---|
| To | All |
| **Cc** (carbon copy) | All |
| **Bcc** (blind carbon copy) | Others **cannot** see these names |

**Good e-mail:** clear subject, short, polite, one topic, check the attachment, do not use *Reply all* without need. CAPITALS look like shouting. **Netiquette** = good manners online.

### Conferencing

| | Audio | Video | Web conference (webinar) |
|---|---|---|---|
| Carries | Voice | Voice and picture | + shared screen, chat, polls |
| Needs | Phone or internet | Camera, more bandwidth | Browser or app |
| Time | Synchronous | Synchronous | Synchronous; may be recorded |

*Point-to-point* joins two places. *Multipoint* joins several through a control unit.

| Good for teaching | Difficult |
|---|---|
| An expert from far away | Bandwidth |
| Saves travel | Less body language |
| Can be recorded | "Screen fatigue" |

**Tips:** mute when you do not speak, light from the front, look at the camera, keep a second plan ready.

### Safety

```mermaid
flowchart LR
  R["Dangers online"] --> N0["Virus and worm"]
  R --> N1["Phishing: false messages"]
  R --> N2["Ransomware: locks your files"]
  R --> N3["Spyware: watches you"]
```

| Threat | Is | Protection |
|---|---|---|
| Virus, worm, trojan | Harmful programs | Antivirus, updates |
| **Phishing** | False message to get your password | Check the address; never give an OTP |
| Vishing, smishing | The same by phone, by SMS | Same |
| Ransomware | Locks your files | **Backup** |
| Spyware, keylogger | Watches you | Antivirus |
| Spoofing | False identity | Check the source |
| Denial of service | Too many requests | Filtering |
| Cyberbullying, stalking | Harms people | Save proof, block, report |

**Good habits:** long and different passwords, two-factor login, updates, backups (**3-2-1**: three copies, two kinds of media, one elsewhere), HTTPS, no important work on open Wi-Fi.

| Word | Means |
|---|---|
| Encryption | Unreadable without the key |
| Digital signature | Shows *who* sent it and that it is unchanged |
| CAPTCHA | Tells people from programs |
| Firewall | Filters traffic |
| Plagiarism, copyright, **Creative Commons** | Theft of ideas; owner's right; licences that allow sharing |

In India, financial cyber fraud can be reported on the helpline **1930** or at [cybercrime.gov.in](https://cybercrime.gov.in/) (check that the number is still current).

**Expert note.** HTTPS shows only that the *connection* is private. A cheating site can have it too. More on the technology is in [Networks and security](/content/paper-2/unit-09/05-protocols-and-addressing.md).

## Recall

**You write to 50 students and want to hide their addresses. Which field do you use?**

**Bcc**.

---

**Which protocol keeps mail on the server for all your devices?**

**IMAP**.

---

**Is Firefox a search engine?**

**No**, a browser.

---

**"Your account closes today, click here." What is this?**

**Phishing**.
