# Data communication

Sending bits: signals, bandwidth, Nyquist and Shannon, modulation, multiplexing, media, errors

## Start

### The idea in one minute

You speak, air carries the sound, your friend hears. Data communication has the same parts: a sender, a path, a receiver, a message, and an agreed language.

### Words you need first

| Word | Meaning |
|---|---|
| **Signal** | a change that carries data |
| **Bandwidth** | the range of frequencies, or the capacity of the path |
| **Throughput** | what really arrives |
| **Latency** | the delay |
| **Modulation** | putting data on a carrier wave |
| **Noise** | unwanted signal |

### The whole picture

```mermaid
flowchart LR
N0["Sender"]
N1["Encoder"]
N2["Medium"]
N3["Decoder"]
N4["Receiver"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Components of a data communication system

Message, sender, receiver, medium, protocol. Without a protocol two people speak different languages: connected but not understood.

**Where it is used**

- **Phone call, television, web page:** find the five parts in each

### Simplex, half-duplex, full duplex

Simplex: one way (television). Half-duplex: both ways by turns (walkie-talkie). Full duplex: both at once (telephone).

**Advantages**

- **Full duplex:** fastest

**Disadvantages and limits**

- **Full duplex:** needs two paths or a divided one

### Analog and digital signals: the basics

Analog changes smoothly, like a voice. Digital jumps between levels, like a switch.

**Advantages**

- **Digital:** can be cleaned and copied exactly

**Disadvantages and limits**

- **Digital:** needs more bandwidth and conversion

### Noiseless and noisy channels

Nyquist (no noise): 2 × B × log₂L. Shannon (noise): B × log₂(1 + S/N).

**Example:** 3000 Hz and 4 levels: 2 × 3000 × 2 = 12,000 bps.

**Where it is used**

- Planning how fast a line can be

> **Common mistake:** Shannon is a limit that no clever coding can pass.

### Bandwidth, throughput, latency

Bandwidth is the width of the road, throughput the cars that really pass, latency the travel time of one car.

**Example:** 1000 bits at 1 Mbps need 1 ms to send. Over 200 km of cable they travel another 1 ms.

**Where it is used**

- Films need throughput; games and calls need low latency

### Digital and analog transmission

Digital transmission sends pulses. Analog transmission sends a wave that is changed by the data.

**Advantages**

- **Digital:** repeaters remove noise
- **Analog:** can travel by radio

**Disadvantages and limits**

- **Digital:** needs a wide band
- **Analog:** noise is amplified too

### Data encoding

Turning bits into pulses: NRZ, Manchester, bipolar AMI.

**Main points**

- **Manchester:** a change in the middle of each bit

**Advantages**

- **Manchester:** carries its own clock

**Disadvantages and limits**

- **Manchester:** needs double bandwidth

### Modulation techniques

Change the height (ASK), the frequency (FSK) or the phase (PSK) of a wave. QAM changes height and phase.

**Example:** 16-QAM: 16 points, so 4 bits at a time.

**Where it is used**

- Radio, modems, mobile phones

### Baseband and broadband

Baseband: one digital signal uses the whole cable. Broadband: many signals on different frequencies.

**Where it is used**

- **Baseband:** Ethernet
- **Broadband:** cable television

### Multiplexing: the basics

Many users share one line. FDM: by frequency. TDM: by time. WDM: by colour of light.

**Picture it:** Lanes on a road (FDM), or turns at a gate (TDM).

```mermaid
flowchart LR
A[User 1] --> M[MUX]
B[User 2] --> M
C[User 3] --> M
M ==>|one line| D[DEMUX]
D --> E[User 1]
D --> F[User 2]
D --> G[User 3]
```

**Advantages**

- Saves cables

**Disadvantages and limits**

- Needs equipment at both ends

### Transmission media: the basics

Guided: twisted pair, coaxial cable, optical fibre. Unguided: radio, microwave, infrared.

**Advantages**

- **Twisted pair:** cheap
- **Fibre:** very fast, long distance, safe from electric noise
- **Radio:** no cable

**Disadvantages and limits**

- **Twisted pair:** noise
- **Fibre:** costly to join
- **Radio:** others can listen

### Transmission errors and handling

A single bit or a burst may change. Detect with parity, checksum or CRC; then ask again (ARQ) or correct at once (FEC).

**Where it is used**

- FEC for space and live video, where asking again takes too long

## Lesson

### First walk-through

**Data communication** sends bits from one device to another. It needs a sender, receiver, message, **medium** (wire, glass or air) and **protocol** (agreed rules).

**Analog** signals change smoothly, like a voice. **Digital** signals have fixed levels. **Direction:** **simplex** (one way, TV), **half duplex** (one at a time, walkie-talkie), **full duplex** (both together, phone).

**Bandwidth** is the range of frequencies a channel can carry. More bandwidth means more data.

- **Nyquist (no noise):** rate = 2 × B × log₂ L, with L signal levels.
- **Shannon (with noise):** capacity = B × log₂(1 + S/N).

**Worked example.** B = 3000 Hz, 4 levels: 2 × 3000 × 2 = 12,000 bps.

**Worked example.** B = 3000 Hz, S/N = 1023: 3000 × log₂ 1024 = 30,000 bps.

**Delays:** **transmission** = size ÷ bandwidth (pushing the bits out). **Propagation** = distance ÷ speed (travelling).

**Modulation** puts data on a wave: **ASK** (height), **FSK** (frequency), **PSK** (phase), **QAM** (height and phase). **PCM** turns voice into bits: sample, round, encode. Sample at least twice the highest frequency.

**Multiplexing** shares one line: **FDM** (different frequencies, like radio stations), **TDM** (turns), **WDM** (colours of light).

**Media:** twisted pair, coaxial, **optical fibre** (light, very fast, not disturbed by electricity), radio, microwave, satellite.

**Switching:** **circuit** (a reserved path, old phone calls), **packet** (small pieces, the internet), **message**.

**Exam tip.** Decibels: SNR in dB = 10 × log₁₀(S/N). 30 dB means S/N = 1000.

**Quick check.** A modem uses 16 signal levels. Bits per signal?

<details>
<summary>Show the answer</summary>

4.

</details>

### Components of a communication system

**Message, sender, receiver, medium, protocol.** In a phone call: your words, your phone, your friend's phone, the network, and the agreed way to talk.

```mermaid
flowchart TD
  P["Protocol: agreed rules"] -.-> S["Sender"]
  P -.-> R["Receiver"]
  S -->|"message over the medium"| R
```

**Good communication:** delivery (right place), accuracy, timeliness, and low **jitter** (uneven delay, which spoils calls).

### Analog and digital signals

A sine wave has **amplitude** (height), **frequency** (waves per second, in Hz) and **phase** (starting point). Period = 1/frequency. Example: 50 Hz has a period of 20 ms.

**Bandwidth** = highest − lowest frequency. Example: A signal from 300 to 3400 Hz has a bandwidth of 3100 Hz.

**Bit rate** is bits per second. **Baud rate** is signal changes per second. Bit rate = baud × log₂(levels). Example: 2400 baud with 16 levels: 9600 bps.

### Frequency and period

f = 1/T. Example: A period of 20 ms: f = 1/0.02 = **50 Hz** = 0.05 kHz.

| Unit | Seconds | Partner |
|---|---|---|
| ms | 10⁻³ | kHz |
| µs | 10⁻⁶ | MHz |
| ns | 10⁻⁹ | GHz |

**Noiseless channel (Nyquist):** = B = 4 kHz, 8 levels: 2 × 4000 × 3 = **24 kbps**.

### Bandwidth, throughput and latency

**Bandwidth** is the width of the road, **throughput** is the traffic that really passes, and **latency** is the travel time.

**Latency** = propagation + transmission + queuing + processing.

**Worked example.** Send 1000 bytes over a 1 Mbps link of 2000 km (speed 2 × 10⁸ m/s). Transmission = 8000/10⁶ = 8 ms. Propagation = 2 × 10⁶/2 × 10⁸ = 10 ms. Total **18 ms**.

**Bandwidth-delay product** = bits that fill the pipe: 10⁶ × 0.01 = 10,000 bits.

### How much bandwidth does a website need?

**Worked example.** 6000 users each ask for a page of 5000 bytes once a minute.

1. Requests a second: 6000/60 = 100.
2. Bits for each page: 5000 × 8 = 40,000.
3. Together: 100 × 40,000 = **4 Mbps**.

**Traps:** bytes against bits (× 8), and minutes against seconds (÷ 60).

### Line coding: digital data to digital signal

![The bits 01001110 in NRZ-L, NRZ-I, Manchester and AMI](/assets/diagrams/line-codes.svg)

| Code | Rule |
|---|---|
| Unipolar | 1 = high, 0 = zero |
| NRZ-L | The level shows the bit |
| NRZ-I | A change means 1; no change means 0 |
| Manchester | A change in the middle of every bit; used in old Ethernet |
| Differential Manchester | Middle change for timing; a change at the start means 0 |
| AMI | 0 = zero; 1s alternate + and − |

**Problem:** a long run of the same bit loses the timing. Manchester solves it but needs twice the bandwidth. **4B/5B** and **scrambling** (B8ZS, HDB3) are other cures.

### RZ coding and choosing a line code

**RZ (return to zero):** the signal returns to 0 in the middle of each bit. It gives the timing, but needs three levels and more bandwidth.

| Problem | Meaning | Codes that avoid it |
|---|---|---|
| DC component | The average level is not 0 | Manchester, AMI |
| Lost timing | Long runs without a change | Manchester, RZ |

**Unipolar** uses one voltage level besides 0, has a DC part and loses timing. In **NRZ-I** a 1 **does** turn the signal over.

**PCM in full:** low-pass filter → sample → quantise → encode.

### Analog to digital: PCM and delta modulation

```mermaid
flowchart LR
  V[Voice] --> S[Sample] --> Q[Quantise: round to a level] --> E[Encode in bits]
```

**Worked example.** Telephone voice up to 4000 Hz: 8000 samples per second × 8 bits = **64 kbps**.

Rounding causes **quantisation error**; more bits make it smaller, about 6 dB for each bit.

**Delta modulation** sends only one bit: up or down. Simple, but it can lag behind a fast signal.

### Digital to analog: ASK, FSK, PSK, QAM

![The bits 1 0 1 1 sent by ASK, FSK and PSK](/assets/diagrams/modulation.svg)

| Method | Changes | Note |
|---|---|---|
| ASK | Height | Suffers from noise |
| FSK | Frequency | Needs more bandwidth |
| PSK | Phase | Better with noise |
| QAM | Height and phase | Most bits per change |

**Worked example.** 64-QAM: log₂ 64 = 6 bits per change. At 1 Mbaud: 6 Mbps.

**Baseband** sends the digital signal directly (Ethernet). **Broadband** moves it onto a carrier wave, so many can share the medium (cable TV).

### Multiplexing, worked

**FDM:** = 5 channels of 100 kHz with 10 kHz guard bands: 5 × 100 + 4 × 10 = 540 kHz.

![FDM gives each channel its own frequency all the time; TDM gives each channel the whole band in turns](/assets/diagrams/fdm-and-tdm.svg)

**TDM:** = the T1 line: 24 voices × 8 bits + 1 framing bit = 193 bits, 8000 times a second = **1.544 Mbps**.

**Synchronous TDM** gives fixed turns, even to silent ones. **Statistical TDM** gives turns only to those with data, so it needs an address in each slot. **WDM** is FDM with light.

**Spread spectrum** uses more bandwidth for safety: **frequency hopping** (Bluetooth) and **direct sequence**.

### TDM speed, and baud in Manchester code

**Worked example.** Four channels of 50 kbps, joined by time division: output 200 kbps. If each slot holds 2 bits from each channel, a frame has 8 bits, and 25,000 frames pass each second.

**Manchester:** two signal pieces for each bit, so bit rate = **half** the baud rate.

**Used with light:** wavelength division. **Digital:** time division. **Analogue:** frequency division.

**Real throughput** = frames per second × bits per frame. Example: 6000 frames a minute of 5000 bits: 500,000 bps.

### Transmission media

```mermaid
flowchart LR
  R["Media"] --> N0["Guided: twisted pair, coaxial, optical fibre"]
  R --> N1["Unguided: radio, microwave, infrared"]
```

| Medium | Good | Weak |
|---|---|---|
| Twisted pair | Cheap, easy | Short distance, noise |
| Coaxial | Better shield | Thicker |
| Optical fibre | Huge bandwidth, no electrical noise | Cost, joining |
| Radio | Goes through walls | Interference |
| Microwave | Long links | Needs a clear line of sight |
| Infrared | Safe inside a room | Blocked by walls |

**Fibre:** light stays in by **total internal reflection**. **Single-mode** (one path, long distance) and **multimode** (many paths, shorter).

### Transmission errors

**Attenuation:** the signal weakens; an **amplifier** or **repeater** helps. **Distortion:** the shape changes. **Noise:** unwanted signals (thermal, crosstalk, impulse).

**Worked example.** Power falls from 10 mW to 5 mW: 10 log₁₀(0.5) = −3 dB.

**Single-bit error:** one bit. **Burst error:** several near each other. **Handling:** detect and resend (**ARQ**), or send enough extra to repair (**forward error correction**).

## Examples

### Bit rate, Nyquist and Shannon

No noise: Nyquist. Noise: Shannon. If dB is given, change it to a plain ratio first.

**1.** A noisy channel has a bandwidth of 3 kHz and a signal-to-noise ratio of 1023. What is its capacity?

<details><summary>Show the working</summary>

- Shannon: B × log₂(1 + S/N)
- 3 × log₂ 1024 = 3 × 10 = **30 kbps**

</details>

**2.** A line sends 4800 signals each second (baud), with 4 different signals. What is the bit rate?

<details><summary>Show the working</summary>

- Each signal carries log₂ 4 = 2 bits
- 4800 × 2 = **9,600 bps**

</details>

**3.** A noisy channel has a bandwidth of 20 kHz and a signal-to-noise ratio of 63. What is its capacity?

<details><summary>Show the working</summary>

- Shannon: B × log₂(1 + S/N)
- 20 × log₂ 64 = 20 × 6 = **120 kbps**

</details>

**4.** The signal-to-noise ratio is 20 dB. What is the capacity of a 4 kHz channel?

<details><summary>Show the working</summary>

- S/N = 10^(20 ÷ 10) = 100
- 4 × log₂ 101 = 4 × 6.66
- **about 26.63 kbps**

</details>

**5.** A channel without noise has a bandwidth of 10 kHz and uses 8 signal levels. What is its largest bit rate?

<details><summary>Show the working</summary>

- Nyquist: 2 × B × log₂ L
- 2 × 10 × 3 = **60 kbps**

</details>

**6.** The signal-to-noise ratio is 30 dB. What is the capacity of a 3 kHz channel?

<details><summary>Show the working</summary>

- S/N = 10^(30 ÷ 10) = 1,000
- 3 × log₂ 1,001 = 3 × 9.97
- **about 29.9 kbps**

</details>

**7.** A noisy channel has a bandwidth of 8 kHz and a signal-to-noise ratio of 255. What is its capacity?

<details><summary>Show the working</summary>

- Shannon: B × log₂(1 + S/N)
- 8 × log₂ 256 = 8 × 8 = **64 kbps**

</details>

**8.** A channel without noise has a bandwidth of 5 kHz and uses 4 signal levels. What is its largest bit rate?

<details><summary>Show the working</summary>

- Nyquist: 2 × B × log₂ L
- 2 × 5 × 2 = **20 kbps**

</details>

**9.** A noisy channel has a bandwidth of 10 kHz and a signal-to-noise ratio of 15. What is its capacity?

<details><summary>Show the working</summary>

- Shannon: B × log₂(1 + S/N)
- 10 × log₂ 16 = 10 × 4 = **40 kbps**

</details>

**10.** A channel without noise has a bandwidth of 2 kHz and uses 16 signal levels. What is its largest bit rate?

<details><summary>Show the working</summary>

- Nyquist: 2 × B × log₂ L
- 2 × 2 × 4 = **16 kbps**

</details>

**11.** A line sends 9600 signals each second (baud), with 16 different signals. What is the bit rate?

<details><summary>Show the working</summary>

- Each signal carries log₂ 16 = 4 bits
- 9600 × 4 = **38,400 bps**

</details>

**12.** A line sends 1200 signals each second (baud), with 2 different signals. What is the bit rate?

<details><summary>Show the working</summary>

- Each signal carries log₂ 2 = 1 bit
- 1200 × 1 = **1,200 bps**

</details>

**13.** A line sends 4800 signals each second (baud), with 64 different signals. What is the bit rate?

<details><summary>Show the working</summary>

- Each signal carries log₂ 64 = 6 bits
- 4800 × 6 = **28,800 bps**

</details>

**14.** A noisy channel has a bandwidth of 3 kHz and a signal-to-noise ratio of 127. What is its capacity?

<details><summary>Show the working</summary>

- Shannon: B × log₂(1 + S/N)
- 3 × log₂ 128 = 3 × 7 = **21 kbps**

</details>

**15.** A line sends 4800 signals each second (baud), with 16 different signals. What is the bit rate?

<details><summary>Show the working</summary>

- Each signal carries log₂ 16 = 4 bits
- 4800 × 4 = **19,200 bps**

</details>

**16.** The signal-to-noise ratio is 40 dB. What is the capacity of a 4 kHz channel?

<details><summary>Show the working</summary>

- S/N = 10^(40 ÷ 10) = 10,000
- 4 × log₂ 10,001 = 4 × 13.29
- **about 53.15 kbps**

</details>

**17.** The signal-to-noise ratio is 50 dB. What is the capacity of an 8 kHz channel?

<details><summary>Show the working</summary>

- S/N = 10^(50 ÷ 10) = 100,000
- 8 × log₂ 100,001 = 8 × 16.61
- **about 132.88 kbps**

</details>

**18.** The signal-to-noise ratio is 30 dB. What is the capacity of a 2 kHz channel?

<details><summary>Show the working</summary>

- S/N = 10^(30 ÷ 10) = 1,000
- 2 × log₂ 1,001 = 2 × 9.97
- **about 19.93 kbps**

</details>

**19.** A noisy channel has a bandwidth of 8 kHz and a signal-to-noise ratio of 31. What is its capacity?

<details><summary>Show the working</summary>

- Shannon: B × log₂(1 + S/N)
- 8 × log₂ 32 = 8 × 5 = **40 kbps**

</details>

**20.** The signal-to-noise ratio is 50 dB. What is the capacity of a 4 kHz channel?

<details><summary>Show the working</summary>

- S/N = 10^(50 ÷ 10) = 100,000
- 4 × log₂ 100,001 = 4 × 16.61
- **about 66.44 kbps**

</details>

## Remember

### Components and direction

**Start here.** Posting a letter needs a sender, a receiver, a message, a road and a shared language. Data communication has the same five parts: **sender, receiver, message, medium, protocol**.

| Mode | Direction | Example |
|---|---|---|
| Simplex | One way only | Keyboard, radio broadcast |
| Half duplex | Both, one at a time | Walkie-talkie |
| Full duplex | Both at once | Telephone |

### Signals

Analog is smooth; digital has steps. **Frequency** = 1/period. **Bandwidth** = highest − lowest frequency.

A digital signal has L levels. Bits per level = log₂ L. **Bit rate** = bits per second. **Baud rate** = signal changes per second.

> Bit rate = baud rate × bits per signal element

*Example.* 16-QAM has 4 bits per symbol. At 2,400 baud: **9,600 bps**.

### How fast can a channel be?

| Channel | Formula | Name |
|---|---|---|
| Noiseless | C = 2B log₂ L | Nyquist |
| Noisy | C = B log₂(1 + S/N) | Shannon |

**Worked example.** B = 3,000 Hz.

- Noiseless with 4 levels: 2 × 3000 × 2 = **12,000 bps**.
- S/N of 30 dB: 30 = 10 log₁₀(S/N), so S/N = 1,000. C = 3000 × log₂ 1001 ≈ **29,900 bps**.

**Method:** Shannon gives the upper limit; then Nyquist gives the levels needed. **Trap:** change decibels to a ratio before using Shannon.

**Decibels:** 3 dB lost means half the power. 10 dB means a tenth.

### Delay

**Start here.** A highway: *bandwidth* is the number of lanes, *throughput* the cars that really pass, *latency* the travel time.

> Latency = transmission + propagation + queuing + processing

- **Transmission** = size ÷ rate: time to push all bits out.
- **Propagation** = distance ÷ speed: time for one bit to travel.

**Worked example.** 1,000 bytes, 1 Mbps, 2,000 km at 2 × 10⁸ m/s. Transmission = 8000/10⁶ = **8 ms**. Propagation = 2 × 10⁶/(2 × 10⁸) = **10 ms**.

**Bandwidth × delay** = bits that fill the pipe: 10⁶ × 0.01 = 10,000 bits.

### Four conversions

```mermaid
flowchart TD
  DD["Digital data → digital signal: line coding"]
  AD["Analog data → digital signal: PCM, delta"]
  DA["Digital data → analog signal: ASK, FSK, PSK, QAM"]
  AA["Analog data → analog signal: AM, FM, PM"]
```

#### Line coding

| Code | 0 | 1 | Clock inside? |
|---|---|---|---|
| NRZ-L | One level | Other level | No |
| NRZ-I | No change | Change | Only for 1s |
| RZ | Returns to zero in the middle of the bit | | Yes; 3 levels |
| **Manchester** | One direction of mid-bit change | The other | **Yes** |
| Differential Manchester | Change at the start | No change at the start | Yes |
| AMI | Zero | + and − in turn | Problem with long 0s |

Manchester needs **twice** the baud of NRZ. Classic 10 Mbps Ethernet used it. **4B/5B** sends 5 bits for 4, so that there are never too many 0s; **scrambling** (B8ZS, HDB3) replaces long runs of zeros.

#### PCM

Sample → quantise → encode. **Nyquist sampling:** at least **2 × the highest frequency**. Voice to 4,000 Hz: 8,000 samples × 8 bits = **64 kbps**. Each extra bit improves the signal-to-noise ratio by about 6 dB: 6.02n + 1.76.

**Delta modulation** sends only "up" or "down": 1 bit per sample.

#### Digital to analog

| Method | Changes | Note |
|---|---|---|
| ASK | Amplitude | Sensitive to noise |
| FSK | Frequency | More bandwidth |
| PSK | Phase | Strong; QPSK has 2 bits |
| QAM | Amplitude and phase | 64-QAM: 6 bits |

**Baseband** sends the digital signal itself and uses the whole cable. **Broadband** modulates onto carriers, so many channels share the medium.

### Multiplexing

| | Share by | Example |
|---|---|---|
| FDM | Frequency, with guard bands | Radio |
| WDM | Wavelength of light | Fibre |
| Synchronous TDM | Fixed time slots; empty ones are wasted | T1 |
| Statistical TDM | Slots on demand; needs addresses | Packet links |
| CDM | Codes | CDMA |

**T1:** 24 channels × 8 bits + 1 = 193 bits per frame × 8,000 = **1.544 Mbps**. **E1:** 32 × 8 × 8,000 = **2.048 Mbps**.

**Spread spectrum:** FHSS hops between frequencies; DSSS sends each bit as many *chips*.

### Media

| Guided | Point |
|---|---|
| Twisted pair | Cheap; the twist cancels noise |
| Coaxial | Better shielding; cable TV |
| **Optical fibre** | Light by *total internal reflection*; very fast, no electrical noise |

Fibre: *multimode* (LED, short) and *single-mode* (laser, long distance).

| Unguided | Point |
|---|---|
| Radio | All directions, passes walls |
| Microwave | Line of sight |
| Infrared | Short, does not pass walls |

### Errors

**Impairments:** attenuation (weaker), distortion (parts arrive at different times), noise (thermal, induced, crosstalk, impulse).

*Single-bit* error: one bit. *Burst* error of length n: from the first to the last wrong bit is n bits.

| Method | Finds |
|---|---|
| Parity | Any odd number of errors |
| 2-D parity | All errors of up to 3 bits; corrects 1 |
| Checksum | Most; used in IP, TCP, UDP |
| **CRC** | All bursts up to the length of the check |

#### CRC worked example

Data 1101, generator 1011 (degree 3, so add 000). Divide 1101000 by 1011 using XOR:

```text
1101000
1011        -> 0110000
 1011       -> 0011100
  1011      -> 0001010
   1011     -> 0000001
```

The remainder is **001**, so send **1101001**. The receiver divides again, and remainder 0 means "no error found". A generator with the factor x + 1 finds all odd errors.

**Internet checksum:** add the 16-bit words, add the carry back in, complement.

**After detection:** ask again (**ARQ**), or correct at the receiver (**FEC**, such as a Hamming code: see [Data representation](/content/paper-2/unit-02/04-data-representation.md)).

## Recall

**How many levels are needed for 24 kbps over a noiseless 4 kHz channel?**

**8**. 24 = 2 × 4 × 3 bits.

---

**S/N is 63 and B is 1 MHz. Find the capacity.**

**6 Mbps**.

---

**A signal is 20 Hz to 20 kHz, 16 bits per sample, one channel. Find the least bit rate.**

**640 kbps**. 40,000 × 16.

---

**What is the baud rate of 64-QAM at 36 Mbps?**

**6 Mbaud**.
