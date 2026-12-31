# Programming Languages and Computer Graphics

### Syllabus checklist

- [ ] Language design and translation: paradigms, translation, binding, virtual computers
- [ ] Elementary data types: type checking, conversion
- [ ] Programming in C: tokens, operators, control, functions, storage classes, arrays, pointers, structures, unions, strings, files, preprocessor, command-line arguments
- [ ] Object-oriented programming: classes, objects, inheritance, polymorphism, overloading, abstraction
- [ ] C++: constructors, destructors, operator overloading, virtual functions, templates, exceptions, STL
- [ ] Web programming: HTML, DHTML, CSS, XML, scripting, servlets, applets
- [ ] Computer graphics: displays, primitives, line, circle and ellipse algorithms, filling
- [ ] 2D transformations and viewing, clipping
- [ ] 3D representation, surfaces, projections, visible surface detection
- [ ] Further topics named in the official syllabus (section 2.10)

Compared with the official UGC NET syllabus PDF (code 87) on 26 December 2026.

### Concept notes

#### Language design

| Paradigm | Idea | Examples |
|---|---|---|
| Imperative / procedural | Commands change state | C, Fortran |
| Object-oriented | Objects with data and behaviour | C++, Java, Smalltalk |
| Functional | Evaluation of functions, little or no change of state | Lisp, Haskell |
| Logic | Facts and rules | Prolog |
| Scripting | Glue and automation, usually dynamic | Python, JavaScript |

**Compiler:** translates the program before running it. **Interpreter:** executes statement by statement. Java uses both: bytecode plus a virtual machine with JIT.

**Binding time:** language design (meaning of +), compile (type in C), link (library function), load (static address), **run time** (value, stack address, dynamic dispatch). Early binding gives efficiency; late binding gives flexibility.

**Parameter passing**

| Method | What is passed |
|---|---|
| Value | Copy of the value |
| Reference | Address; change affects the caller |
| Value-result (copy-in copy-out) | Copied in, then copied back at return |
| Name | The expression, re-evaluated at every use |
| Need | Like name, but evaluated at most once |

**Scope:** *static* follows program text; *dynamic* follows the chain of calls.

**Typing:** *static* (compile time) vs *dynamic* (run time); *strong* (mistakes are not silently ignored) vs *weak*. **Coercion** is implicit conversion, **cast** is explicit. *Name equivalence* needs the same type name; *structural equivalence* needs the same structure.

**Activation record:** return address, parameters, local variables, control (dynamic) link, access (static) link.

#### C essentials

**Storage classes**

| Class | Lifetime | Scope | Default value |
|---|---|---|---|
| auto | Block | Block | Garbage (indeterminate) |
| register | Block | Block | Garbage; address cannot be taken |
| static (local) | Whole program | Block | 0 |
| extern | Whole program | Global | 0 |

**Operator precedence (high to low):** postfix `() [] -> . ++ --`; unary `! ~ ++ -- * & sizeof`; `* / %`; `+ -`; `<< >>`; relational; `== !=`; `&`; `^`; `|`; `&&`; `||`; `?:`; assignment; comma. Unary, conditional and assignment operators associate right to left.

`&&` and `||` **short-circuit**.

**Undefined behaviour:** `i = i++ + ++i;` has no defined answer. Do not guess such outputs in real code.

**Pointers and arrays**

- `a[i]` is `*(a + i)`. Adding 1 to a pointer moves by the size of the pointed type.
- An array name converts to a pointer to its first element in most expressions, but not for `sizeof` and `&`. In a function parameter, `int a[]` really is `int *a`.
- `int *p[5]`: array of 5 pointers. `int (*p)[5]`: pointer to an array of 5. `int *f()`: function returning a pointer. `int (*f)()`: pointer to a function.
- `const int *p`: value cannot be changed through p. `int *const p`: p itself cannot change.
- Row-major address of A[i][j] = base + (i × columns + j) × size.

**malloc** gives uninitialised memory, **calloc** zeroes it, **realloc** resizes, **free** releases. Problems: memory leak, dangling pointer, double free.

**struct** members have separate storage (padding possible). **union** members share it; its size is at least the largest member.

**Strings** end with `'\0'`. `strlen("NET")` is 3; `sizeof("NET")` is 4.

**Macros** are textual. `#define SQ(x) x*x` makes `SQ(2+3)` into `2+3*2+3 = 11`. Write `((x)*(x))`.

**Files:** `fopen` modes r, w (truncates), a, r+, w+, a+. `fseek`, `ftell`, `rewind`, `feof`.

`main(int argc, char *argv[])`: argv[0] is normally the program name.

#### OOP and C++

- **Encapsulation:** data and functions together with controlled access. **Abstraction:** show essentials. **Inheritance:** reuse and specialise. **Polymorphism:** one interface, many forms.

| Overloading | Overriding |
|---|---|
| Same scope, different parameters | Derived class, same signature |
| Compile time | Run time if `virtual` |

**Access after inheritance**

| Base member | public inheritance | protected | private |
|---|---|---|---|
| public | public | protected | private |
| protected | protected | protected | private |
| private | not accessible | not accessible | not accessible |

- **Constructors:** base first, then members in declaration order, then derived body. **Destructors** run in reverse.
- A constructor cannot be virtual. A base class used polymorphically needs a **virtual destructor**.
- **Pure virtual** function: `virtual void f() = 0;` makes the class **abstract** (no objects).
- **Diamond problem:** solved with `virtual` base classes.
- **Cannot be overloaded:** `.`, `.*`, `::`, `?:`, `sizeof`. Overloading does not change precedence or number of operands.
- `=`, `[]`, `()`, `->` must be overloaded as members.
- **Friend** function: not a member but can use private members. Friendship is not inherited, symmetric or transitive.
- **static** member: one copy for the class; a static function has no `this`.
- **Shallow copy** copies pointers; **deep copy** copies the pointed data. A **copy constructor** takes a reference to avoid endless recursion.
- **Templates:** generic code resolved at compile time. **Exceptions:** try, throw, catch; `catch(...)` catches everything and must be last.
- **STL:** containers (vector, list, map), iterators, algorithms. `map` is ordered, usually a red-black tree; `unordered_map` uses hashing.

#### Web programming

| Technology | Role |
|---|---|
| HTML | Structure of the page |
| CSS | Appearance. Inline > internal/external by usual priority; id is more specific than class, class than element |
| JavaScript | Behaviour in the browser |
| DHTML | HTML + CSS + script + DOM |
| XML | User-defined tags to describe data; case-sensitive, one root, properly nested |
| DTD / XML Schema | Define valid structure. Schema is itself XML and has data types |
| XSLT | Transforms XML |
| AJAX | Updates part of a page asynchronously |
| Servlet | Java on the **server**: `init()`, `service()`, `destroy()` |
| JSP | HTML with Java; becomes a servlet |
| Applet | Java in the browser, now obsolete: `init`, `start`, `paint`, `stop`, `destroy` |

*Well-formed* XML follows syntax. *Valid* XML also follows its DTD or schema.

**GET** puts data in the URL, may be cached. **POST** puts it in the body. A **session** is stored at the server; a **cookie** in the browser.

#### Graphics basics

| Raster display | Random (vector) display |
|---|---|
| Draws line by line over the whole screen | Draws only the lines needed |
| Good for realistic shading | Good for line drawings |
| Jagged edges (aliasing) | Smooth lines |

**Frame buffer** size = width × height × bits per pixel. CRT colour: *beam penetration* (few colours) or *shadow mask*. **Aspect ratio** is width to height.

**Colour:** RGB is additive (light); CMY is subtractive (ink); C = 1 − R. HSV is user-friendly.

#### Line, circle, fill

**DDA line:** steps = max(|Δx|, |Δy|); add Δx/steps and Δy/steps. Uses floating point and rounding.

**Bresenham line** (0 ≤ m ≤ 1) uses only integers:

- p₀ = 2Δy − Δx
- If p < 0: plot (x + 1, y), p += 2Δy
- Else: plot (x + 1, y + 1), p += 2Δy − 2Δx

**Midpoint circle** (radius r): start (0, r), p₀ = 1 − r (integer form).

- If p < 0: next (x + 1, y), p += 2x_new + 1
- Else: next (x + 1, y − 1), p += 2x_new + 1 − 2y_new

Compute one **octant** and use **8-way symmetry**. An ellipse has 4-way symmetry and two regions.

**Filling:** *boundary fill* stops at a boundary colour; *flood fill* replaces an interior colour; *scan-line* fills between edge intersections. 4-connected or 8-connected.

#### 2D transformations

With column vectors P' = M·P in **homogeneous coordinates** (x, y, 1):

```text
Translation        Scaling            Rotation (anticlockwise)
|1 0 tx|           |sx 0  0|          |cos -sin 0|
|0 1 ty|           |0  sy 0|          |sin  cos 0|
|0 0 1 |           |0  0  1|          |0    0   1|
```

- Reflection in the x-axis: (x, −y). In y = x: (y, x). In the origin: (−x, −y).
- x-shear: x' = x + sh·y.
- About a fixed point: translate to origin, transform, translate back. For column vectors, the matrix applied *first* is on the **right**.
- Homogeneous coordinates let translation be written as multiplication.
- **Commute:** translation-translation, rotation-rotation (2D, same centre), scaling-scaling, uniform scaling-rotation. In general, rotation and translation do not commute.

**Window** is what to show (world); **viewport** is where to show it (device).

#### Clipping

**Cohen-Sutherland:** 4-bit code (top, bottom, right, left; the bit order depends on the book). Both codes 0000: accept. Bitwise AND ≠ 0: reject. Otherwise clip and test again.

**Liang-Barsky:** parametric, fewer intersection calculations. **Sutherland-Hodgman:** clips a polygon against one edge at a time; may join parts wrongly for concave polygons. **Weiler-Atherton** handles concave polygons.

#### 3D graphics

**Projection**

| Parallel | Perspective |
|---|---|
| Projectors are parallel | Projectors meet at a centre |
| Keeps relative size | Distant objects look smaller |
| Orthographic; oblique (cavalier: full depth, cabinet: half depth) | 1, 2 or 3 vanishing points |

*Isometric* is an orthographic projection with equal angles to the three axes.

**Representation:** polygon mesh, constructive solid geometry, octree, sweep, fractals.

**Bezier curve:** n + 1 control points give degree **n**; passes through the first and last points; lies inside the **convex hull**; every control point has *global* effect. **B-spline:** degree independent of the number of points; *local* control.

**Hidden surface removal**

| Method | Space | Note |
|---|---|---|
| Back-face removal | Object | Tests the normal against the view |
| **Z-buffer** | Image | Depth for each pixel; simple, extra memory |
| Painter's (depth sort) | Mixed | Draw far to near |
| BSP tree | Object | Good for a changing viewpoint |
| Warnock (area subdivision) | Image | Divide and conquer |
| Scan-line | Image | |

**Shading:** *flat* (one intensity for each polygon), *Gouraud* (interpolates intensities), *Phong* (interpolates **normals**, better highlights, slower). **Phong illumination:** ambient + diffuse (Lambert, N·L) + specular ((R·V)ⁿ).

#### Further topics named in the official syllabus

**Syntax:** usually written in **BNF** (`<exp> ::= <exp> + <term> | <term>`) or EBNF with `{ }` for repetition and `[ ]` for options. **Semantics** may be *operational*, *denotational* or *axiomatic* (Hoare triples {P} S {Q}).

**Stages in translation:** *analysis* (lexical, syntactic, semantic) and *synthesis* (optimisation, code generation, linking). **Formal translation models:** regular grammars and finite automata for tokens, context-free grammars and pushdown automata for structure, attribute grammars for meaning.

**Virtual computer:** the machine a programmer appears to have, made of hardware plus software layers (for example the JVM). **Programming environment:** editor, compiler, debugger, libraries, version control.

**Types and objects:** a *data object* has attributes (type, size), value, location and lifetime. *Scalar* types: numeric, character, Boolean, enumeration, pointer. *Composite* types: string, array, record, union, set, file.

**C++ streams and files:** `cin`, `cout`, `cerr`; `ifstream` reads, `ofstream` writes, `fstream` both. Modes: `ios::in`, `out`, `app`, `ate`, `binary`, `trunc`. `seekg/tellg` for reading, `seekp/tellp` for writing.

**Multifile programs:** declarations go in a header with include guards; definitions go in source files. `extern` declares a variable defined elsewhere; a file-level `static` name is private to its file.

**Event handling:** the program registers a *listener* that runs when an event such as a click occurs. Java: source object, event object, listener interface (`ActionListener`). JavaScript: `addEventListener`; events *bubble* from the inner to the outer element.

**Java:** platform-independent bytecode, automatic garbage collection, single inheritance of classes with several interfaces, no explicit pointers.

**Graphics input devices:** mouse, tablet, light pen, joystick, trackball, touch panel, data glove. *Logical* classes: locator, stroke, string, valuator, choice, pick. Modes: request, sample, event.

**Midpoint ellipse** (radii rx, ry), first quadrant, start (0, ry):

- Region 1 (|slope| < 1): p₀ = ry² − rx²·ry + rx²/4; step in x.
- Change when 2ry²x ≥ 2rx²y.
- Region 2: p₀ = ry²(x + ½)² + rx²(y − 1)² − rx²ry²; step in y.

**Viewing pipeline (2D):** modelling coordinates, world, viewing, normalised, device. **3D:** modelling, world, viewing, projection, normalised device, viewport.

**3D transformations** use 4 × 4 matrices. Rotation about z changes x and y and leaves z fixed. For an *arbitrary axis*: translate to the origin, align the axis with a coordinate axis, rotate, undo the alignment, translate back.

**Quadric surfaces:** sphere x² + y² + z² = r², ellipsoid, torus (strictly a quartic, usually taught together). **Bezier and B-spline surfaces:** tensor products of curves using a grid of control points; an (m + 1) × (n + 1) grid gives degree m by n for Bezier.

**Spline continuity:** C⁰ (joined), C¹ (equal first derivatives), C² (equal second derivatives). G¹ needs only the same tangent *direction*.

**3D clipping:** against a view volume, a box for parallel and a frustum for perspective projection; the Cohen-Sutherland code grows to **6 bits**.

### Comparison to remember

| Bezier | B-spline |
|---|---|
| Global control | Local control |
| Degree = points − 1 | Degree chosen separately |

### Formulas

- Cubic Bezier: P(t) = (1−t)³P₀ + 3t(1−t)²P₁ + 3t²(1−t)P₂ + t³P₃
- Window to viewport scale: sx = viewport width / window width
- Perspective (centre at origin, plane z = d): x' = xd/z, y' = yd/z

### Solved examples

**1. Pointer arithmetic.**

```c
int a[] = {10, 20, 30, 40};
int *p = a + 1;
printf("%d %d", *(p + 1), p[-1]);
```
p points to 20. Output: **30 10**.

**2. Static variable.**

```c
int f(void) { static int s = 0; return ++s; }
```
Three calls return **1, 2, 3** because s keeps its value.

**3. Bresenham** from (2, 3) to (7, 6): Δx = 5, Δy = 3, p₀ = 1. Points: (2,3), p=1; (3,4), p=1+6−10=−3; (4,4), p=3; (5,5), p=−1; (6,5), p=5; (7,6).

**4. Midpoint circle, r = 5.** p₀ = −4: (1,5), p = −4+3 = −1; (2,5), p = −1+5 = 4; (3,4), p = 4+7−8 = 3; (4,3). Stop as x ≥ y.

**5. Rotation.** (3, 1) by 90° anticlockwise about the origin: (−y, x) = **(−1, 3)**.

**6. Rotation about a point.** (4, 2) by 90° about (1, 1): shift (3, 1), rotate (−1, 3), shift back **(0, 4)**.

**7. Frame buffer.** 1280 × 1024 at 24 bits: 1280 × 1024 × 3 = 3,932,160 bytes = **3.75 MB**.

**8. Bezier.** P₀ (0,0), P₁ (2,4), P₂ (4,0), quadratic, t = 0.5: ¼P₀ + ½P₁ + ¼P₂ = **(2, 2)**.

**9. Cohen-Sutherland.** Endpoint codes 1001 and 0101. AND = 0001 ≠ 0: **trivially rejected**.

**10. Array address.** Row-major int A[10][20], base 1000, 4 bytes, A[2][3]: 1000 + (40 + 3) × 4 = **1172**.

### Common traps

- `sizeof` of an array parameter gives the pointer size.
- `char *s = "abc"` must not be modified; `char s[] = "abc"` can be.
- Call by value-result may differ from reference if two parameters are aliases.
- Without `virtual`, the *pointer's* type decides which function is called.
- Valid XML must be well-formed, but not every well-formed document is valid.
- Gouraud interpolates colours, Phong shading interpolates normals. Phong *illumination* is a different thing.

### Memory aids

- Z-buffer = image space, needs memory.
- **G**ouraud: **G**rades of colour. **P**hong: **P**erpendiculars (normals).

### Quick revision

- Constructors: base to derived. Destructors: derived to base.
- Pure virtual function makes a class abstract.
- `.`, `.*`, `::`, `?:`, `sizeof` cannot be overloaded.
- Bresenham: integers only. DDA: floating point.
- First transformation is the rightmost matrix (column vectors).
- Cavalier 1, cabinet ½.
- Bezier with n + 1 points: degree n.
