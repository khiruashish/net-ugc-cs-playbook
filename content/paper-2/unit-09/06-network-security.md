# Network security

Keeping messages private: attacks, encryption, RSA, digital signatures, firewalls

## Start

### The idea in one minute

You lock a letter in a box, seal it so that opening shows, and sign it. Secrecy, integrity and identity: network security does these three things with mathematics.

### Words you need first

| Word | Meaning |
|---|---|
| **Plaintext** | readable text |
| **Ciphertext** | locked text |
| **Key** | the secret number |
| **Hash** | a fingerprint of data |
| **Certificate** | proof of whose key it is |
| **Attack** | an attempt to do harm |

### The whole picture

```mermaid
flowchart LR
N0["Plaintext"]
N1["Encrypt with a key"]
N2["Ciphertext travels"]
N3["Decrypt with a key"]
N4["Plaintext"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Goals of security

Confidentiality: only the right people read. Integrity: nothing was changed. Availability: it works when needed.

**Where it is used**

- **Checking any system:** who can read, who can change, does it stay up?

### Malware: the basics

Harmful software.

**Main points**

- **Virus:** joins a file
- **Worm:** travels alone
- **Trojan:** false friend
- **Ransomware:** locks files for money
- **Spyware:** watches you
- **Botnet:** an army of captured computers

**Where it is used**

- **Defence:** updates, backups, care with links

### Cryptography

The art of hiding the meaning.

**Picture it:** A secret language of two friends.

**Advantages**

- Safe talk over unsafe lines

**Disadvantages and limits**

- Weak keys or careless people make it useless

**Where it is used**

- Banking, messages, passwords

### Steganography

Hides that there is a message at all, for example in a photo.

**Advantages**

- Raises no suspicion

**Disadvantages and limits**

- Once found, it is open unless also encrypted

### Secret-key algorithms

The same key locks and unlocks: DES (old), AES.

**Advantages**

- Very fast, for large data

**Disadvantages and limits**

- How do you give the key to the other person safely?
- n people need n(n − 1)/2 keys

### Public-key algorithms

Two keys: everybody may lock with the public one, only you unlock with the private one: RSA, ECC.

**Picture it:** A letter box: everyone can put in, only the owner opens.

```mermaid
flowchart LR
N0["Message"]
N1["Lock with Ravi's public key"]
N2["Unreadable text"]
N3["Unlock with Ravi's private key"]
N4["Message"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

**Advantages**

- No secret must be sent before

**Disadvantages and limits**

- Slow, so it is used mainly to agree on a secret key

### Digital signature

Hash the message and lock the hash with your private key. Anyone can check with your public key.

```mermaid
flowchart LR
M[Message] --> H[Hash]
H -->|private key| S[Signature]
S --> C{Same hash?}
M --> C
K[Public key] --> C
```

**Advantages**

- Shows who wrote it and that nothing changed
- The writer cannot deny it

**Disadvantages and limits**

- Does not hide the message

### Virtual private network

A protected tunnel through the public internet.

**Advantages**

- Safe work from home or hotel

**Disadvantages and limits**

- Slower; you must trust the provider

### Firewalls: the basics

A guard at the gate with a list of rules.

**Main points**

- **Packet filter:** looks at addresses and ports
- **Stateful:** knows the open connections
- **Proxy:** reads the content

```mermaid
flowchart LR
N0["Internet"]
N1["Firewall: check rules"]
N2["Inner network"]
N0 --> N1
N1 --> N2
```

**Advantages**

- Stops much unwanted traffic

**Disadvantages and limits**

- Helpless against attacks from inside or in allowed traffic

## Lesson

### First walk-through

**Goals:** confidentiality, integrity, authentication, **non-repudiation** (the sender cannot deny it).

**Attacks:** **passive** (only listening) and **active** (changing, pretending, replaying, flooding).

**Encryption** turns **plaintext** into **ciphertext** using a **key**.

- **Symmetric (one shared key):** fast. **DES** (56-bit key, 64-bit block, 16 rounds, now unsafe), **AES** (128-bit block; 128, 192 or 256-bit key; 10, 12 or 14 rounds). The problem is sharing the key safely.
- **Asymmetric (two keys):** a **public** key anyone may know and a **private** key you keep. Slower. **RSA**, **ECC**. **Diffie-Hellman** lets two people agree on a key in public.

**Worked example.** Caesar cipher, shift 3: CAT becomes FDW.

**Worked example.** Small RSA: p = 3, q = 11, n = 33, φ = 2 × 10 = 20. Choose e = 3; d = 7 because 3 × 7 = 21 = 1 (mod 20). Encrypt 4: 4³ = 64 mod 33 = 31. Decrypt: 31⁷ mod 33 = 4.

**Which key?** For secrecy, lock with the **receiver's public** key. For a **digital signature**, sign with the **sender's private** key, and anyone checks with the sender's public key.

**Hash function:** makes a short fixed fingerprint of a message. It cannot be reversed. SHA-256; MD5 is no longer safe.

**Certificate:** a trusted authority confirms whose public key it is. **TLS** protects HTTPS, **IPsec** protects the IP layer, and a **VPN** makes a private path over the internet.

**Firewall:** allows or blocks traffic by rules. **Packet filter**, **stateful**, **application proxy**.

**Exam tip.** A signature gives authentication, integrity and non-repudiation, but not secrecy.

**Quick check.** A sends a secret to B. Whose key encrypts it?

<details>
<summary>Show the answer</summary>

B's public key.

</details>

### Goals and kinds of attack

```mermaid
flowchart LR
  R["Security goals"] --> N0["Confidentiality: only the right people read"]
  R --> N1["Integrity: nobody changes it"]
  R --> N2["Availability: it works when needed"]
```

| Goal | Attack that breaks it |
|---|---|
| Confidentiality | Reading secretly (snooping), traffic analysis |
| Integrity | Changing, replaying, pretending |
| Availability | Denial of service |

**Passive** attacks are hard to notice but can be prevented with encryption. **Active** attacks are hard to prevent but can be noticed.

### Malware

**Virus** needs a host file. **Worm** travels alone. **Trojan** pretends to be useful. **Ransomware** locks files. **Spyware** watches. **Rootkit** hides itself. **Botnet** is an army of infected machines controlled by someone else. Defence: updates, antivirus, backups, and care with attachments.

### Old ciphers and steganography

**Substitution** changes letters. **Transposition** changes their order.

**Worked example.** **Vigenère**, key AB: HELLO with shifts 0, 1, 0, 1, 0 gives HFLMO.

**Worked example.** **Rail fence** with 2 rows: HELLO → H L O / E L → HLOEL.

**One-time pad:** a random key as long as the message, used once. It cannot be broken, but sharing the key is hard.

**Steganography** hides that a message exists, for example in the last bits of a picture. **Cryptography** hides the meaning, not the message.

### Caesar and columnar transposition, worked

**Caesar, decrypt:** go back by the key. Example: KHOOR with key 3: H E L L O.

**Columnar transposition:** write in rows, read by columns in the order of the key. Example: MEET ME NOW, key 3 1 2:

```text
key  3 1 2
     M E E
     T M E
     N O W
```

Read column 1 (E M O), 2 (E E W), 3 (M T N): **EMOEEWMTN**. The letters are the same, only their order changed.

### Secret-key algorithms: DES and AES

```mermaid
flowchart TD
  A["Message"] -->|"shared secret key"| B["Cipher text"]
  B -->|"the same key"| C["Message"]
```

| | DES | 3DES | AES |
|---|---|---|---|
| Block | 64 | 64 | 128 |
| Key | 56 | 112 or 168 | 128, 192, 256 |
| Rounds | 16 | 48 | 10, 12, 14 |
| Structure | Feistel | Feistel | Substitution-permutation |

An **AES round** has SubBytes, ShiftRows, MixColumns and AddRoundKey. The last round leaves out MixColumns.

**Modes:** **ECB** (equal blocks look equal; weak), **CBC** (each block mixed with the one before), **CTR** (uses a counter; can run in parallel).

**Worked example.** n people, each pair with its own secret key: n(n − 1)/2 keys. For 100 people 4950. With public keys only 200.

### Block ciphers at a glance

| Cipher | Block | Key | Rounds |
|---|---|---|---|
| DES | 64 | 56 (written as 64) | 16 |
| IDEA | 64 | 128 | 8.5 |
| Blowfish | 64 | 32 to 448 | 16 |
| RC5 | 32, 64, 128 | 0 to 2040 | 0 to 255 |
| AES | 128 | 128, 192, 256 | 10, 12, 14 |

### Inside one DES round; key lengths; cipher kinds

**The DES function:** widen 32 bits to 48 (expansion) → XOR with the round key → S-boxes (48 to 32) → straight permutation.

| Method | Key in bits |
|---|---|
| DES | 56 |
| Triple DES | 112 or 168 |
| AES | 128, 192, 256 |
| IDEA | 128 |
| Blowfish | 32 to 448 |
| RSA | 1024 and more (2048 today) |

**Monoalphabetic:** a letter always becomes the same letter. **Polyalphabetic:** it changes with the position. **Stream cipher:** bit by bit. **CFB mode** turns a block cipher into a self-synchronising stream cipher.

**Secret keys for everyone:** n people need n(n − 1)/2. Example: 8 people: 28.

### The five modes of a block cipher

| Mode | Idea | Note |
|---|---|---|
| ECB (codebook) | Each block alone | Equal blocks look equal: unsafe |
| CBC | Mixes each block with the coded block before it | Needs a starting value |
| CFB | Works like a stream, feeds back the **coded text** | Repairs itself after an error |
| OFB | Works like a stream, feeds back the **key stream** | A wrong bit harms only one bit |
| CTR | Codes a counter for every block | Blocks can be done in parallel |

**Attacks on the way:** **sniffing** (reading along), **spoofing** (false sender address), **man-in-the-middle** (sitting between two people and changing messages), **replay** (sending an old message again).

### Public-key algorithms: RSA and Diffie-Hellman

**RSA steps:** choose primes p, q; n = pq; φ = (p − 1)(q − 1); choose e with no common factor with φ; find d with ed = 1 mod φ. Encrypt c = mᵉ mod n. Decrypt m = cᵈ mod n.

```mermaid
flowchart TD
  A["Message"] -->|"receiver's public key"| B["Cipher text"]
  B -->|"receiver's private key"| C["Message"]
```

**Worked example.** p = 5, q = 11: n = 55, φ = 40. e = 3, d = 27 (81 = 2 × 40 + 1). m = 2: c = 8. Back: 8²⁷ mod 55 = 2.

**Diffie-Hellman:** agree on p = 23, g = 5 in public. Asha picks 6 and sends 5⁶ mod 23 = 8. Ravi picks 15 and sends 5¹⁵ mod 23 = 19. Asha: 19⁶ mod 23 = 2. Ravi: 8¹⁵ mod 23 = 2. Both have the secret **2**. It has no proof of identity, so a **man in the middle** is possible without signatures.

### Speed of the two kinds of keys; IP spoofing

**Public-key** methods are much **slower**, because they calculate with very large numbers. So real systems use them only to agree on a key, then switch to AES.

**IP spoofing:** sending packets with a false source address. **Defence:** routers drop packets whose source cannot come from that side (**ingress filtering**).

**Signing:** signature = Mᵈ mod n with **my** private key; anyone checks with e. Example: p = 3, q = 11, e = 3, d = 7. Sign 2: 2⁷ mod 33 = 29. Check: 29³ mod 33 = 2.

### Hash functions and digital signatures

A good hash: any size in, fixed size out; one way; no two messages found with the same hash. SHA-1 gives 160 bits, SHA-256 gives 256.

```mermaid
flowchart LR
  M[Message] --> H[Hash] --> S[Sign with my private key] --> X[Send with the message]
  X --> V[Receiver checks with my public key]
```

We sign the hash, not the whole message, because it is short. A **MAC** uses a shared secret key: it proves the message is unchanged, but not to a third person.

### Challenge and response

To prove that you know a secret without sending it: the **verifier** sends a fresh random number (a **nonce**). You, the **claimant**, encrypt or hash it with the secret and send the answer back. A listener cannot use it again, because the next number will differ.

**RSA relation to remember:** e × d ≡ 1 mod φ(n), C = Mᵉ mod n, M = Cᵈ mod n.

### VPN, IPsec and TLS

A **VPN** makes a private tunnel through the public internet. **IPsec** has **AH** (checks who and whether changed) and **ESP** (also encrypts). **Transport mode** protects only the data; **tunnel mode** protects the whole packet and is used for VPNs.

**TLS** (in HTTPS): agree on methods, check the server's certificate, make a shared key, then use fast symmetric encryption.

### Firewalls

```mermaid
flowchart TD
  N0["Internet"] --> N1
  N1["Firewall: checks each packet"] --> N2
  N2["Allowed? Pass"] --> N3
  N3["Else drop"] --> N4
  N4["Inside network"]
```

| Type | Looks at | Layer |
|---|---|---|
| Packet filter | Addresses and ports of each packet | 3 and 4 |
| Stateful | Also whether it belongs to an open connection | 3 and 4 |
| Application proxy | The content itself | 7 |

A small list of rules:

| Rule | From | To port | Do |
|---|---|---|---|
| 1 | Anyone | 443 | Allow |
| 2 | Office network | 22 | Allow |
| 3 | Anyone | Any | Block |

Rules are read from the top, and the first match wins. A **DMZ** is a middle zone for public servers. A firewall cannot stop an attack that starts inside.

## Examples

### Caesar and Vigenère ciphers

A = 0, B = 1 and so on up to Z = 25.

**1.** Encrypt CLOUD with a Caesar cipher and key 14.

<details><summary>Show the working</summary>

- Move each letter 14 places on. After Z comes A.
- C → Q; L → Z; O → C; U → I; D → R
- **QZCIR**

</details>

**2.** Encrypt HELLO with the Vigenère cipher and key BAD.

<details><summary>Show the working</summary>

- A = 0, B = 1, …, Z = 25. Add letter by letter, mod 26.
- H + B = 7 + 1 = 8 = I; E + A = 4 + 0 = 4 = E; L + D = 11 + 3 = 14 = O; L + B = 11 + 1 = 12 = M; O + A = 14 + 0 = 14 = O
- **IEOMO**

</details>

**3.** Decrypt CHXCU, which was made with a Caesar cipher and key 20.

<details><summary>Show the working</summary>

- Move each letter 20 places back.
- C → I; H → N; X → D; C → I; U → A
- **INDIA**

</details>

**4.** Encrypt EXAM with the Vigenère cipher and key CAT.

<details><summary>Show the working</summary>

- A = 0, B = 1, …, Z = 25. Add letter by letter, mod 26.
- E + C = 4 + 2 = 6 = G; X + A = 23 + 0 = 23 = X; A + T = 0 + 19 = 19 = T; M + C = 12 + 2 = 14 = O
- **GXTO**

</details>

**5.** Decrypt UNQC, which was made with a Caesar cipher and key 16.

<details><summary>Show the working</summary>

- Move each letter 16 places back.
- U → E; N → X; Q → A; C → M
- **EXAM**

</details>

**6.** Encrypt QUIZ with a Caesar cipher and key 13.

<details><summary>Show the working</summary>

- Move each letter 13 places on. After Z comes A.
- Q → D; U → H; I → V; Z → M
- **DHVM**

</details>

**7.** Encrypt SECRET with the Vigenère cipher and key BAD.

<details><summary>Show the working</summary>

- A = 0, B = 1, …, Z = 25. Add letter by letter, mod 26.
- S + B = 18 + 1 = 19 = T; E + A = 4 + 0 = 4 = E; C + D = 2 + 3 = 5 = F; R + B = 17 + 1 = 18 = S; E + A = 4 + 0 = 4 = E; T + D = 19 + 3 = 22 = W
- **TEFSEW**

</details>

**8.** Encrypt INDIA with the Vigenère cipher and key BAD.

<details><summary>Show the working</summary>

- A = 0, B = 1, …, Z = 25. Add letter by letter, mod 26.
- I + B = 8 + 1 = 9 = J; N + A = 13 + 0 = 13 = N; D + D = 3 + 3 = 6 = G; I + B = 8 + 1 = 9 = J; A + A = 0 + 0 = 0 = A
- **JNGJA**

</details>

**9.** Encrypt HELLO with a Caesar cipher and key 6.

<details><summary>Show the working</summary>

- Move each letter 6 places on. After Z comes A.
- H → N; E → K; L → R; L → R; O → U
- **NKRRU**

</details>

**10.** Encrypt LAZY with the Vigenère cipher and key BAD.

<details><summary>Show the working</summary>

- A = 0, B = 1, …, Z = 25. Add letter by letter, mod 26.
- L + B = 11 + 1 = 12 = M; A + A = 0 + 0 = 0 = A; Z + D = 25 + 3 = 2 = C; Y + B = 24 + 1 = 25 = Z
- **MACZ**

</details>

**11.** Decrypt DAGFQD, which was made with a Caesar cipher and key 12.

<details><summary>Show the working</summary>

- Move each letter 12 places back.
- D → R; A → O; G → U; F → T; Q → E; D → R
- **ROUTER**

</details>

**12.** Encrypt SECRET with a Caesar cipher and key 3.

<details><summary>Show the working</summary>

- Move each letter 3 places on. After Z comes A.
- S → V; E → H; C → F; R → U; E → H; T → W
- **VHFUHW**

</details>

**13.** Encrypt PAPER with the Vigenère cipher and key CAT.

<details><summary>Show the working</summary>

- A = 0, B = 1, …, Z = 25. Add letter by letter, mod 26.
- P + C = 15 + 2 = 17 = R; A + A = 0 + 0 = 0 = A; P + T = 15 + 19 = 8 = I; E + C = 4 + 2 = 6 = G; R + A = 17 + 0 = 17 = R
- **RAIGR**

</details>

**14.** Encrypt QUIZ with a Caesar cipher and key 10.

<details><summary>Show the working</summary>

- Move each letter 10 places on. After Z comes A.
- Q → A; U → E; I → S; Z → J
- **AESJ**

</details>

**15.** Decrypt KHNMXK, which was made with a Caesar cipher and key 19.

<details><summary>Show the working</summary>

- Move each letter 19 places back.
- K → R; H → O; N → U; M → T; X → E; K → R
- **ROUTER**

</details>

**16.** Encrypt ROUTER with a Caesar cipher and key 7.

<details><summary>Show the working</summary>

- Move each letter 7 places on. After Z comes A.
- R → Y; O → V; U → B; T → A; E → L; R → Y
- **YVBALY**

</details>

**17.** Encrypt EXAM with the Vigenère cipher and key BAD.

<details><summary>Show the working</summary>

- A = 0, B = 1, …, Z = 25. Add letter by letter, mod 26.
- E + B = 4 + 1 = 5 = F; X + A = 23 + 0 = 23 = X; A + D = 0 + 3 = 3 = D; M + B = 12 + 1 = 13 = N
- **FXDN**

</details>

**18.** Encrypt INDIA with a Caesar cipher and key 4.

<details><summary>Show the working</summary>

- Move each letter 4 places on. After Z comes A.
- I → M; N → R; D → H; I → M; A → E
- **MRHME**

</details>

**19.** Encrypt LAZY with the Vigenère cipher and key KEY.

<details><summary>Show the working</summary>

- A = 0, B = 1, …, Z = 25. Add letter by letter, mod 26.
- L + K = 11 + 10 = 21 = V; A + E = 0 + 4 = 4 = E; Z + Y = 25 + 24 = 23 = X; Y + K = 24 + 10 = 8 = I
- **VEXI**

</details>

**20.** Encrypt QUIZ with a Caesar cipher and key 4.

<details><summary>Show the working</summary>

- Move each letter 4 places on. After Z comes A.
- Q → U; U → Y; I → M; Z → D
- **UYMD**

</details>

### RSA by hand

n = pq, φ = (p − 1)(q − 1), and e × d must leave 1 when divided by φ.

**1.** RSA with p = 13, q = 17, e = 11. Find d, and encrypt the message 2.

<details><summary>Show the working</summary>

- n = 13 × 17 = 221
- φ(n) = 12 × 16 = 192
- d: 11 × 35 = 385 = 2 × 192 + 1, so **d = 35**
- Cipher = 2¹¹ mod 221 = **59**
- Check: 59³⁵ mod 221 = 2

</details>

**2.** RSA with p = 17, q = 11, e = 11. Find d, and encrypt the message 7.

<details><summary>Show the working</summary>

- n = 17 × 11 = 187
- φ(n) = 16 × 10 = 160
- d: 11 × 131 = 1441 = 9 × 160 + 1, so **d = 131**
- Cipher = 7¹¹ mod 187 = **150**
- Check: 150¹³¹ mod 187 = 7

</details>

**3.** RSA with p = 5, q = 17, e = 23. Find d, and encrypt the message 6.

<details><summary>Show the working</summary>

- n = 5 × 17 = 85
- φ(n) = 4 × 16 = 64
- d: 23 × 39 = 897 = 14 × 64 + 1, so **d = 39**
- Cipher = 6²³ mod 85 = **31**
- Check: 31³⁹ mod 85 = 6

</details>

**4.** RSA with p = 11, q = 13, e = 17. Find d, and encrypt the message 4.

<details><summary>Show the working</summary>

- n = 11 × 13 = 143
- φ(n) = 10 × 12 = 120
- d: 17 × 113 = 1921 = 16 × 120 + 1, so **d = 113**
- Cipher = 4¹⁷ mod 143 = **49**
- Check: 49¹¹³ mod 143 = 4

</details>

**5.** RSA with p = 5, q = 11, e = 3. Find d, and encrypt the message 6.

<details><summary>Show the working</summary>

- n = 5 × 11 = 55
- φ(n) = 4 × 10 = 40
- d: 3 × 27 = 81 = 2 × 40 + 1, so **d = 27**
- Cipher = 6³ mod 55 = **51**
- Check: 51²⁷ mod 55 = 6

</details>

**6.** RSA with p = 13, q = 7, e = 11. Find d, and encrypt the message 4.

<details><summary>Show the working</summary>

- n = 13 × 7 = 91
- φ(n) = 12 × 6 = 72
- d: 11 × 59 = 649 = 9 × 72 + 1, so **d = 59**
- Cipher = 4¹¹ mod 91 = **23**
- Check: 23⁵⁹ mod 91 = 4

</details>

**7.** RSA with p = 5, q = 17, e = 19. Find d, and encrypt the message 9.

<details><summary>Show the working</summary>

- n = 5 × 17 = 85
- φ(n) = 4 × 16 = 64
- d: 19 × 27 = 513 = 8 × 64 + 1, so **d = 27**
- Cipher = 9¹⁹ mod 85 = **49**
- Check: 49²⁷ mod 85 = 9

</details>

**8.** RSA with p = 5, q = 13, e = 11. Find d, and encrypt the message 6.

<details><summary>Show the working</summary>

- n = 5 × 13 = 65
- φ(n) = 4 × 12 = 48
- d: 11 × 35 = 385 = 8 × 48 + 1, so **d = 35**
- Cipher = 6¹¹ mod 65 = **11**
- Check: 11³⁵ mod 65 = 6

</details>

**9.** RSA with p = 7, q = 17, e = 7. Find d, and encrypt the message 12.

<details><summary>Show the working</summary>

- n = 7 × 17 = 119
- φ(n) = 6 × 16 = 96
- d: 7 × 55 = 385 = 4 × 96 + 1, so **d = 55**
- Cipher = 12⁷ mod 119 = **75**
- Check: 75⁵⁵ mod 119 = 12

</details>

**10.** RSA with p = 17, q = 13, e = 7. Find d, and encrypt the message 8.

<details><summary>Show the working</summary>

- n = 17 × 13 = 221
- φ(n) = 16 × 12 = 192
- d: 7 × 55 = 385 = 2 × 192 + 1, so **d = 55**
- Cipher = 8⁷ mod 221 = **83**
- Check: 83⁵⁵ mod 221 = 8

</details>

**11.** RSA with p = 17, q = 5, e = 3. Find d, and encrypt the message 5.

<details><summary>Show the working</summary>

- n = 17 × 5 = 85
- φ(n) = 16 × 4 = 64
- d: 3 × 43 = 129 = 2 × 64 + 1, so **d = 43**
- Cipher = 5³ mod 85 = **40**
- Check: 40⁴³ mod 85 = 5

</details>

**12.** RSA with p = 5, q = 17, e = 11. Find d, and encrypt the message 5.

<details><summary>Show the working</summary>

- n = 5 × 17 = 85
- φ(n) = 4 × 16 = 64
- d: 11 × 35 = 385 = 6 × 64 + 1, so **d = 35**
- Cipher = 5¹¹ mod 85 = **45**
- Check: 45³⁵ mod 85 = 5

</details>

**13.** RSA with p = 13, q = 17, e = 5. Find d, and encrypt the message 12.

<details><summary>Show the working</summary>

- n = 13 × 17 = 221
- φ(n) = 12 × 16 = 192
- d: 5 × 77 = 385 = 2 × 192 + 1, so **d = 77**
- Cipher = 12⁵ mod 221 = **207**
- Check: 207⁷⁷ mod 221 = 12

</details>

**14.** RSA with p = 11, q = 5, e = 3. Find d, and encrypt the message 4.

<details><summary>Show the working</summary>

- n = 11 × 5 = 55
- φ(n) = 10 × 4 = 40
- d: 3 × 27 = 81 = 2 × 40 + 1, so **d = 27**
- Cipher = 4³ mod 55 = **9**
- Check: 9²⁷ mod 55 = 4

</details>

**15.** RSA with p = 17, q = 13, e = 7. Find d, and encrypt the message 11.

<details><summary>Show the working</summary>

- n = 17 × 13 = 221
- φ(n) = 16 × 12 = 192
- d: 7 × 55 = 385 = 2 × 192 + 1, so **d = 55**
- Cipher = 11⁷ mod 221 = **54**
- Check: 54⁵⁵ mod 221 = 11

</details>

**16.** RSA with p = 7, q = 11, e = 23. Find d, and encrypt the message 6.

<details><summary>Show the working</summary>

- n = 7 × 11 = 77
- φ(n) = 6 × 10 = 60
- d: 23 × 47 = 1081 = 18 × 60 + 1, so **d = 47**
- Cipher = 6²³ mod 77 = **62**
- Check: 62⁴⁷ mod 77 = 6

</details>

**17.** RSA with p = 11, q = 17, e = 19. Find d, and encrypt the message 6.

<details><summary>Show the working</summary>

- n = 11 × 17 = 187
- φ(n) = 10 × 16 = 160
- d: 19 × 59 = 1121 = 7 × 160 + 1, so **d = 59**
- Cipher = 6¹⁹ mod 187 = **46**
- Check: 46⁵⁹ mod 187 = 6

</details>

**18.** RSA with p = 11, q = 3, e = 13. Find d, and encrypt the message 7.

<details><summary>Show the working</summary>

- n = 11 × 3 = 33
- φ(n) = 10 × 2 = 20
- d: 13 × 17 = 221 = 11 × 20 + 1, so **d = 17**
- Cipher = 7¹³ mod 33 = **13**
- Check: 13¹⁷ mod 33 = 7

</details>

**19.** RSA with p = 11, q = 13, e = 23. Find d, and encrypt the message 10.

<details><summary>Show the working</summary>

- n = 11 × 13 = 143
- φ(n) = 10 × 12 = 120
- d: 23 × 47 = 1081 = 9 × 120 + 1, so **d = 47**
- Cipher = 10²³ mod 143 = **43**
- Check: 43⁴⁷ mod 143 = 10

</details>

**20.** RSA with p = 17, q = 5, e = 5. Find d, and encrypt the message 12.

<details><summary>Show the working</summary>

- n = 17 × 5 = 85
- φ(n) = 16 × 4 = 64
- d: 5 × 13 = 65 = 1 × 64 + 1, so **d = 13**
- Cipher = 12⁵ mod 85 = **37**
- Check: 37¹³ mod 85 = 12

</details>

### Diffie–Hellman key exchange

Both sides reach the same number, and it is never sent.

**1.** Diffie–Hellman with p = 19 and g = 2. Asha chooses 15 and Bala chooses 6. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 2¹⁵ mod 19 = 12
- Bala sends 2⁶ mod 19 = 7
- Asha finds 7¹⁵ mod 19 = 1
- Bala finds 12⁶ mod 19 = 1
- **Shared key = 1**

</details>

**2.** Diffie–Hellman with p = 23 and g = 5. Asha chooses 16 and Bala chooses 21. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 5¹⁶ mod 23 = 3
- Bala sends 5²¹ mod 23 = 14
- Asha finds 14¹⁶ mod 23 = 8
- Bala finds 3²¹ mod 23 = 8
- **Shared key = 8**

</details>

**3.** Diffie–Hellman with p = 7 and g = 3. Asha chooses 4 and Bala chooses 2. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 3⁴ mod 7 = 4
- Bala sends 3² mod 7 = 2
- Asha finds 2⁴ mod 7 = 2
- Bala finds 4² mod 7 = 2
- **Shared key = 2**

</details>

**4.** Diffie–Hellman with p = 19 and g = 2. Asha chooses 12 and Bala chooses 5. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 2¹² mod 19 = 11
- Bala sends 2⁵ mod 19 = 13
- Asha finds 13¹² mod 19 = 7
- Bala finds 11⁵ mod 19 = 7
- **Shared key = 7**

</details>

**5.** Diffie–Hellman with p = 13 and g = 2. Asha chooses 10 and Bala chooses 3. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 2¹⁰ mod 13 = 10
- Bala sends 2³ mod 13 = 8
- Asha finds 8¹⁰ mod 13 = 12
- Bala finds 10³ mod 13 = 12
- **Shared key = 12**

</details>

**6.** Diffie–Hellman with p = 19 and g = 2. Asha chooses 8 and Bala chooses 15. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 2⁸ mod 19 = 9
- Bala sends 2¹⁵ mod 19 = 12
- Asha finds 12⁸ mod 19 = 11
- Bala finds 9¹⁵ mod 19 = 11
- **Shared key = 11**

</details>

**7.** Diffie–Hellman with p = 13 and g = 2. Asha chooses 2 and Bala chooses 8. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 2² mod 13 = 4
- Bala sends 2⁸ mod 13 = 9
- Asha finds 9² mod 13 = 3
- Bala finds 4⁸ mod 13 = 3
- **Shared key = 3**

</details>

**8.** Diffie–Hellman with p = 7 and g = 3. Asha chooses 5 and Bala chooses 3. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 3⁵ mod 7 = 5
- Bala sends 3³ mod 7 = 6
- Asha finds 6⁵ mod 7 = 6
- Bala finds 5³ mod 7 = 6
- **Shared key = 6**

</details>

**9.** Diffie–Hellman with p = 13 and g = 2. Asha chooses 9 and Bala chooses 8. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 2⁹ mod 13 = 5
- Bala sends 2⁸ mod 13 = 9
- Asha finds 9⁹ mod 13 = 1
- Bala finds 5⁸ mod 13 = 1
- **Shared key = 1**

</details>

**10.** Diffie–Hellman with p = 17 and g = 3. Asha chooses 3 and Bala chooses 12. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 3³ mod 17 = 10
- Bala sends 3¹² mod 17 = 4
- Asha finds 4³ mod 17 = 13
- Bala finds 10¹² mod 17 = 13
- **Shared key = 13**

</details>

**11.** Diffie–Hellman with p = 7 and g = 3. Asha chooses 3 and Bala chooses 4. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 3³ mod 7 = 6
- Bala sends 3⁴ mod 7 = 4
- Asha finds 4³ mod 7 = 1
- Bala finds 6⁴ mod 7 = 1
- **Shared key = 1**

</details>

**12.** Diffie–Hellman with p = 23 and g = 5. Asha chooses 6 and Bala chooses 11. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 5⁶ mod 23 = 8
- Bala sends 5¹¹ mod 23 = 22
- Asha finds 22⁶ mod 23 = 1
- Bala finds 8¹¹ mod 23 = 1
- **Shared key = 1**

</details>

**13.** Diffie–Hellman with p = 7 and g = 3. Asha chooses 3 and Bala chooses 2. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 3³ mod 7 = 6
- Bala sends 3² mod 7 = 2
- Asha finds 2³ mod 7 = 1
- Bala finds 6² mod 7 = 1
- **Shared key = 1**

</details>

**14.** Diffie–Hellman with p = 7 and g = 3. Asha chooses 4 and Bala chooses 3. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 3⁴ mod 7 = 4
- Bala sends 3³ mod 7 = 6
- Asha finds 6⁴ mod 7 = 1
- Bala finds 4³ mod 7 = 1
- **Shared key = 1**

</details>

**15.** Diffie–Hellman with p = 17 and g = 3. Asha chooses 15 and Bala chooses 3. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 3¹⁵ mod 17 = 6
- Bala sends 3³ mod 17 = 10
- Asha finds 10¹⁵ mod 17 = 12
- Bala finds 6³ mod 17 = 12
- **Shared key = 12**

</details>

**16.** Diffie–Hellman with p = 13 and g = 2. Asha chooses 10 and Bala chooses 4. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 2¹⁰ mod 13 = 10
- Bala sends 2⁴ mod 13 = 3
- Asha finds 3¹⁰ mod 13 = 3
- Bala finds 10⁴ mod 13 = 3
- **Shared key = 3**

</details>

**17.** Diffie–Hellman with p = 11 and g = 2. Asha chooses 7 and Bala chooses 2. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 2⁷ mod 11 = 7
- Bala sends 2² mod 11 = 4
- Asha finds 4⁷ mod 11 = 5
- Bala finds 7² mod 11 = 5
- **Shared key = 5**

</details>

**18.** Diffie–Hellman with p = 13 and g = 2. Asha chooses 8 and Bala chooses 10. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 2⁸ mod 13 = 9
- Bala sends 2¹⁰ mod 13 = 10
- Asha finds 10⁸ mod 13 = 9
- Bala finds 9¹⁰ mod 13 = 9
- **Shared key = 9**

</details>

**19.** Diffie–Hellman with p = 19 and g = 2. Asha chooses 14 and Bala chooses 4. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 2¹⁴ mod 19 = 6
- Bala sends 2⁴ mod 19 = 16
- Asha finds 16¹⁴ mod 19 = 4
- Bala finds 6⁴ mod 19 = 4
- **Shared key = 4**

</details>

**20.** Diffie–Hellman with p = 23 and g = 5. Asha chooses 15 and Bala chooses 10. Find the shared key.

<details><summary>Show the working</summary>

- Asha sends 5¹⁵ mod 23 = 19
- Bala sends 5¹⁰ mod 23 = 9
- Asha finds 9¹⁵ mod 23 = 6
- Bala finds 19¹⁰ mod 23 = 6
- **Shared key = 6**

</details>

## Remember

### Security goals

**CIA:** confidentiality, integrity, availability. Also authentication and non-repudiation.

| | Passive attack | Active attack |
|---|---|---|
| Does | Listens | Changes, forges, blocks |
| Example | Traffic analysis | Replay, denial of service |
| Best defence | Prevent | Detect and recover |

**Malware** types are explained in [Unit 5](/content/paper-2/unit-05/09-security-and-virtual-machines.md).

**Cryptography** hides the *meaning*. **Steganography** hides the *existence*, for example in the lowest bits of a picture.

### Secret-key cryptography

One key for both sides. For n people, **n(n − 1)/2** keys.

| Classic cipher | Example |
|---|---|
| Caesar (+3) | CAT → FDW |
| Vigenère | A different shift for each letter |
| Transposition | Change the order, keep the letters |
| One-time pad | Unbreakable if the key is random, as long as the text, and used once |

| | Block | Key | Rounds |
|---|---|---|---|
| DES | 64 | 56 | 16 (Feistel) |
| 3DES | 64 | 112 or 168 | 48 |
| **AES** | **128** | 128, 192, 256 | 10, 12, 14 (not Feistel) |

**Modes:** ECB (equal blocks look equal: weak), CBC (chained), CFB, OFB, CTR (parallel), GCM (also checks integrity). Stream ciphers: RC4 (broken), ChaCha20.

### Public-key cryptography

**Start here.** Give everybody an open padlock, and keep the only key. Anyone can lock a box for you; only you can open it.

| Aim | Use |
|---|---|
| Secrecy | Encrypt with the **receiver's public** key |
| Signature | Sign with the **sender's private** key |

#### RSA

1. p = 3, q = 11. n = 33. φ = 2 × 10 = 20.
2. Choose e = 3, with no common factor with 20.
3. d = 7, since 3 × 7 = 21 ≡ 1 (mod 20).
4. Encrypt M = 4: 4³ mod 33 = 64 mod 33 = **31**.
5. Decrypt: 31⁷ mod 33 = **4**.

Its safety rests on the difficulty of *factoring* n.

#### Diffie-Hellman

Both agree on a secret over an open line. p = 23, g = 5; secrets a = 6, b = 15. A sends 5⁶ mod 23 = 8. B sends 5¹⁵ mod 23 = 19. Shared: 19⁶ mod 23 = 8¹⁵ mod 23 = **2**. It rests on the *discrete logarithm*. Without authentication, a **man in the middle** can deceive both. Elliptic curves give the same safety with shorter keys.

**In practice:** a public key method agrees on a session key, then AES does the work. TLS is an example.

### Hash and signature

A hash gives a fixed-size fingerprint: *one-way*, and hard to find two inputs with the same value. MD5 (128 bits) and SHA-1 (160) are broken for this use. SHA-256 is good. By the *birthday* effect, an n-bit hash needs about 2^(n/2) tries for a collision.

```mermaid
flowchart LR
  M[Message] --> H[Hash] -->|sender's private key| S[Signature]
  S -->|sender's public key| V[Hash inside]
  M --> H2[Hash again] --> C{Equal?}
  V --> C
```

A signature gives integrity, authentication and **non-repudiation**; it does **not** give secrecy. A **MAC** uses a shared key, so it cannot give non-repudiation. A **certificate** (X.509), signed by an authority, ties a public key to its owner.

### VPN and firewall

**VPN:** a private tunnel through the public Internet. **IPsec** works at the network layer.

| IPsec | Gives |
|---|---|
| AH | Integrity and authentication, no secrecy |
| **ESP** | Also **encryption** |
| Transport mode | Protects the payload |
| Tunnel mode | Protects the whole packet, with a new header |

| Protection at | Protocol |
|---|---|
| Application | PGP, S/MIME |
| Transport | TLS |
| Network | IPsec |

| Firewall | Looks at |
|---|---|
| Packet filter | Addresses, ports |
| Stateful | Also the state of the connection |
| Proxy (application gateway) | The content |

A **DMZ** is a separate zone for public servers. A firewall does not help against attacks from inside.

## Recall

**RSA with p = 5, q = 11, e = 3. Find d.**

**27**. 3 × 27 = 81 ≡ 1 (mod 40).

---

**How many secret keys do 20 people need for pairwise secrecy?**

**190**.

---

**A signature is checked with whose key?**

The **sender's public** key.
