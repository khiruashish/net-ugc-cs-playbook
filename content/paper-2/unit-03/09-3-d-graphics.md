# 3-D graphics

Curves, surfaces, 3-D transforms, projection, and hiding surfaces you cannot see

## Start

### The idea in one minute

Draw a box on flat paper so that it looks deep. You chose a viewpoint, drew far edges shorter and hid the back lines. 3D graphics does this by calculation.

### Words you need first

| Word | Meaning |
|---|---|
| **Surface** | the skin of an object |
| **Mesh** | a net of small polygons |
| **Control point** | a point that pulls a curve |
| **Projection** | 3D made flat |
| **Rendering** | making the final picture |
| **Normal** | a line standing straight on a surface |

### The whole picture

```mermaid
flowchart LR
N0["Build the object"]
N1["Place it"]
N2["Set camera and light"]
N3["Project"]
N4["Remove hidden parts"]
N5["Shade"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
N4 --> N5
```

### Polygon surfaces

The object is covered with many small flat pieces, mostly triangles.

**Advantages**

- Simple and quick for hardware

**Disadvantages and limits**

- Round things need very many pieces

**Where it is used**

- Games, films

### Quadric surfaces

Surfaces with second-degree equations, such as sphere and ellipsoid.

**Advantages**

- Exact with few numbers

**Disadvantages and limits**

- Only a few shapes

### Spline representation

Smooth curves made from short pieces that join without a corner.

**Main points**

- **C⁰:** they touch
- **C¹:** same direction and speed
- **C²:** same bending

**Advantages**

- Smooth curves from few points

**Where it is used**

- Car bodies, letters, animation paths

### Bezier curves and surfaces

Control points pull the curve. It starts at the first and ends at the last point.

**Advantages**

- Easy to understand
- Stays inside the hull of its points

**Disadvantages and limits**

- Moving one point changes the whole curve
- More points, higher degree

**Where it is used**

- Fonts, logos, car bodies

### B-spline curves and surfaces

Built from pieces, so the degree does not depend on the number of points.

**Advantages**

- Moving a point changes only the near part

**Disadvantages and limits**

- Harder mathematics

### Illumination models

Rules for the brightness of a point: ambient (everywhere), diffuse (dull surface), specular (shining spot).

**Example:** Phong model = ambient + diffuse + specular.

**Advantages**

- Makes flat pictures look solid

**Disadvantages and limits**

- Simple models ignore light coming from other objects

### Polygon rendering methods

Flat: one shade for each piece. Gouraud: mixes corner colours. Phong: mixes the normals.

**Advantages**

- **Flat:** fastest
- **Gouraud:** smooth and quick
- **Phong:** best highlights

**Disadvantages and limits**

- **Flat:** visible edges
- **Gouraud:** may miss highlights
- **Phong:** slowest

### Projection: the basics

Parallel projection keeps sizes. Perspective makes far things small, as the eye does.

**Advantages**

- **Parallel:** can be measured
- **Perspective:** realistic

**Where it is used**

- **Parallel:** engineering drawings
- **Perspective:** games

### 3D viewing and clipping

The camera sees a box (parallel) or a cut pyramid called a frustum (perspective). Things outside are removed.

**Where it is used**

- Games, flight simulators, building plans

## Lesson

### First walk-through

3-D graphics adds depth, called z. Points become (x, y, z), and matrices become 4 × 4.

**Projection** turns 3-D into a flat picture:

- **Parallel projection:** lines stay parallel and sizes stay true. Used in engineering drawings. **Orthographic** looks straight on; **oblique** looks at a slant.
- **Perspective projection:** far things look smaller, as with railway tracks that seem to meet at a **vanishing point**. It looks real.

**Worked example.** Eye at the origin, screen at distance d = 2, point (4, 6, 8): x′ = x·d/z = 1, y′ = 6 × 2/8 = 1.5.

**Curves** are drawn from a few **control points**.

- **Bézier curve:** n + 1 points give degree n. It passes through the first and last points, and stays inside the convex hull of the points. Moving one point changes the whole curve.
- **B-spline curve:** the degree does not depend on the number of points. Moving one point changes only a nearby part (**local control**).

**Hidden surface removal** avoids drawing what is behind something else.

- **Z-buffer:** for each pixel, keep the colour of the nearest surface. Simple; needs extra memory.
- **Back-face removal:** skip faces that point away from you.
- **Painter's algorithm:** draw far things first, then nearer ones over them.
- **BSP tree** and **scan-line** methods sort the surfaces.

**Shading:** **Gouraud** blends colours across a face; **Phong** blends directions, giving better shine.

**Exam tip.** Z-buffer is an image-space method. Back-face removal is an object-space method.

**Quick check.** A Bézier curve has 4 control points. What is its degree?

<details>
<summary>Show the answer</summary>

3 (cubic).

</details>

### Polygon and quadric surfaces

Most 3-D objects are stored as a **mesh** of small triangles. We keep a **vertex table**, an **edge table** and a **polygon table**, so that shared corners are stored once.

**Plane equation:** Ax + By + Cz + D = 0. (A, B, C) is the **normal**, the direction the face looks.

**Quadric surfaces** have a second-degree equation: a sphere is x² + y² + z² = r². Ellipsoids and doughnuts (**torus**) are others.

### Quadric surface equations

| Surface | Equation | Looks like |
|---|---|---|
| Ellipsoid | x²/a² + y²/b² + z²/c² = 1 | Egg |
| One-sheet hyperboloid | x²/a² + y²/b² − z²/c² = 1 | Cooling tower |
| Two-sheet hyperboloid | z²/c² − x²/a² − y²/b² = 1 | Two bowls facing away |
| Elliptic cone | x²/a² + y²/b² − z²/c² = 0 | Two cones, tip to tip |
| Elliptic paraboloid | x²/a² + y²/b² = cz | Satellite dish |
| Hyperbolic paraboloid | x²/a² − y²/b² = cz | Saddle, potato crisp |

**Quick way:** one minus sign with = 1 is one sheet; two minus signs are two sheets.

**Other ways to make shapes:** **sweep** (move or turn a flat shape), **CSG** (join, cut and intersect solids), **octree** (small cubes), **fractals** (self-similar shapes for mountains and clouds).

**Shading:** Gouraud **interpolates** colours. **Painter's** is also called **depth sort**. A Z-buffer keeps the **nearest** depth.

### 3-D transformations

| Turn about | What stays the same |
|---|---|
| z-axis | z: x′ = x cos θ − y sin θ, y′ = x sin θ + y cos θ |
| x-axis | x: y′ = y cos θ − z sin θ, z′ = y sin θ + z cos θ |
| y-axis | y: z′ = z cos θ − x sin θ, x′ = z sin θ + x cos θ |

To turn about any line: move it to pass through the origin, turn it to lie on an axis, rotate, and undo the first steps.

### Bézier curves, worked

A curve with points P₀…Pₙ is the sum of each point × C(n, i) uⁱ (1 − u)ⁿ⁻ⁱ, for u from 0 to 1.

**Worked example.** Points (0,0), (2,4), (4,0) at u = 0.5: weights 0.25, 0.5, 0.25. x = 0 + 1 + 1 = 2, y = 0 + 2 + 0 = 2. The curve passes (2, 2).

The weights always add up to 1, which is why the curve stays inside the shape made by its points. A **Bézier surface** uses a grid of points.

### The middle of a Bézier curve; what projections keep

For four control points, at t = ½: P = (P₀ + 3P₁ + 3P₂ + P₃)/8.

**Worked example.** (0, 0), (0, 4), (4, 4), (4, 0): x = (0 + 0 + 12 + 4)/8 = 2, y = (0 + 12 + 12 + 0)/8 = 3. The point is **(2, 3)**.

The curve touches only the **first and last** control points, and stays inside the shape around all four.

| Property | Perspective | Orthographic |
|---|---|---|
| Straight lines stay straight | Yes | Yes |
| Parallel lines stay parallel | No, unless parallel to the screen | Yes |
| Far things look smaller | Yes | No |

**Back-face culling** works on the object (object precision). **Z-buffer** works on pixels (image precision).

### B-spline curves and continuity

A B-spline of **order k** has degree k − 1. With n + 1 points it uses n + k + 1 **knots**. Each point affects only k pieces, so changes stay local.

**How smoothly do pieces join?** **C⁰:** they meet. **C¹:** the same direction and speed. **C²:** also the same bend. A cubic B-spline gives C².

### Projections

```mermaid
flowchart TD
  P[Projection] --> A[Parallel] --> O[Orthographic]
  A --> B[Oblique]
  P --> R[Perspective: 1, 2 or 3 vanishing points]
  O --> I[Axonometric: isometric, dimetric, trimetric]
  B --> C[Cavalier: true depth]
  B --> D[Cabinet: half depth]
```

**Orthographic** rays meet the screen at 90°. **Oblique** rays meet it at a slant. **Isometric** shows three faces with all axes shortened equally.

### Visible surface detection

**Worked example.** Z-buffer: at one pixel a red face has depth 5 and a blue face depth 3 (smaller is nearer). Start with infinity. Red: 5 &lt; infinity, store red. Blue: 3 &lt; 5, store blue. The pixel is blue, whatever the order of drawing.

```mermaid
flowchart LR
  R["Hidden surface methods"] --> N0["Object space: back-face removal"]
  R --> N1["Image space: z-buffer, scan-line"]
  R --> N2["Mixed: painter's, area subdivision"]
```

**Worked example.** Z-buffer memory for 1024 × 1024 with 24 bits of depth: 3 MB.

**Back-face test:** if the viewer's direction and the face normal point the same way (V · N ≥ 0), the face looks away and is skipped. It removes about half the faces.

### Painter's algorithm and back faces

**Painter's algorithm:** sort faces by depth and paint from far to near, as an artist paints the sky first. It fails when faces overlap in a ring (A over B, B over C, C over A) or pass through each other; then a face must be cut.

**Back-face culling** alone is enough only for a single convex solid. For other scenes it just reduces the work.

### Which point hides another?

You stand at C and look at points P and Q. P hides Q when both lie on the **same ray** from C and P is nearer.

**Worked example.** C = (0, 0, −10), P = (1, 1, 0), Q = (2, 2, 10), R = (2, 1, 10).

1. Subtract C: P gives (1, 1, 10), Q gives (2, 2, 20), R gives (2, 1, 20).
2. Q's direction is exactly 2 × P's direction: the same ray. P is nearer, so **P hides Q**.
3. R's direction is not a multiple of P's, so P does not hide R.

**Foreshortening:** in an oblique projection, lines that go away from you can be drawn shorter. **Cavalier** keeps their full length. **Cabinet** draws them at **half** length, which looks more natural.

### Illumination and shading

```mermaid
flowchart TD
  L["Light on a surface"] --> A["Ambient: from everywhere"]
  L --> D["Diffuse: depends on the angle"]
  L --> S["Specular: the shiny spot"]
```

Light on a surface has three parts:

- **Ambient:** light from everywhere: Ka × Ia.
- **Diffuse:** a matt surface; brightest when it faces the lamp: Kd × Il × (N · L).
- **Specular:** the shiny spot: Ks × Il × (R · V)ⁿ. A bigger n makes a smaller, sharper spot.

| Shading | Works out light | Look |
|---|---|---|
| Flat | Once for each face | Faces visible |
| Gouraud | At corners, then blends colours | Smooth, may miss bright spots |
| Phong | Blends normals, light at every pixel | Best, slowest |

## Examples

### 3-D transformations and projection

In a rotation about an axis, the value on that axis stays the same.

**1.** Reflect (7, 1, 5) in the yz-plane.

<details><summary>Show the working</summary>

- Only the x value changes its sign.
- **(−7, 1, 5)**

</details>

**2.** Reflect (8, −2, −2) in the xy-plane.

<details><summary>Show the working</summary>

- Only the z value changes its sign.
- **(8, −2, 2)**

</details>

**3.** Reflect (1, 2, 8) in the xy-plane.

<details><summary>Show the working</summary>

- Only the z value changes its sign.
- **(1, 2, −8)**

</details>

**4.** Scale (9, 3, 0) by (3, 4, 3) about the origin.

<details><summary>Show the working</summary>

- Multiply the numbers one by one.
- **(27, 12, 0)**

</details>

**5.** Reflect (8, 1, 0) in the xy-plane.

<details><summary>Show the working</summary>

- Only the z value changes its sign.
- **(8, 1, 0)**

</details>

**6.** Translate (1, 2, 6) by (3, −2, −1).

<details><summary>Show the working</summary>

- Add the numbers one by one.
- **(4, 0, 5)**

</details>

**7.** Reflect (2, 2, 8) in the yz-plane.

<details><summary>Show the working</summary>

- Only the x value changes its sign.
- **(−2, 2, 8)**

</details>

**8.** Scale (−5, 9, 9) by (2, 2, 4) about the origin.

<details><summary>Show the working</summary>

- Multiply the numbers one by one.
- **(−10, 18, 36)**

</details>

**9.** Scale (−1, −5, −3) by (3, 2, 1/2) about the origin.

<details><summary>Show the working</summary>

- Multiply the numbers one by one.
- **(−3, −10, −3/2)**

</details>

**10.** Scale (−3, 9, −2) by (4, 3, 1/2) about the origin.

<details><summary>Show the working</summary>

- Multiply the numbers one by one.
- **(−12, 27, −1)**

</details>

**11.** Scale (9, 5, 0) by (1/2, 1/2, 1/2) about the origin.

<details><summary>Show the working</summary>

- Multiply the numbers one by one.
- **(9/2, 5/2, 0)**

</details>

**12.** Scale (8, 2, 7) by (1/2, 2, 3) about the origin.

<details><summary>Show the working</summary>

- Multiply the numbers one by one.
- **(4, 4, 21)**

</details>

**13.** The eye is at the origin and the screen is the plane z = 5. Where does the point (7, 1, 20) appear (perspective)?

<details><summary>Show the working</summary>

- Multiply x and y by d ÷ z = 5 ÷ 20 = 1/4
- **(7/4, 1/4)** on the screen

</details>

**14.** Scale (0, 1, −3) by (1/2, 1/2, 2) about the origin.

<details><summary>Show the working</summary>

- Multiply the numbers one by one.
- **(0, 1/2, −6)**

</details>

**15.** Translate (−2, 4, 0) by (−4, 5, 3).

<details><summary>Show the working</summary>

- Add the numbers one by one.
- **(−6, 9, 3)**

</details>

**16.** Translate (1, 4, 0) by (−1, 6, −3).

<details><summary>Show the working</summary>

- Add the numbers one by one.
- **(0, 10, −3)**

</details>

**17.** Reflect (−1, 8, 4) in the zx-plane.

<details><summary>Show the working</summary>

- Only the y value changes its sign.
- **(−1, −8, 4)**

</details>

**18.** Scale (−1, 5, 5) by (3, 4, 3) about the origin.

<details><summary>Show the working</summary>

- Multiply the numbers one by one.
- **(−3, 20, 15)**

</details>

**19.** Translate (2, −5, 9) by (−3, 0, 6).

<details><summary>Show the working</summary>

- Add the numbers one by one.
- **(−1, −5, 15)**

</details>

**20.** The eye is at the origin and the screen is the plane z = 2. Where does the point (5, 2, 4) appear (perspective)?

<details><summary>Show the working</summary>

- Multiply x and y by d ÷ z = 2 ÷ 4 = 1/2
- **(5/2, 1)** on the screen

</details>

## Remember

### Describing a solid

**Start here.** A computer knows only points and numbers. The commonest trick is to cover a surface with many small flat polygons, mostly triangles.

- **Polygon mesh:** tables of vertices, edges and faces. The plane is Ax + By + Cz + D = 0, and (A, B, C) is its *normal*.
- **Quadric surfaces:** sphere, ellipsoid, torus (strictly, a torus is of degree 4).
- **Others:** sweep, constructive solid geometry (union, intersection, difference), octree, fractals.

A point with Ax + By + Cz + D < 0 is behind the face; > 0 is in front.

### Curves

**Start here.** A designer places a few *control points* and the computer draws a smooth curve near them.

*Interpolation* passes **through** the points. *Approximation* passes **near** them.

| Joining of two pieces | Same at the joint |
|---|---|
| C⁰ | Position |
| C¹ | Also the first derivative |
| C² | Also the second derivative |

#### Bezier

> P(u) = Σ C(n, i) uⁱ (1 − u)ⁿ⁻ⁱ Pᵢ, for u from 0 to 1

![Cubic Bezier curve with its four control points](/assets/diagrams/bezier-curve.svg)

- n + 1 points give degree **n**. A cubic has 4 points.
- It passes through the **first and last** points only.
- It touches P₀P₁ at the start and the last leg at the end.
- It stays inside the **convex hull** of its points.
- **Global control:** moving one point changes the whole curve.

**Worked example.** (0, 0), (2, 4), (6, 4), (8, 0) at u = ½. The weights are 1/8, 3/8, 3/8, 1/8. x = (0 + 6 + 18 + 8)/8 = **4**; y = (0 + 12 + 12 + 0)/8 = **3**.

#### B-spline

| | Bezier | B-spline |
|---|---|---|
| Degree | Fixed by the number of points | **Chosen freely** |
| Control | Global | **Local** |
| Through the end points | Yes | Only with repeated knots |

With n + 1 points and order k (degree k − 1): **n + k + 1** knots, n − k + 2 pieces, and C^(k − 2) smoothness. For 6 points and order 4: 10 knots, 3 pieces.

**NURBS** adds weights, so it can also draw exact circles.

**Surfaces** use a grid of control points: P(u, v) = ΣΣ Pᵢⱼ Bᵢ(u) Bⱼ(v). A bicubic Bezier patch has **16** points.

### 3-D transformations

Matrices are **4 × 4**. Translation and scaling simply add z. Rotation about the z-axis leaves z, about x leaves x, about y leaves y.

**Rotation about any axis:** move the axis through the origin → turn it to the z-axis → rotate → undo both. That is R = T⁻¹ Rx⁻¹ Ry⁻¹ Rz Ry Rx T.

### Projection

**Start here.** The world is 3-D, the screen is flat. *Parallel* projection keeps sizes, as in a building plan. *Perspective* makes far things smaller, as the eye does.

```mermaid
flowchart TD
  P[Projection] --> A[Parallel]
  P --> B[Perspective]
  A --> A1["Orthographic: rays at 90° to the plane"]
  A --> A2[Oblique]
  A1 --> A3[Front, top, side]
  A1 --> A4["Axonometric: isometric, dimetric, trimetric"]
  A2 --> A5["Cavalier: depth at full length"]
  A2 --> A6["Cabinet: depth at half length"]
  B --> B1["1, 2 or 3 vanishing points"]
```

**Perspective formula** with the eye at the origin and the plane at distance d: x′ = xd/z, y′ = yd/z. For (6, 3, 12) and d = 4: **(2, 1)**.

Lines that are parallel, but not parallel to the plane, meet at a *vanishing point*.

**Viewing pipeline:** model → world → view → projection → clip → viewport. The **view volume** is a box (parallel) or a cut pyramid, the *frustum* (perspective). 3-D Cohen-Sutherland needs **6** bits.

### Hidden surfaces

| Method | Works on | Idea |
|---|---|---|
| Back-face removal | Object | Drop faces that look away |
| **Z-buffer** | Image | Keep the nearest depth for each pixel |
| Painter's | Both | Draw far to near |
| Scan line | Image | One line at a time |
| BSP tree | Object | Splits space once, for any viewpoint |
| Warnock | Image | Divide the screen until simple |

Z-buffer needs memory for one depth per pixel. It needs no sorting, but handles transparent things badly.

### Light

> I = kₐIₐ + k_d I_l (N·L) + k_s I_l (R·V)ⁿ

| Part | Depends on | Looks like |
|---|---|---|
| Ambient | Nothing | Even background light |
| Diffuse (Lambert) | Angle of light and normal | Matt, like chalk |
| Specular (**Phong**) | Also the viewer | A shiny spot; larger n = smaller, sharper spot |

*Example.* Light at 60° from the normal: cos 60° = 0.5, so half the diffuse light.

#### Shading polygons

| Method | Calculates light | Interpolates | Result |
|---|---|---|---|
| Flat | Once for each face | Nothing | Faces are visible |
| **Gouraud** | At each vertex | **Colours** | Smooth; may miss highlights; Mach bands |
| **Phong** | At each pixel | **Normals** | Best highlights, slower |

**Trap.** The Phong *illumination* model and Phong *shading* are different things.

**Ray tracing** follows light backwards from the eye: good mirrors, glass and shadows. **Radiosity** computes light exchanged between matt surfaces: soft, and independent of the viewer.

**Texture mapping** puts a picture on a surface. **Anti-aliasing** softens jagged edges by supersampling or area sampling.

## Recall

**How many control points does a Bezier curve of degree 4 have?**

**5**.

---

**Which shading interpolates normals?**

**Phong shading**.

---

**How many bits has the region code in 3-D?**

**6**.

---

**What happens to a B-spline curve far away when one control point moves?**

**Nothing**; the control is local.
