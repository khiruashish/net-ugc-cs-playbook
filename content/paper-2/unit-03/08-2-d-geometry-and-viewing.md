# 2-D geometry and viewing

Move, turn and resize shapes with matrices; window to viewport; clipping lines and polygons

## Start

### The idea in one minute

When you drag, pinch and turn a photo on your phone, three operations happen: move, change size, rotate. Each is a small calculation on every point.

### Words you need first

| Word | Meaning |
|---|---|
| **Matrix** | a table of numbers |
| **Homogeneous coordinates** | (x, y, 1) in place of (x, y) |
| **Window** | the part of the world you choose |
| **Viewport** | the place on the screen |
| **Clipping** | cutting away what is outside |

### The whole picture

```mermaid
flowchart LR
N0["Model"]
N1["World"]
N2["Viewing window"]
N3["Normalised"]
N4["Screen"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Translation, scaling, rotation

Translation adds a distance. Scaling multiplies. Rotation turns by an angle.

**Example:** Move (2, 3) by (4, 1): (6, 4). Scale by 2: (4, 6). Turn 90° to the left: (−3, 2).

**Where it is used**

- Games, maps, drawing programs

> **Common mistake:** Rotation and scaling are about the origin unless you first move the fixed point there.

### Reflection and shear: the basics

Reflection is a mirror image. Shear pushes the top sideways, like italic letters.

**Example:** Mirror in the x-axis: (2, 3) becomes (2, −3).

**Where it is used**

- Mirror pictures, slanted letters

### Homogeneous coordinates

With a third number 1, moving also becomes a matrix multiplication.

**Advantages**

- All changes join into one matrix

**Disadvantages and limits**

- One more number for each point

### Composite transformations

Several changes in a row become one matrix.

**Example:** Turn about a point P: move P to the origin, turn, move back.

**Advantages**

- One matrix does many steps

**Disadvantages and limits**

- The order matters

> **Common mistake:** The order matters: move then turn is not the same as turn then move.

### Transformation between coordinate systems

The same point is described from another corner or direction, like changing the starting point on a map.

**Where it is used**

- Placing one drawing inside another

### Viewing pipeline and reference frame

The steps from the world to the screen. The viewing frame says where the camera stands and which way is up.

**Where it is used**

- Moving and zooming a map

### Window to viewport: the basics

Keep the relative place: a point in the middle of the window goes to the middle of the viewport.

**Disadvantages and limits**

- Different width-to-height ratios stretch the picture

**Where it is used**

- Zoom and pan

### Line clipping

Keep only the part of a line inside the window.

**Main points**

- **Cohen-Sutherland:** 4-bit codes for regions
- **Liang-Barsky:** uses parameters, fewer divisions

**Advantages**

- No time is lost on invisible parts

### Polygon clipping

Sutherland-Hodgman cuts the polygon against one edge at a time.

**Disadvantages and limits**

- Can give extra lines with concave shapes; Weiler-Atherton does not

## Lesson

### First walk-through

**Transformation** means moving or changing a shape by changing its points.

```mermaid
flowchart LR
  R["Transformations"] --> N0["Translation: move"]
  R --> N1["Scaling: change size"]
  R --> N2["Rotation: turn"]
  R --> N3["Reflection: mirror"]
  R --> N4["Shear: slant"]
```

- **Translation (move):** x′ = x + tx, y′ = y + ty.
- **Scaling (resize):** x′ = x·sx, y′ = y·sy.
- **Rotation by θ, anticlockwise about the origin:** x′ = x cos θ − y sin θ, y′ = x sin θ + y cos θ.
- **Reflection (mirror):** about the x-axis, (x, y) becomes (x, −y).
- **Shear (slant):** x′ = x + shx·y.

**Worked example.** Rotate (1, 0) by 90°: x′ = 0, y′ = 1. The point moves to (0, 1).

**Homogeneous coordinates** write (x, y) as (x, y, 1). Then every change, even a move, becomes a 3 × 3 matrix, and several can be multiplied into one. Order matters: moving and then rotating is not the same as rotating and then moving.

To rotate about any point: move it to the origin, rotate, and move back.

**Window to viewport:** the **window** is the part of the world you choose to see. The **viewport** is where it appears on screen.

**Clipping** cuts away what is outside the window.

- **Cohen-Sutherland (lines):** gives each end a 4-bit code. Both codes 0000: keep. AND of the codes not 0000: throw away. Otherwise cut and check again.
- **Liang-Barsky (lines):** uses line equations and does less work.
- **Sutherland-Hodgman (polygons):** clips against one window edge at a time. It works well for convex shapes. **Weiler-Atherton** also handles concave ones.

**Exam tip.** Two rotations add up: R(30°) then R(60°) is R(90°).

**Quick check.** Both ends of a line are to the left of the window. What happens?

<details>
<summary>Show the answer</summary>

Both codes share the "left" bit, so the AND is not 0000 and the line is rejected.

</details>

### Transformation matrices

In homogeneous form a point is the column (x, y, 1).

```text
Move             Scale            Rotate by θ
1  0  tx         sx 0  0          cos θ  -sin θ  0
0  1  ty         0  sy 0          sin θ   cos θ  0
0  0  1          0  0  1          0       0      1
```

Without the extra 1, moving would need addition while the others need multiplication. With it, everything is multiplication, so a list of steps becomes one matrix.

### Recognising a transformation from its matrix

Look at the pattern (points as columns):

```text
1 0 3        2 0 0        0 -1 0       1 0 0        1 2 0
0 1 4        0 3 0        1  0 0       0 -1 0       0 1 0
0 0 1        0 0 1        0  0 1       0 0 1        0 0 1
move 3,4     scale 2,3    turn 90°     mirror x     shear x
```

If points are written as **rows**, the movement numbers stand in the last row and the matrices are multiplied in the other order. Check which way the question writes points.

The **determinant** of the 2 × 2 part is the factor for area: a scale of 2 and 3 makes the area 6 times. A turn has 1 and a mirror −1.

### Reflection and shear

| Mirror line | (x, y) becomes |
|---|---|
| x-axis | (x, −y) |
| y-axis | (−x, y) |
| Origin | (−x, −y) |
| y = x | (y, x) |
| y = −x | (−y, −x) |

**Shear** slides layers over each other, like pushing a pack of cards. x-shear with 2: (1, 3) becomes (1 + 2 × 3, 3) = (7, 3).

### Composite transformations, worked

**Worked example.** Rotate the point (3, 2) by 90° about (1, 1).

```mermaid
flowchart TD
  A["Turn around a point P"] --> B["Move P to the origin"]
  B --> C["Rotate"]
  C --> D["Move back"]
```

1. Move so that (1, 1) becomes the origin: (2, 1).
2. Rotate 90°: (x, y) becomes (−y, x): (−1, 2).
3. Move back: (0, 3).

Read the matrices from right to left: T(1,1) · R(90°) · T(−1,−1).

**Which can be swapped?** Two moves, two scalings, two rotations about the same point, and rotation with **uniform** scaling. A move and a rotation cannot be swapped.

### Pivot point, fixed point and mirror line

| Term | Belongs to |
|---|---|
| Pivot point | Rotation |
| Fixed point | Scaling |
| Mirror line | Reflection |
| Distortion of shape | Shear |

"Reflection about the **y-axis**" is the same as "about the line **x = 0**".

**Affine transformations** keep straight lines straight and parallel lines parallel: move, scale, turn, mirror, shear, and parallel projection. Perspective is not affine.

**3-D window to viewport, worked:** window from (0, 0, 0) to (4, 5, 2), viewport from (1, 1, 1) to (9, 11, 5). Scale: 8/4 = 2, 10/5 = 2, 4/2 = 2. Shift: 1 − 2 × 0 = 1 on each axis. So x′ = 2x + 1, y′ = 2y + 1, z′ = 2z + 1.

### Scaling around a point; how many corners after clipping?

**Keep one corner fixed:** new = fixed + s × (old − fixed).

**Worked example.** Double the triangle (0, 0), (2, 0), (4, 6), keeping (4, 6) fixed: (0, 0) → (4 − 8, 6 − 12) = (−4, −6); (2, 0) → (0, −6).

**Clipping a triangle by a rectangle:** each of the 4 edges can add one corner, so at most 3 + 4 = **7** corners.

**2-D viewing, in order:** build the scene in world coordinates → convert to viewing coordinates → normalise the window → map to the device.

**Same shape, new width:** = 1200 × 900 made 800 wide: 900 × 800/1200 = 600 high.

### The viewing pipeline

```mermaid
flowchart LR
  M[Modelling coordinates] --> W[World coordinates] --> V[Viewing coordinates] --> N[Normalised, 0 to 1] --> D[Device pixels]
```

**Window to viewport formula:** xv = xvmin + (xw − xwmin) × sx, where sx = viewport width ÷ window width. The same goes for y.

**Worked example.** Window 0 to 10, viewport 100 to 300: sx = 20. The point xw = 4 goes to 100 + 80 = 180.

If sx and sy differ, circles look like ellipses.

### Line clipping, worked (Cohen-Sutherland)

Each end gets 4 bits: top, bottom, right, left.

![Cohen-Sutherland region codes around the window, with one line accepted, one rejected and one to be cut](/assets/diagrams/cohen-sutherland-regions.svg)

| 1001 | 1000 | 1010 |
|---|---|---|
| 0001 | **0000** window | 0010 |
| 0101 | 0100 | 0110 |

**Worked example.** Window 0 to 10. Line (−5, 5) to (5, 5). Codes 0001 and 0000. The AND is 0000, so it is neither accepted nor rejected. Cut at the left edge x = 0: it becomes (0, 5) to (5, 5), with both codes 0000. Keep it.

**Liang-Barsky** writes the line as x = x₁ + uΔx with u from 0 to 1 and finds the entering and leaving u directly.

### Polygon clipping, worked (Sutherland-Hodgman)

Take each side of the polygon and one edge of the window. Four cases decide what to output:

| From | To | Output |
|---|---|---|
| Outside | Inside | Crossing point and the end point |
| Inside | Inside | End point |
| Inside | Outside | Crossing point |
| Outside | Outside | Nothing |

Do this for left, right, bottom and top in turn. For a concave polygon that splits in two, it may leave an extra joining line; **Weiler-Atherton** avoids this.

### Which clipping method is for what?

| Method | Clips |
|---|---|
| Cohen-Sutherland, Liang-Barsky, Cyrus-Beck, Nicholl-Lee-Nicholl | Lines |
| Sutherland-Hodgman | Polygons, against a **convex** window |
| Weiler-Atherton | Any polygon, also concave ones |

**Nicholl-Lee-Nicholl** makes the fewest calculations, but works only in 2-D.

**Clipping** removes the parts outside the window. It does not zoom, copy or add anything.

## Examples

### Moving, scaling, turning and reflecting a point

To turn about another point: move it to the origin, turn, and move back.

**1.** Rotate (9, −1) by 180° anticlockwise about (−1, 0).

<details><summary>Show the working</summary>

- Move the centre to the origin: (10, −1)
- Rotate, (x, y) → (−x, −y): (−10, 1)
- Move back: **(−11, 1)**

</details>

**2.** Translate (2, −5) by (−1, −3).

<details><summary>Show the working</summary>

- (2 + (−1), −5 + (−3))
- **(1, −8)**

</details>

**3.** Rotate (0, −5) by 270° anticlockwise about (−2, −4).

<details><summary>Show the working</summary>

- Move the centre to the origin: (2, −1)
- Rotate, (x, y) → (y, −x): (−1, −2)
- Move back: **(−3, −6)**

</details>

**4.** Translate (4, 4) by (−4, 2).

<details><summary>Show the working</summary>

- (4 + (−4), 4 + 2)
- **(0, 6)**

</details>

**5.** Scale (−3, 2) by 3 in x and 2 in y, about the origin.

<details><summary>Show the working</summary>

- (−3 × 3, 2 × 2)
- **(−9, 4)**

</details>

**6.** Translate (4, 6) by (−1, 5).

<details><summary>Show the working</summary>

- (4 + (−1), 6 + 5)
- **(3, 11)**

</details>

**7.** Translate (2, 5) by (−5, −2).

<details><summary>Show the working</summary>

- (2 + (−5), 5 + (−2))
- **(−3, 3)**

</details>

**8.** Shear (−1, 4) in the x direction with factor 2.

<details><summary>Show the working</summary>

- x′ = x + factor × y, and y stays
- −1 + 2 × 4
- **(7, 4)**

</details>

**9.** Rotate (−1, 3) by 90° anticlockwise about the origin.

<details><summary>Show the working</summary>

- For 90°: (x, y) → (−y, x)
- **(−3, −1)**

</details>

**10.** Rotate (0, 1) by 270° anticlockwise about the origin.

<details><summary>Show the working</summary>

- For 270°: (x, y) → (y, −x)
- **(1, 0)**

</details>

**11.** Scale (−5, 1) by 2 in x and 2 in y, about the origin.

<details><summary>Show the working</summary>

- (−5 × 2, 1 × 2)
- **(−10, 2)**

</details>

**12.** Rotate (−4, 9) by 270° anticlockwise about the origin.

<details><summary>Show the working</summary>

- For 270°: (x, y) → (y, −x)
- **(9, 4)**

</details>

**13.** Translate (−1, −1) by (−5, 4).

<details><summary>Show the working</summary>

- (−1 + (−5), −1 + 4)
- **(−6, 3)**

</details>

**14.** Reflect (7, 7) in the origin.

<details><summary>Show the working</summary>

- (x, y) → (−x, −y)
- **(−7, −7)**

</details>

**15.** Shear (9, −5) in the x direction with factor 2.

<details><summary>Show the working</summary>

- x′ = x + factor × y, and y stays
- 9 + 2 × (−5)
- **(−1, −5)**

</details>

**16.** Shear (−5, −2) in the x direction with factor 2.

<details><summary>Show the working</summary>

- x′ = x + factor × y, and y stays
- −5 + 2 × (−2)
- **(−9, −2)**

</details>

**17.** Reflect (−4, 8) in the y-axis.

<details><summary>Show the working</summary>

- (x, y) → (−x, y)
- **(4, 8)**

</details>

**18.** Reflect (4, 0) in the line y = x.

<details><summary>Show the working</summary>

- (x, y) → (y, x)
- **(0, 4)**

</details>

**19.** Scale (−6, 4) by 1/2 in x and 4 in y, about the origin.

<details><summary>Show the working</summary>

- (−6 × 1/2, 4 × 4)
- **(−3, 16)**

</details>

**20.** Reflect (2, 2) in the x-axis.

<details><summary>Show the working</summary>

- (x, y) → (x, −y)
- **(2, −2)**

</details>

### Window to viewport

Find how far the point is from the window corner, scale it, and add the viewport corner.

**1.** The window goes from (0, 0) to (20, 40). The viewport goes from (0, 0) to (100, 300). Where does (14, 32) go?

<details><summary>Show the working</summary>

- Scale in x = 100 ÷ 20 = 5, scale in y = 300 ÷ 40 = 7.5
- x = 0 + (14 − 0) × 5 = 70
- y = 0 + (32 − 0) × 7.5 = 240
- **(70, 240)**

</details>

**2.** The window goes from (0, 20) to (40, 40). The viewport goes from (200, 50) to (400, 150). Where does (20, 36) go?

<details><summary>Show the working</summary>

- Scale in x = 200 ÷ 40 = 5, scale in y = 100 ÷ 20 = 5
- x = 200 + (20 − 0) × 5 = 300
- y = 50 + (36 − 20) × 5 = 130
- **(300, 130)**

</details>

**3.** The window goes from (10, 20) to (30, 70). The viewport goes from (100, 50) to (300, 150). Where does (24, 45) go?

<details><summary>Show the working</summary>

- Scale in x = 200 ÷ 20 = 10, scale in y = 100 ÷ 50 = 2
- x = 100 + (24 − 10) × 10 = 240
- y = 50 + (45 − 20) × 2 = 100
- **(240, 100)**

</details>

**4.** The window goes from (0, 0) to (50, 40). The viewport goes from (200, 100) to (400, 200). Where does (20, 4) go?

<details><summary>Show the working</summary>

- Scale in x = 200 ÷ 50 = 4, scale in y = 100 ÷ 40 = 2.5
- x = 200 + (20 − 0) × 4 = 280
- y = 100 + (4 − 0) × 2.5 = 110
- **(280, 110)**

</details>

**5.** The window goes from (20, 10) to (60, 60). The viewport goes from (100, 50) to (500, 350). Where does (48, 40) go?

<details><summary>Show the working</summary>

- Scale in x = 400 ÷ 40 = 10, scale in y = 300 ÷ 50 = 6
- x = 100 + (48 − 20) × 10 = 380
- y = 50 + (40 − 10) × 6 = 230
- **(380, 230)**

</details>

**6.** The window goes from (20, 0) to (40, 20). The viewport goes from (0, 50) to (100, 150). Where does (36, 6) go?

<details><summary>Show the working</summary>

- Scale in x = 100 ÷ 20 = 5, scale in y = 100 ÷ 20 = 5
- x = 0 + (36 − 20) × 5 = 80
- y = 50 + (6 − 0) × 5 = 80
- **(80, 80)**

</details>

**7.** The window goes from (10, 20) to (60, 40). The viewport goes from (100, 100) to (200, 200). Where does (50, 36) go?

<details><summary>Show the working</summary>

- Scale in x = 100 ÷ 50 = 2, scale in y = 100 ÷ 20 = 5
- x = 100 + (50 − 10) × 2 = 180
- y = 100 + (36 − 20) × 5 = 180
- **(180, 180)**

</details>

**8.** The window goes from (0, 20) to (100, 60). The viewport goes from (0, 50) to (100, 150). Where does (90, 52) go?

<details><summary>Show the working</summary>

- Scale in x = 100 ÷ 100 = 1, scale in y = 100 ÷ 40 = 2.5
- x = 0 + (90 − 0) × 1 = 90
- y = 50 + (52 − 20) × 2.5 = 130
- **(90, 130)**

</details>

**9.** The window goes from (10, 0) to (30, 50). The viewport goes from (0, 50) to (100, 150). Where does (22, 10) go?

<details><summary>Show the working</summary>

- Scale in x = 100 ÷ 20 = 5, scale in y = 100 ÷ 50 = 2
- x = 0 + (22 − 10) × 5 = 60
- y = 50 + (10 − 0) × 2 = 70
- **(60, 70)**

</details>

**10.** The window goes from (10, 0) to (30, 100). The viewport goes from (200, 0) to (300, 300). Where does (20, 90) go?

<details><summary>Show the working</summary>

- Scale in x = 100 ÷ 20 = 5, scale in y = 300 ÷ 100 = 3
- x = 200 + (20 − 10) × 5 = 250
- y = 0 + (90 − 0) × 3 = 270
- **(250, 270)**

</details>

**11.** The window goes from (0, 20) to (50, 60). The viewport goes from (0, 100) to (200, 400). Where does (30, 44) go?

<details><summary>Show the working</summary>

- Scale in x = 200 ÷ 50 = 4, scale in y = 300 ÷ 40 = 7.5
- x = 0 + (30 − 0) × 4 = 120
- y = 100 + (44 − 20) × 7.5 = 280
- **(120, 280)**

</details>

**12.** The window goes from (0, 20) to (50, 70). The viewport goes from (200, 0) to (300, 300). Where does (45, 50) go?

<details><summary>Show the working</summary>

- Scale in x = 100 ÷ 50 = 2, scale in y = 300 ÷ 50 = 6
- x = 200 + (45 − 0) × 2 = 290
- y = 0 + (50 − 20) × 6 = 180
- **(290, 180)**

</details>

**13.** The window goes from (0, 10) to (40, 110). The viewport goes from (200, 50) to (400, 250). Where does (20, 50) go?

<details><summary>Show the working</summary>

- Scale in x = 200 ÷ 40 = 5, scale in y = 200 ÷ 100 = 2
- x = 200 + (20 − 0) × 5 = 300
- y = 50 + (50 − 10) × 2 = 130
- **(300, 130)**

</details>

**14.** The window goes from (10, 10) to (30, 110). The viewport goes from (200, 100) to (300, 200). Where does (14, 30) go?

<details><summary>Show the working</summary>

- Scale in x = 100 ÷ 20 = 5, scale in y = 100 ÷ 100 = 1
- x = 200 + (14 − 10) × 5 = 220
- y = 100 + (30 − 10) × 1 = 120
- **(220, 120)**

</details>

**15.** The window goes from (20, 20) to (60, 70). The viewport goes from (100, 0) to (300, 100). Where does (40, 50) go?

<details><summary>Show the working</summary>

- Scale in x = 200 ÷ 40 = 5, scale in y = 100 ÷ 50 = 2
- x = 100 + (40 − 20) × 5 = 200
- y = 0 + (50 − 20) × 2 = 60
- **(200, 60)**

</details>

**16.** The window goes from (0, 0) to (100, 40). The viewport goes from (100, 50) to (200, 350). Where does (60, 36) go?

<details><summary>Show the working</summary>

- Scale in x = 100 ÷ 100 = 1, scale in y = 300 ÷ 40 = 7.5
- x = 100 + (60 − 0) × 1 = 160
- y = 50 + (36 − 0) × 7.5 = 320
- **(160, 320)**

</details>

**17.** The window goes from (20, 10) to (120, 50). The viewport goes from (100, 50) to (200, 250). Where does (40, 14) go?

<details><summary>Show the working</summary>

- Scale in x = 100 ÷ 100 = 1, scale in y = 200 ÷ 40 = 5
- x = 100 + (40 − 20) × 1 = 120
- y = 50 + (14 − 10) × 5 = 70
- **(120, 70)**

</details>

**18.** The window goes from (10, 10) to (110, 30). The viewport goes from (200, 0) to (400, 100). Where does (40, 24) go?

<details><summary>Show the working</summary>

- Scale in x = 200 ÷ 100 = 2, scale in y = 100 ÷ 20 = 5
- x = 200 + (40 − 10) × 2 = 260
- y = 0 + (24 − 10) × 5 = 70
- **(260, 70)**

</details>

**19.** The window goes from (10, 20) to (50, 120). The viewport goes from (0, 0) to (400, 200). Where does (22, 60) go?

<details><summary>Show the working</summary>

- Scale in x = 400 ÷ 40 = 10, scale in y = 200 ÷ 100 = 2
- x = 0 + (22 − 10) × 10 = 120
- y = 0 + (60 − 20) × 2 = 80
- **(120, 80)**

</details>

**20.** The window goes from (10, 20) to (50, 40). The viewport goes from (0, 50) to (200, 150). Where does (18, 22) go?

<details><summary>Show the working</summary>

- Scale in x = 200 ÷ 40 = 5, scale in y = 100 ÷ 20 = 5
- x = 0 + (18 − 10) × 5 = 40
- y = 50 + (22 − 20) × 5 = 60
- **(40, 60)**

</details>

### Region codes in Cohen–Sutherland clipping

The bits are: above, below, right, left. This is a common order, but books differ.

**1.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (28, 2) and (29, 5), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (28, 2): **0100**
- (29, 5): **0100**
- AND of the codes = 0100
- **Reject**: the AND is not 0000, so both ends are outside the same edge

</details>

**2.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (46, 10) and (25, 5), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (46, 10): **0010**
- (25, 5): **0100**
- AND of the codes = 0000
- **Not decided yet**: cut the line at a window edge and test again

</details>

**3.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (42, 26) and (31, 37), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (42, 26): **0010**
- (31, 37): **1000**
- AND of the codes = 0000
- **Not decided yet**: cut the line at a window edge and test again

</details>

**4.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (15, 29) and (43, 8), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (15, 29): **0000**
- (43, 8): **0110**
- AND of the codes = 0000
- **Not decided yet**: cut the line at a window edge and test again

</details>

**5.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (14, 26) and (2, 29), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (14, 26): **0000**
- (2, 29): **0001**
- AND of the codes = 0000
- **Not decided yet**: cut the line at a window edge and test again

</details>

**6.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (7, 15) and (32, 16), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (7, 15): **0001**
- (32, 16): **0000**
- AND of the codes = 0000
- **Not decided yet**: cut the line at a window edge and test again

</details>

**7.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (15, 16) and (2, 25), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (15, 16): **0000**
- (2, 25): **0001**
- AND of the codes = 0000
- **Not decided yet**: cut the line at a window edge and test again

</details>

**8.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (43, 5) and (33, 22), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (43, 5): **0110**
- (33, 22): **0000**
- AND of the codes = 0000
- **Not decided yet**: cut the line at a window edge and test again

</details>

**9.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (13, 39) and (15, 38), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (13, 39): **1000**
- (15, 38): **1000**
- AND of the codes = 1000
- **Reject**: the AND is not 0000, so both ends are outside the same edge

</details>

**10.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (32, 35) and (50, 34), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (32, 35): **1000**
- (50, 34): **1010**
- AND of the codes = 1000
- **Reject**: the AND is not 0000, so both ends are outside the same edge

</details>

**11.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (29, 32) and (30, 40), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (29, 32): **1000**
- (30, 40): **1000**
- AND of the codes = 1000
- **Reject**: the AND is not 0000, so both ends are outside the same edge

</details>

**12.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (7, 39) and (3, 22), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (7, 39): **1001**
- (3, 22): **0001**
- AND of the codes = 0001
- **Reject**: the AND is not 0000, so both ends are outside the same edge

</details>

**13.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (21, 37) and (29, 33), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (21, 37): **1000**
- (29, 33): **1000**
- AND of the codes = 1000
- **Reject**: the AND is not 0000, so both ends are outside the same edge

</details>

**14.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (8, 5) and (19, 4), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (8, 5): **0101**
- (19, 4): **0100**
- AND of the codes = 0100
- **Reject**: the AND is not 0000, so both ends are outside the same edge

</details>

**15.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (35, 15) and (14, 12), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (35, 15): **0000**
- (14, 12): **0000**
- AND of the codes = 0000
- **Accept**: both codes are 0000

</details>

**16.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (13, 10) and (25, 25), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (13, 10): **0000**
- (25, 25): **0000**
- AND of the codes = 0000
- **Accept**: both codes are 0000

</details>

**17.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (22, 21) and (39, 16), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (22, 21): **0000**
- (39, 16): **0000**
- AND of the codes = 0000
- **Accept**: both codes are 0000

</details>

**18.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (22, 28) and (38, 12), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (22, 28): **0000**
- (38, 12): **0000**
- AND of the codes = 0000
- **Accept**: both codes are 0000

</details>

**19.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (13, 28) and (24, 29), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (13, 28): **0000**
- (24, 29): **0000**
- AND of the codes = 0000
- **Accept**: both codes are 0000

</details>

**20.** The clip window goes from (10, 10) to (40, 30). Find the region codes of (15, 16) and (13, 26), and say what Cohen–Sutherland does with the line between them.

<details><summary>Show the working</summary>

- (15, 16): **0000**
- (13, 26): **0000**
- AND of the codes = 0000
- **Accept**: both codes are 0000

</details>

## Remember

### 2-D transformations

**Start here.** Move, turn, resize. In **homogeneous coordinates** a point is (x, y, 1). Then *every* transformation, even moving, is a matrix multiplication, and many can be joined in one matrix.

With column vectors, P′ = M · P:

| Transformation | x′ | y′ |
|---|---|---|
| Translate (tx, ty) | x + tx | y + ty |
| Scale (sx, sy) | sx·x | sy·y |
| Rotate θ, anticlockwise | x cos θ − y sin θ | x sin θ + y cos θ |
| Reflect in the x-axis | x | −y |
| Reflect in y = x | y | x |
| Reflect in the origin | −x | −y |
| Shear in x | x + sh·y | y |

| Rotation as a matrix | | |
|---|---|---|
| cos θ | −sin θ | 0 |
| sin θ | cos θ | 0 |
| 0 | 0 | 1 |

**Order matters.** With column vectors, the *first* step is the matrix nearest to the point, on the right.

```mermaid
flowchart LR
  A["Move the pivot to the origin"] --> B[Rotate or scale] --> C["Move back"]
```

**Worked example.** Rotate (4, 3) by 90° about (2, 1).

1. Move: (2, 2).
2. Rotate by 90°, (x, y) → (−y, x): (−2, 2).
3. Move back: **(0, 3)**.

**Which can be exchanged?** Two translations; two rotations about the same point; two scalings; rotation with *uniform* scaling. Not translation with rotation.

- Inverse: T(−tx, −ty), S(1/sx, 1/sy), R(−θ). For rotation the inverse is the transpose.
- Reflection in y = −x gives (−y, −x). Two reflections give a rotation by twice the angle between the lines.

### Window to viewport

**Start here.** The *window* is the part of the world that you choose. The *viewport* is where it appears on the screen, like a camera view and the photo in an album.

```mermaid
flowchart LR
  M[Model coordinates] --> W[World] --> V[Viewing] --> N[Normalised] --> D[Device]
```

> xv = xvmin + (xw − xwmin) × sx, with sx = viewport width ÷ window width

**Example.** Window (0, 0) to (100, 50), viewport (200, 100) to (400, 300). Point (25, 10): sx = 2, sy = 4, so **(250, 140)**. Since sx ≠ sy, the picture is stretched.

### Clipping

Remove what is outside the window.

#### Cohen-Sutherland

Each end gets a 4-bit code: **top, bottom, right, left**.

| 1001 | 1000 | 1010 |
|---|---|---|
| **0001** | **0000 (window)** | **0010** |
| **0101** | **0100** | **0110** |

- Both 0000: accept.
- Bitwise **AND not 0000**: reject.
- Otherwise: cut at a border and test again.

*Example.* 0001 AND 1000 = 0000, so it is *not decided*. The line may still miss the window.

| Other methods | |
|---|---|
| Liang-Barsky | Uses the parameter form; fewer cuts, faster |
| Cyrus-Beck | Any **convex** window |
| Midpoint | Halves the line; good for hardware |

#### Polygons

**Sutherland-Hodgman** clips against one border after another. For each edge from S to P:

| S → P | Output |
|---|---|
| In → in | P |
| In → out | The crossing point |
| Out → in | The crossing point **and** P |
| Out → out | Nothing |

For *concave* polygons it may leave extra joining edges. **Weiler-Atherton** solves this.

## Recall

**Rotate (1, 0) by 90° anticlockwise about the origin.**

**(0, 1)**.

---

**The end codes are 1000 and 1010. Accept, reject or test further?**

**Reject**: AND = 1000.
