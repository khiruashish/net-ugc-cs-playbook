# Graphics basics

Drawing on a screen dot by dot: raster and random scan, line, circle and ellipse drawing, filling

## Start

### The idea in one minute

A sports crowd holds up coloured cards and together they make a picture. Each person is one dot. A computer screen does the same with millions of dots, called pixels.

### Words you need first

| Word | Meaning |
|---|---|
| **Pixel** | one dot |
| **Resolution** | number of dots |
| **Frame buffer** | memory that holds the picture |
| **Refresh** | drawing the picture again many times a second |
| **Aliasing** | stair-like edges |

### The whole picture

```mermaid
flowchart LR
N0["Program"]
N1["Frame buffer"]
N2["Display controller"]
N3["Screen"]
N0 --> N1
N1 --> N2
N2 --> N3
```

### Video display devices

CRT shoots electrons at a coated glass. LCD opens and closes tiny light valves. LED and plasma cells give light themselves.

**Advantages**

- **LCD:** thin, low power
- **CRT:** quick, good colours

**Disadvantages and limits**

- **CRT:** heavy, high voltage
- **LCD:** needs a light behind it

### Raster-scan systems

The beam goes row by row over the whole screen, like reading a page.

**Example:** 1024 × 768 with 24 bits: 1024 × 768 × 3 bytes = 2.25 MB.

**Advantages**

- Realistic coloured areas
- Same time for any picture

**Disadvantages and limits**

- Large memory
- Stairs on slanted lines

**Where it is used**

- Televisions, monitors

### Random-scan systems

The beam draws only the lines of the picture, like a pen.

**Advantages**

- Smooth lines, little memory

**Disadvantages and limits**

- No filled areas or photographs
- Flicker with many lines

**Where it is used**

- Old radar and engineering drawing

### Input devices: the basics

Tools that give position, choice, text or value: mouse, joystick, tablet, touch panel, scanner.

**Where it is used**

- Mouse for pointing, tablet for drawing, scanner for pictures

### Points and lines

A line has endless points but the screen has dots. We must choose the nearest dots.

**Disadvantages and limits**

- Slanted lines look like stairs (aliasing)

**Where it is used**

- Everything on a screen is made of them

### Line drawing algorithms

DDA adds the slope step by step and rounds. Bresenham uses only whole numbers and a sign test.

**Advantages**

- **DDA:** simple
- **Bresenham:** faster, no rounding errors

**Disadvantages and limits**

- **DDA:** real numbers and rounding

### Midpoint circle and ellipse

Calculate one part and copy the rest by symmetry. A circle has 8 equal parts and an ellipse 4.

**Advantages**

- Only a small part is calculated

### Scan-line polygon fill

For each row find where it crosses the edges, sort the crossings and fill between pairs.

**Advantages**

- Quick for polygons

**Disadvantages and limits**

- Needs edge lists

### Boundary fill and flood fill

Start at an inner point and spread to neighbours. Boundary fill stops at a border colour. Flood fill replaces one old colour.

**Picture it:** Pouring paint into a shape.

**Disadvantages and limits**

- Deep recursion needs much stack

**Where it is used**

- The bucket tool in drawing programs

## Lesson

### First walk-through

A screen is a grid of tiny dots called **pixels**. **Computer graphics** decides which dots to light.

```mermaid
flowchart TD
  N0["Program"] --> N1
  N1["Frame buffer: a number for each pixel"] --> N2
  N2["Display controller"] --> N3
  N3["Screen"]
```

- **Raster scan:** draws row by row from the top, like reading a page. Used in normal screens.
- **Random (vector) scan:** draws only the lines needed, like a pen.

**Frame buffer** is the memory holding the colour of each pixel.

**Worked example.** A 1024 × 768 screen with 24 bits per pixel: 1024 × 768 × 3 bytes = 2,359,296 bytes = 2.25 MB.

**Drawing a line:** a true line passes between dots, so we choose the nearest ones.

- **DDA:** steps along and adds the slope each time. It uses decimals and rounding.
- **Bresenham:** uses only whole numbers, so it is faster. It keeps a decision value: for a gentle slope, p₀ = 2Δy − Δx.

**Worked example.** Line from (2,2) to (6,4), DDA: Δx = 4, Δy = 2, slope 0.5. Before rounding: (2,2), (3,2.5), (4,3), (5,3.5), (6,4).

**Circle:** the **midpoint algorithm** finds only one eighth of the circle, then mirrors it 8 ways. Starting value: p₀ = 1 − r. An **ellipse** is mirrored 4 ways.

**Filling shapes:** **scan-line fill** fills between edges, row by row. **Boundary fill** spreads until it meets the border colour. **Flood fill** replaces one old colour.

**Anti-aliasing** softens the jagged edges ("staircase" look) by using in-between shades.

**Exam tip.** Resolution is the number of pixels. Aspect ratio is width to height.

**Quick check.** Why is Bresenham preferred to DDA?

<details>
<summary>Show the answer</summary>

It uses only whole-number addition, so it is faster and has no rounding error build-up.

</details>

### Display devices and monitors

- **CRT:** an electron beam hits a phosphor-coated screen. The glow fades, so the picture is redrawn (**refreshed**) many times a second.
- **LCD:** liquid crystals block or pass a back light. **LED** screens use LEDs as that light. **Plasma** and **OLED** pixels make their own light.
- **Shadow mask** CRTs use three beams, red, green and blue, through tiny holes. **Beam penetration** gives only a few colours and is used with random scan.

**Interlacing** draws the odd lines and then the even ones to reduce flicker.

**Worked example.** A 640 × 480 screen refreshed 60 times a second: 640 × 480 × 60 = 18,432,000 pixels per second. Each pixel gets about 54 ns, ignoring the time for the beam to return.

### Refresh rate, aspect ratio and memory

**Worked example.** 800 × 600 pixels with 100 ns for each pixel. One picture: 480,000 × 100 ns = 48 ms, so about **20.8** pictures a second.

**Persistence:** how long the phosphor glows. **Flicker** is seen below about 50 to 60 pictures a second.

**Parts of a CRT:** electron gun, control grid (brightness), focusing system, deflection plates or coils, phosphor screen.

**Layers of an LCD:** polarising film, glass, transparent conductor, liquid crystal, and the same again. The crystal turns the light; the film lets only one direction through.

### Aspect ratio, bitmap and pixmap

**Aspect ratio** = pixel columns ÷ scan lines, such as 1920/1080 = 16:9. **Bitmap:** 1 bit for each pixel (black and white). **Pixmap:** several bits for each pixel. **Depth:** bits for each pixel.

### Colour and screen words

- **Hue:** the colour itself (its main **wavelength**). **Saturation:** how pure. **Brightness:** how strong.
- **Fluorescence:** light while the beam hits the phosphor. **Phosphorescence:** light afterwards. **Persistence:** how long it glows.
- **Side effects of drawing with dots:** staircase lines (jaggies), slanted lines that look fainter, uneven gaps (picket fence). **Anti-aliasing** softens them.

**Worked example.** A 12-megapixel picture with 24-bit colour needs 12 × 3 = 36 MB; black and white at 1 bit needs 1.5 MB.

### Input devices

Keyboard, mouse, trackball, joystick, touch panel, **light pen** (senses the glow on a CRT), **digitiser tablet** (traces drawings) and scanner. Graphics software groups them by what they give: **locator** (a position), **stroke** (many positions), **valuator** (a number), **choice**, **pick** (an object) and **string**.

### DDA and Bresenham, step by step

Line from (0, 0) to (5, 3). Δx = 5, Δy = 3.

![Bresenham line from (0, 0) to (5, 3): the chosen pixels against the true line](/assets/diagrams/bresenham-line.svg)

**DDA:** slope 0.6. The y values are 0, 0.6, 1.2, 1.8, 2.4, 3.0. Rounded: 0, 1, 1, 2, 2, 3.

**Bresenham:** p₀ = 2Δy − Δx = 1. If p ≥ 0, go up and add 2Δy − 2Δx = −4. If p &lt; 0, stay level and add 2Δy = 6.

| Step | p | Next point |
|---|---|---|
| 0 | 1 | (1, 1) |
| 1 | −3 | (2, 1) |
| 2 | 3 | (3, 2) |
| 3 | −1 | (4, 2) |
| 4 | 5 | (5, 3) |

Both choose the same dots, but Bresenham used only whole numbers.

### Side effects of scan conversion

- **Staircase (jaggies):** a slanting line looks like steps.
- **Unequal intensity:** a diagonal line has the same number of dots over a longer length, so it looks fainter: by a factor of √2 at 45°.
- **Overstrike:** a dot drawn twice looks brighter.
- **Picket fence problem:** evenly spaced bars do not fall on whole pixels. **Global aliasing** moves the bars unevenly; **local aliasing** keeps the distance but changes the total length.

**Anti-aliasing:** **supersampling** (work at a higher resolution, then average) and **area sampling** (brightness = part of the pixel covered).

### Midpoint circle, step by step

Radius 5, centre at the origin. Start at (0, 5) with p = 1 − 5 = −4. If p &lt; 0: x increases, y stays, and p increases by 2x + 1 (new x). Otherwise y also decreases, and p increases by 2x + 1 − 2y (new values).

| p | Next (x, y) | New p |
|---|---|---|
| −4 | (1, 5) | −4 + 3 = −1 |
| −1 | (2, 5) | −1 + 5 = 4 |
| 4 | (3, 4) | 4 + 7 − 8 = 3 |
| 3 | (4, 3) | Stop, because x ≥ y |

Mirror each dot 8 ways: (2, 5) also gives (5, 2), (−2, 5) and so on. The **midpoint ellipse** works alike but has two regions, because the slope passes −1 on the way.

### Filling shapes

**Scan-line fill:** for each row, find where it crosses the edges, sort the crossings and fill between pairs. At a corner, count carefully, or the wrong side is filled.

![Scan-line fill: crossings on one row are sorted and filled in pairs](/assets/diagrams/scan-line-fill.svg)

**Inside or outside?** **Odd-even rule:** draw a ray from the point; an odd number of crossings means inside. **Non-zero winding rule:** count direction as well.

**Boundary fill** starts inside and spreads until it meets the border colour. **Flood fill** replaces the old inside colour, so the border may have many colours. Both spread to **4** neighbours (up, down, left, right) or **8** (with diagonals). An 8-connected fill can leak through a thin diagonal border.

### Segments and GKS

A **segment** is a named group of drawing commands. You can move, turn, resize, hide, highlight or delete it as a unit. **GKS** was the first international graphics standard; **PHIGS** added 3-D and nested structures.

**DDA, worked:** from (0, 0) to (10, 5): slope 0.5, so (0, 0), (1, 0.5), (2, 1), (3, 1.5) before rounding.

## Examples

### Frame buffer, colours and pixel time

Memory = width × height × bits for each pixel.

**1.** How many colours can a 640 × 480 screen with 1 bit for each pixel show?

<details><summary>Show the working</summary>

- 2¹ = **2**
- The number of pixels does not matter here.

</details>

**2.** How much memory does a 1920 × 1080 screen need with 32 bits for each pixel?

<details><summary>Show the working</summary>

- 1920 × 1080 × 32 = 66,355,200 bits
- ÷ 8 = 8,294,400 bytes
- ÷ 1024 = **8,100 KB**

</details>

**3.** How much memory does a 640 × 480 screen need with 24 bits for each pixel?

<details><summary>Show the working</summary>

- 640 × 480 × 24 = 7,372,800 bits
- ÷ 8 = 921,600 bytes
- ÷ 1024 = **900 KB**

</details>

**4.** How many colours can a 320 × 200 screen with 16 bits for each pixel show?

<details><summary>Show the working</summary>

- 2¹⁶ = **65,536**
- The number of pixels does not matter here.

</details>

**5.** A 800 × 600 screen is drawn 60 times a second. Ignoring the return time of the beam, how long does one pixel take?

<details><summary>Show the working</summary>

- Pixels in one second = 800 × 600 × 60 = 28,800,000
- 1 ÷ 28,800,000 s = **34.72 ns**

</details>

**6.** A 320 × 200 screen is drawn 85 times a second. Ignoring the return time of the beam, how long does one pixel take?

<details><summary>Show the working</summary>

- Pixels in one second = 320 × 200 × 85 = 5,440,000
- 1 ÷ 5,440,000 s = **183.82 ns**

</details>

**7.** A 1024 × 768 screen is drawn 85 times a second. Ignoring the return time of the beam, how long does one pixel take?

<details><summary>Show the working</summary>

- Pixels in one second = 1024 × 768 × 85 = 66,846,720
- 1 ÷ 66,846,720 s = **14.96 ns**

</details>

**8.** How many colours can a 1280 × 1024 screen with 4 bits for each pixel show?

<details><summary>Show the working</summary>

- 2⁴ = **16**
- The number of pixels does not matter here.

</details>

**9.** A 320 × 200 screen is drawn 60 times a second. Ignoring the return time of the beam, how long does one pixel take?

<details><summary>Show the working</summary>

- Pixels in one second = 320 × 200 × 60 = 3,840,000
- 1 ÷ 3,840,000 s = **260.42 ns**

</details>

**10.** A 800 × 600 screen is drawn 85 times a second. Ignoring the return time of the beam, how long does one pixel take?

<details><summary>Show the working</summary>

- Pixels in one second = 800 × 600 × 85 = 40,800,000
- 1 ÷ 40,800,000 s = **24.51 ns**

</details>

**11.** How much memory does a 320 × 200 screen need with 24 bits for each pixel?

<details><summary>Show the working</summary>

- 320 × 200 × 24 = 1,536,000 bits
- ÷ 8 = 192,000 bytes
- ÷ 1024 = **187.5 KB**

</details>

**12.** How many colours can a 320 × 200 screen with 4 bits for each pixel show?

<details><summary>Show the working</summary>

- 2⁴ = **16**
- The number of pixels does not matter here.

</details>

**13.** A 1920 × 1080 screen is drawn 85 times a second. Ignoring the return time of the beam, how long does one pixel take?

<details><summary>Show the working</summary>

- Pixels in one second = 1920 × 1080 × 85 = 176,256,000
- 1 ÷ 176,256,000 s = **5.67 ns**

</details>

**14.** How many colours can a 640 × 480 screen with 8 bits for each pixel show?

<details><summary>Show the working</summary>

- 2⁸ = **256**
- The number of pixels does not matter here.

</details>

**15.** How many colours can a 800 × 600 screen with 4 bits for each pixel show?

<details><summary>Show the working</summary>

- 2⁴ = **16**
- The number of pixels does not matter here.

</details>

**16.** How many colours can a 1920 × 1080 screen with 32 bits for each pixel show?

<details><summary>Show the working</summary>

- 2³² = **4,294,967,296**
- The number of pixels does not matter here.

</details>

**17.** A 320 × 200 screen is drawn 75 times a second. Ignoring the return time of the beam, how long does one pixel take?

<details><summary>Show the working</summary>

- Pixels in one second = 320 × 200 × 75 = 4,800,000
- 1 ÷ 4,800,000 s = **208.33 ns**

</details>

**18.** How much memory does a 1024 × 768 screen need with 16 bits for each pixel?

<details><summary>Show the working</summary>

- 1024 × 768 × 16 = 12,582,912 bits
- ÷ 8 = 1,572,864 bytes
- ÷ 1024 = **1,536 KB**

</details>

**19.** How many colours can a 1920 × 1080 screen with 16 bits for each pixel show?

<details><summary>Show the working</summary>

- 2¹⁶ = **65,536**
- The number of pixels does not matter here.

</details>

**20.** How many colours can a 1920 × 1080 screen with 4 bits for each pixel show?

<details><summary>Show the working</summary>

- 2⁴ = **16**
- The number of pixels does not matter here.

</details>

### Drawing a line: DDA and Bresenham

DDA adds the slope and rounds. Bresenham uses only whole numbers: if p ≥ 0, go up and add 2dy − 2dx; if not, add 2dy.

**1.** Draw the line from (8, 0) to (16, 7) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 8, dy = 7, first p = 2dy − dx = 6
- p = 6, 0 or more: go up, plot (9, 1)
- p = 4, 0 or more: go up, plot (10, 2)
- p = 2, 0 or more: go up, plot (11, 3)
- p = 0, 0 or more: go up, plot (12, 4)
- p = −2, negative: stay level, plot (13, 4)
- p = 12, 0 or more: go up, plot (14, 5)
- p = 10, 0 or more: go up, plot (15, 6)
- p = 8, 0 or more: go up, plot (16, 7)
- **(8, 0) (9, 1) (10, 2) (11, 3) (12, 4) (13, 4) (14, 5) (15, 6) (16, 7)**

</details>

**2.** Draw the line from (9, 7) to (13, 9) by DDA.

<details><summary>Show the working</summary>

- dx = 4, dy = 2, so take 4 steps: x grows by 1 and y by 0.5
- y before rounding: 7, 7.5, 8, 8.5, 9
- **(9, 7) (10, 8) (11, 8) (12, 9) (13, 9)**
- A half is rounded up.

</details>

**3.** Draw the line from (0, 5) to (7, 7) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 7, dy = 2, first p = 2dy − dx = −3
- p = −3, negative: stay level, plot (1, 5)
- p = 1, 0 or more: go up, plot (2, 6)
- p = −9, negative: stay level, plot (3, 6)
- p = −5, negative: stay level, plot (4, 6)
- p = −1, negative: stay level, plot (5, 6)
- p = 3, 0 or more: go up, plot (6, 7)
- p = −7, negative: stay level, plot (7, 7)
- **(0, 5) (1, 5) (2, 6) (3, 6) (4, 6) (5, 6) (6, 7) (7, 7)**

</details>

**4.** Draw the line from (5, 9) to (12, 14) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 7, dy = 5, first p = 2dy − dx = 3
- p = 3, 0 or more: go up, plot (6, 10)
- p = −1, negative: stay level, plot (7, 10)
- p = 9, 0 or more: go up, plot (8, 11)
- p = 5, 0 or more: go up, plot (9, 12)
- p = 1, 0 or more: go up, plot (10, 13)
- p = −3, negative: stay level, plot (11, 13)
- p = 7, 0 or more: go up, plot (12, 14)
- **(5, 9) (6, 10) (7, 10) (8, 11) (9, 12) (10, 13) (11, 13) (12, 14)**

</details>

**5.** Draw the line from (5, 5) to (13, 7) by DDA.

<details><summary>Show the working</summary>

- dx = 8, dy = 2, so take 8 steps: x grows by 1 and y by 0.25
- y before rounding: 5, 5.25, 5.5, 5.75, 6, 6.25, 6.5, 6.75, 7
- **(5, 5) (6, 5) (7, 6) (8, 6) (9, 6) (10, 6) (11, 7) (12, 7) (13, 7)**
- A half is rounded up.

</details>

**6.** Draw the line from (8, 4) to (15, 9) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 7, dy = 5, first p = 2dy − dx = 3
- p = 3, 0 or more: go up, plot (9, 5)
- p = −1, negative: stay level, plot (10, 5)
- p = 9, 0 or more: go up, plot (11, 6)
- p = 5, 0 or more: go up, plot (12, 7)
- p = 1, 0 or more: go up, plot (13, 8)
- p = −3, negative: stay level, plot (14, 8)
- p = 7, 0 or more: go up, plot (15, 9)
- **(8, 4) (9, 5) (10, 5) (11, 6) (12, 7) (13, 8) (14, 8) (15, 9)**

</details>

**7.** Draw the line from (7, 4) to (14, 6) by DDA.

<details><summary>Show the working</summary>

- dx = 7, dy = 2, so take 7 steps: x grows by 1 and y by 0.286
- y before rounding: 4, 4.29, 4.57, 4.86, 5.14, 5.43, 5.71, 6
- **(7, 4) (8, 4) (9, 5) (10, 5) (11, 5) (12, 5) (13, 6) (14, 6)**
- A half is rounded up.

</details>

**8.** Draw the line from (3, 5) to (7, 8) by DDA.

<details><summary>Show the working</summary>

- dx = 4, dy = 3, so take 4 steps: x grows by 1 and y by 0.75
- y before rounding: 5, 5.75, 6.5, 7.25, 8
- **(3, 5) (4, 6) (5, 7) (6, 7) (7, 8)**
- A half is rounded up.

</details>

**9.** Draw the line from (7, 8) to (15, 12) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 8, dy = 4, first p = 2dy − dx = 0
- p = 0, 0 or more: go up, plot (8, 9)
- p = −8, negative: stay level, plot (9, 9)
- p = 0, 0 or more: go up, plot (10, 10)
- p = −8, negative: stay level, plot (11, 10)
- p = 0, 0 or more: go up, plot (12, 11)
- p = −8, negative: stay level, plot (13, 11)
- p = 0, 0 or more: go up, plot (14, 12)
- p = −8, negative: stay level, plot (15, 12)
- **(7, 8) (8, 9) (9, 9) (10, 10) (11, 10) (12, 11) (13, 11) (14, 12) (15, 12)**

</details>

**10.** Draw the line from (0, 4) to (4, 6) by DDA.

<details><summary>Show the working</summary>

- dx = 4, dy = 2, so take 4 steps: x grows by 1 and y by 0.5
- y before rounding: 4, 4.5, 5, 5.5, 6
- **(0, 4) (1, 5) (2, 5) (3, 6) (4, 6)**
- A half is rounded up.

</details>

**11.** Draw the line from (8, 9) to (15, 13) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 7, dy = 4, first p = 2dy − dx = 1
- p = 1, 0 or more: go up, plot (9, 10)
- p = −5, negative: stay level, plot (10, 10)
- p = 3, 0 or more: go up, plot (11, 11)
- p = −3, negative: stay level, plot (12, 11)
- p = 5, 0 or more: go up, plot (13, 12)
- p = −1, negative: stay level, plot (14, 12)
- p = 7, 0 or more: go up, plot (15, 13)
- **(8, 9) (9, 10) (10, 10) (11, 11) (12, 11) (13, 12) (14, 12) (15, 13)**

</details>

**12.** Draw the line from (2, 9) to (9, 15) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 7, dy = 6, first p = 2dy − dx = 5
- p = 5, 0 or more: go up, plot (3, 10)
- p = 3, 0 or more: go up, plot (4, 11)
- p = 1, 0 or more: go up, plot (5, 12)
- p = −1, negative: stay level, plot (6, 12)
- p = 11, 0 or more: go up, plot (7, 13)
- p = 9, 0 or more: go up, plot (8, 14)
- p = 7, 0 or more: go up, plot (9, 15)
- **(2, 9) (3, 10) (4, 11) (5, 12) (6, 12) (7, 13) (8, 14) (9, 15)**

</details>

**13.** Draw the line from (3, 4) to (7, 6) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 4, dy = 2, first p = 2dy − dx = 0
- p = 0, 0 or more: go up, plot (4, 5)
- p = −4, negative: stay level, plot (5, 5)
- p = 0, 0 or more: go up, plot (6, 6)
- p = −4, negative: stay level, plot (7, 6)
- **(3, 4) (4, 5) (5, 5) (6, 6) (7, 6)**

</details>

**14.** Draw the line from (5, 1) to (9, 3) by DDA.

<details><summary>Show the working</summary>

- dx = 4, dy = 2, so take 4 steps: x grows by 1 and y by 0.5
- y before rounding: 1, 1.5, 2, 2.5, 3
- **(5, 1) (6, 2) (7, 2) (8, 3) (9, 3)**
- A half is rounded up.

</details>

**15.** Draw the line from (0, 5) to (6, 8) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 6, dy = 3, first p = 2dy − dx = 0
- p = 0, 0 or more: go up, plot (1, 6)
- p = −6, negative: stay level, plot (2, 6)
- p = 0, 0 or more: go up, plot (3, 7)
- p = −6, negative: stay level, plot (4, 7)
- p = 0, 0 or more: go up, plot (5, 8)
- p = −6, negative: stay level, plot (6, 8)
- **(0, 5) (1, 6) (2, 6) (3, 7) (4, 7) (5, 8) (6, 8)**

</details>

**16.** Draw the line from (0, 0) to (4, 3) by DDA.

<details><summary>Show the working</summary>

- dx = 4, dy = 3, so take 4 steps: x grows by 1 and y by 0.75
- y before rounding: 0, 0.75, 1.5, 2.25, 3
- **(0, 0) (1, 1) (2, 2) (3, 2) (4, 3)**
- A half is rounded up.

</details>

**17.** Draw the line from (7, 1) to (14, 6) by DDA.

<details><summary>Show the working</summary>

- dx = 7, dy = 5, so take 7 steps: x grows by 1 and y by 0.714
- y before rounding: 1, 1.71, 2.43, 3.14, 3.86, 4.57, 5.29, 6
- **(7, 1) (8, 2) (9, 2) (10, 3) (11, 4) (12, 5) (13, 5) (14, 6)**
- A half is rounded up.

</details>

**18.** Draw the line from (2, 5) to (10, 11) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 8, dy = 6, first p = 2dy − dx = 4
- p = 4, 0 or more: go up, plot (3, 6)
- p = 0, 0 or more: go up, plot (4, 7)
- p = −4, negative: stay level, plot (5, 7)
- p = 8, 0 or more: go up, plot (6, 8)
- p = 4, 0 or more: go up, plot (7, 9)
- p = 0, 0 or more: go up, plot (8, 10)
- p = −4, negative: stay level, plot (9, 10)
- p = 8, 0 or more: go up, plot (10, 11)
- **(2, 5) (3, 6) (4, 7) (5, 7) (6, 8) (7, 9) (8, 10) (9, 10) (10, 11)**

</details>

**19.** Draw the line from (2, 6) to (7, 8) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 5, dy = 2, first p = 2dy − dx = −1
- p = −1, negative: stay level, plot (3, 6)
- p = 3, 0 or more: go up, plot (4, 7)
- p = −3, negative: stay level, plot (5, 7)
- p = 1, 0 or more: go up, plot (6, 8)
- p = −5, negative: stay level, plot (7, 8)
- **(2, 6) (3, 6) (4, 7) (5, 7) (6, 8) (7, 8)**

</details>

**20.** Draw the line from (4, 5) to (9, 8) by Bresenham’s method.

<details><summary>Show the working</summary>

- dx = 5, dy = 3, first p = 2dy − dx = 1
- p = 1, 0 or more: go up, plot (5, 6)
- p = −3, negative: stay level, plot (6, 6)
- p = 3, 0 or more: go up, plot (7, 7)
- p = −1, negative: stay level, plot (8, 7)
- p = 5, 0 or more: go up, plot (9, 8)
- **(4, 5) (5, 6) (6, 6) (7, 7) (8, 7) (9, 8)**

</details>

## Remember

### Display

**Start here.** A picture on the screen is a grid of dots, *pixels*. The colours of all dots are kept in a memory called the **frame buffer**.

| | Raster scan | Random (vector) scan |
|---|---|---|
| Draws | Line by line, the whole screen | Only the lines of the picture |
| Memory | Frame buffer of pixels | List of drawing commands |
| Good for | Photos, shading | Sharp line drawings |
| Weak point | Jagged edges (*aliasing*) | No real shading |

**Frame buffer size** = width × height × bits per pixel. 1024 × 768 × 24 bits = 2,359,296 bytes = **2.25 MB**.

**Colours:** n bits give 2ⁿ. With a *lookup table* of 24-bit entries, 8 bits per pixel show 256 colours at once out of 16.7 million.

- **Refresh rate:** times per second that the picture is redrawn. **Interlacing:** odd lines, then even lines.
- **Colour CRT:** *shadow mask* (many colours), *beam penetration* (four colours, for random scan).
- **Flat panels:** LCD (needs a back light), LED and OLED, plasma.
- **Aspect ratio** and **resolution** describe the grid.

**Input devices:** keyboard, mouse, trackball, joystick, light pen, touch panel, digitiser, scanner. *Logical* classes: locator, stroke, string, valuator, choice, pick.

### Drawing a line

**Start here.** The true line passes between pixels. For each step, choose the nearer pixel.

#### DDA

Steps = max(∣Δx∣, ∣Δy∣). Add Δx/steps and Δy/steps each time and round. It is simple but uses fractions.

#### Bresenham (slope 0 to 1)

Only whole numbers, so it is fast.

> p₀ = 2Δy − Δx. If p < 0: next (x + 1, y), p = p + 2Δy. If not: next (x + 1, y + 1), p = p + 2Δy − 2Δx.

**Worked example.** From (2, 3) to (8, 7): Δx = 6, Δy = 4. p₀ = 2, 2Δy = 8, 2Δy − 2Δx = −4.

| Step | p | Next pixel |
|---|---|---|
| Start | 2 | (2, 3) |
| 1 | 2 | (3, 4) |
| 2 | −2 | (4, 4) |
| 3 | 6 | (5, 5) |
| 4 | 2 | (6, 6) |
| 5 | −2 | (7, 6) |
| 6 | 6 | (8, 7) |

#### Midpoint circle

Work out one **eighth** and copy it by symmetry.

> p₀ = 1 − r. If p < 0: next (x + 1, y), p = p + 2x + 1. If not: next (x + 1, y − 1), p = p + 2x + 1 − 2y, with the *new* x and y.

**Worked example.** r = 8, start (0, 8), p₀ = −7.

| p | Next pixel |
|---|---|
| −7 | (1, 8) |
| −4 | (2, 8) |
| 1 | (3, 7) |
| −6 | (4, 7) |
| 3 | (5, 6) |

**Ellipse:** symmetry gives a **quarter**. There are two regions, split where the slope is −1: step in x first, then in y. For region 1, p₀ = b² − a²b + a²/4.

### Filling

| Method | Starts from | Rule |
|---|---|---|
| Scan line | Edges of the polygon | On each line, sort the crossings and fill between pairs |
| Boundary fill | A point inside | Spread until the **boundary colour** |
| Flood fill | A point inside | Replace one **old colour** |

*4-connected* spreads to 4 neighbours; *8-connected* also diagonally, and can leak through a thin diagonal line.

**Inside or outside?** *Odd-even:* draw a ray; an odd number of crossings is inside. *Winding number:* non-zero is inside. They can differ for a star.

## Recall

**How many bytes does a 640 × 480 screen with 256 colours need?**

**307,200** (300 KB).

---

**Bresenham from (0, 0) to (5, 2). Find p₀.**

**−1**. 4 − 5.
