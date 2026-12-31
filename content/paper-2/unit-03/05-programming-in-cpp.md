# Programming in C++

C with objects: constructors, overloading, templates, inheritance, virtual functions, exceptions

## Start

### The idea in one minute

C++ is C with extra gears: you can still drive as in C, but you also have classes, templates and safer tools.

### Words you need first

| Word | Meaning |
|---|---|
| **Constructor** | runs when an object is made |
| **Destructor** | runs when it dies |
| **Reference** | another name for a variable |
| **Template** | a pattern for code with any type |
| **Exception** | a signal that something went wrong |

### The whole picture

```mermaid
flowchart LR
N0["Object created"]
N1["Constructor"]
N2["Object is used"]
N3["Destructor"]
N4["Memory returned"]
N0 --> N1
N1 --> N2
N2 --> N3
N3 --> N4
```

### Tokens, variables, types and operators

Like C, with bool, references, new and delete, and :: for scope. const makes a value fixed.

**Advantages**

- Type-safe constants

**Disadvantages and limits**

- Many rules to learn

### Control statements

The same as in C, plus a range for loop: for (int x : list).

**Where it is used**

- Menus, repeated input, searching

### Functions and parameter passing

By value (copy), by reference (int &x) or by pointer. Functions may have default arguments and be inline.

**Advantages**

- **Reference:** no copy, simple writing

> **Common mistake:** Pass large objects as const reference: quick and safe.

### Classes and objects

private members are for the class only, protected ones also for children, public ones for all.

**Main points**

- **static member:** one for the whole class
- **friend:** an outsider with special permission
- **this:** address of the present object

**Advantages**

- Data and functions stay together, protected

### Constructors and destructors: the basics

A constructor has the class name and no return type. Kinds: default, with parameters, copy. A destructor is ~ClassName().

**Advantages**

- No forgotten starting values; memory is given back by itself

**Disadvantages and limits**

- A missing destructor for memory taken with new causes leaks

> **Common mistake:** Parents are built first and destroyed last.

### Overloading: the basics

The same name with different parameters, or an operator with a new meaning for your class.

**Example:** + can add two complex numbers.

**Disadvantages and limits**

- Strange meanings confuse readers
- :: . ?: and sizeof cannot be overloaded

### Inheritance

class Dog : public Animal. With virtual inheritance a shared grandparent appears only once.

**Advantages**

- Reuse

**Disadvantages and limits**

- Parent and child become tightly bound; multiple inheritance can be ambiguous

### Virtual functions: the basics

The object, and not the pointer type, decides which function runs.

**Advantages**

- Real polymorphism

**Disadvantages and limits**

- A hidden table (vtable) and pointer cost a little

> **Common mistake:** A base class used through pointers needs a virtual destructor.

### Templates

Write once for any type: template &lt;class T>. The compiler makes the needed versions.

**Advantages**

- Reuse without loss of speed
- Base of the STL

**Disadvantages and limits**

- Long error messages
- Larger program

### Exception and event handling

try contains the risky work, throw reports a problem, catch deals with it. An event handler runs when something happens, such as a click.

**Advantages**

- Error code stays apart from normal code

**Disadvantages and limits**

- Some cost; can be misused

### Streams and files

cin >> reads and cout &lt;< writes. ifstream reads a file and ofstream writes one.

**Where it is used**

- Reports, settings, saved games

### Multifile programs

Declarations go into .h files and bodies into .cpp files. Only changed files are compiled again.

**Advantages**

- Teamwork, quicker building

**Disadvantages and limits**

- Double inclusion must be stopped with include guards

## Lesson

### First walk-through

**C++** is C with classes added. Input uses cin and output uses cout.

- **Constructor:** a function with the class's own name that runs when an object is made. It has no return type. Types: default, parameterised and copy.
- **Destructor:** ~ClassName(). It runs when the object ends and cleans up. It takes no arguments, so it cannot be overloaded.
- **Function overloading:** add(int, int) and add(float, float) can live together.
- **Operator overloading:** give + a meaning for your own class. These cannot be overloaded: ::, ., .\*, ?: and sizeof.
- **Inline function:** the code is placed where it is called, to save time.
- **Friend function:** an outsider allowed to see private data.
- **Reference:** int &r = x gives x a second name.

**Virtual function:** decides at run time which version to use, based on the real object. A **pure virtual function** (= 0) has no body and makes the class **abstract**, so you cannot create objects of it.

**Templates** write one function for many types. **Exceptions:** risky code goes in try, throw reports a problem, and catch handles it.

**Worked example.** Base \*p = new Child(); p->show(); If show is virtual, Child's version runs. If not, Base's version runs.

**Order:** the parent's constructor runs first, then the child's. Destructors run in reverse.

**Exam tip.** In the **diamond problem**, two parents share one grandparent, so its data comes twice. A **virtual base class** fixes this.

**Quick check.** Can you create an object of a class with a pure virtual function?

<details>
<summary>Show the answer</summary>

No. It is abstract.

</details>

### A small C++ class, line by line

```cpp
class Box {
    int w;                          // private by default
public:
    Box(int x = 1) : w(x) {}        // constructor
    Box(const Box &b) : w(b.w) {}   // copy constructor
    ~Box() {}                       // destructor
    Box operator+(const Box &b) { return Box(w + b.w); }
    int get() const { return w; }
};
Box a(2), b(3), c = a + b;          // c.get() is 5
```

In a class, members are private by default. In a struct, they are public.

### Order of constructors and destructors

```mermaid
flowchart TD
  N0["Base constructor"] --> N1
  N1["Member objects"] --> N2
  N2["Derived constructor"] --> N3
  N3["Object is used"] --> N4
  N4["Derived destructor"] --> N5
  N5["Members"] --> N6
  N6["Base destructor"]
```

```cpp
struct A { A(){cout<<"A";} ~A(){cout<<"a";} };
struct B : A { B(){cout<<"B";} ~B(){cout<<"b";} };
int main(){ B x; }                  // prints ABba
```

The parent is built first and removed last, like putting on socks before shoes.

### Constructor facts, and copy constructors

- Same name as the class; no return type, not even void.
- Called by itself when an object is made.
- Can be overloaded; **cannot** be virtual; not inherited in the ordinary way, but the child calls the parent's.
- It need not be public: a private one is used for the Singleton pattern.

**The copy constructor** runs when a new object is made from another: Box b = a; when an object is passed by value; and often when it is returned.

**Abstract class:** class A { public: virtual void show() = 0; }; You need both **virtual** and **= 0**.

**Static data member:** one copy shared by all objects. **sizeof an object:** its data members (plus padding and a hidden vtable pointer), not its functions.

**With a virtual destructor,** deleting a child through a parent pointer prints: parent constructor, child constructor, child destructor, parent destructor.

### Virtual functions and abstract classes

```cpp
struct Base  { virtual void show(){ cout << "Base"; } virtual ~Base(){} };
struct Child : Base { void show() override { cout << "Child"; } };
Base *p = new Child();
p->show();                          // Child
delete p;                           // correct only with a virtual destructor
```

Each class with virtual functions has a table of addresses, the **vtable**. Each object keeps a hidden pointer to it. Constructors cannot be virtual; destructors can.

### File modes, protected inheritance and explicit

| Mode | Meaning |
|---|---|
| ios::in, ios::out | Read, write |
| ios::app | Always write at the end |
| ios::ate | Go to the end on opening |
| ios::trunc | Empty the file first |
| ios::binary | Raw bytes |
| ios::nocreate (old) | Fail if the file is missing |

**Inheritance and access:**

| In the base | public | protected | private inheritance |
|---|---|---|---|
| public | public | protected | private |
| protected | protected | protected | private |
| private | Hidden | Hidden | Hidden |

So with protected inheritance, an **object** of the child cannot use the base class's public parts from outside.

**explicit** before a constructor stops silent conversion. Write it only inside the class, not again at the outside definition.

A **friend** can use private data, but is not a member.

### Overloading rules

Two functions may share a name if their parameters differ in number or type. A different **return type alone is not enough**. Default arguments can cause an unclear call: with f(int) and f(int, int = 0), the call f(5) is an error.

A **conversion operator** such as operator int() turns an object into an int.

### Templates and the STL

```cpp
template <class T>
T big(T a, T b) { return a > b ? a : b; }
big(3, 7);        // int version
big(2.5, 1.5);    // double version
```

The **Standard Template Library** has **containers** (vector, list, map, set), **iterators** (pointers that walk through them) and **algorithms** (sort, find).

### Exceptions

```mermaid
flowchart TD
  T["try block runs"] --> Q{"Error thrown?"}
  Q -->|No| N["Go on after the catch"]
  Q -->|Yes| C{"Matching catch?"}
  C -->|Yes| H["Handle it"]
  C -->|No| U["Go to the caller, else terminate"]
  H --> N
```

```cpp
try {
    if (d == 0) throw "Cannot divide by zero";
    cout << n / d;
} catch (const char *m) { cout << m; }
  catch (...) { cout << "Some other error"; }
```

The first matching catch runs. **catch(...)** catches everything, so it must be last. While leaving, destructors of local objects run; this is **stack unwinding**.

### Streams, files and multifile programs

cin, cout and cerr are **streams**. For files use ifstream (read), ofstream (write) and fstream (both).

A large program has a **header file** (.h) with declarations and **source files** (.cpp) with code. **Include guards** (#ifndef … #endif) stop a header being read twice. A **namespace** keeps names from clashing.

### Ways to make a string in C++

| Code | Result |
|---|---|
| string a; | Empty |
| string b("hi"); | hi |
| string c(b); | A copy of b: hi |
| string d{'a'}; | a |
| string e(3, 'x'); | xxx |
| string f{65, 'a'}; | Aa: a **list** of two letters, and 65 is the code of A |

**Round or curly brackets?** With ( ) the two values mean "how many" and "which letter". With { } they are the letters themselves.

Some books call string s{7} an error, because 7 is not a letter. Compilers of today accept it and use the character with the code 7. In an exam, follow the book's rule.

### Which swap works?

```cpp
void s1(int a, int b)   { int t = a; a = b; b = t; }     // no: copies
void s2(int *a, int *b) { int t = *a; *a = *b; *b = t; } // yes: s2(&x, &y)
void s3(int &a, int &b) { int t = a; a = b; b = t; }     // yes: s3(x, y)
void s4(int *a, int *b) { int *t = a; a = b; b = t; }    // no: swaps copied pointers
```

### Facts about C++ often asked

- **Operators that cannot be overloaded:** :: . .\* ?: sizeof typeid.
- **Static member function:** has no **this** pointer, so it can use only static members directly.
- **Friend function:** not a member; may use private data. Friendship is not inherited and not mutual.
- A **member function** can use all members of its class, private ones too.
- **virtual** functions: must be members, cannot be static, are chosen by the real object. A constructor cannot be virtual.
- **Virtual base class:** one shared copy of a grandparent.
- **Templates:** the compiler makes a separate version for each type used.
- You can pass variables, constants, functions (as pointers) and structures to a function, but not a header file.
- Overloaded functions become separate functions with changed names (**name mangling**).

**Right to left:** unary operators, ?:, assignment. **Left to right:** most others, including [ ] and ->.

## Examples

### Output of C++

Every program was compiled and run to get its output.

**1.** What does this print?

```cpp
struct A { A() { cout << "A "; } ~A() { cout << "~A "; } };
int main() { A x; cout << "main "; }
```

<details><summary>Show the working</summary>

- The constructor runs when x is made, and the destructor at the closing bracket.
- **Output:** `A main ~A`

</details>

**2.** What does this print?

```cpp
struct A { A() { cout << "A "; } };
struct B : A { B() { cout << "B "; } };
int main() { B x; }
```

<details><summary>Show the working</summary>

- The base class is built first.
- **Output:** `A B`

</details>

**3.** What does this print?

```cpp
struct A { ~A() { cout << "~A "; } };
struct B : A { ~B() { cout << "~B "; } };
int main() { B x; }
```

<details><summary>Show the working</summary>

- Destructors run in the opposite order: child first.
- **Output:** `~B ~A`

</details>

**4.** What does this print?

```cpp
struct A { void f() { cout << "A"; } };
struct B : A { void f() { cout << "B"; } };
int main() { B b; A *p = &b; p->f(); }
```

<details><summary>Show the working</summary>

- f is not virtual, so the type of the pointer decides.
- **Output:** `A`

</details>

**5.** What does this print?

```cpp
struct A { virtual void f() { cout << "A"; } };
struct B : A { void f() { cout << "B"; } };
int main() { B b; A *p = &b; p->f(); }
```

<details><summary>Show the working</summary>

- f is virtual, so the real object decides at run time.
- **Output:** `B`

</details>

**6.** What does this print?

```cpp
struct A { virtual void f() { cout << "A"; } };
struct B : A { void f() { cout << "B"; } };
int main() { B b; A a = b; a.f(); }
```

<details><summary>Show the working</summary>

- Copying b into an A cuts off the B part (object slicing).
- **Output:** `A`

</details>

**7.** What does this print?

```cpp
void f(int) { cout << "int"; }
void f(double) { cout << "double"; }
int main() { f(3.5); }
```

<details><summary>Show the working</summary>

- Overloading: the best matching type is chosen while compiling.
- **Output:** `double`

</details>

**8.** What does this print?

```cpp
int f(int a, int b = 10) { return a + b; }
int main() { cout << f(5) << " " << f(5, 1); }
```

<details><summary>Show the working</summary>

- If the second value is not given, the default 10 is used.
- **Output:** `15 6`

</details>

**9.** What does this print?

```cpp
void f(int &x) { x *= 2; }
int main() { int a = 7; f(a); cout << a; }
```

<details><summary>Show the working</summary>

- A reference is another name for the same variable.
- **Output:** `14`

</details>

**10.** What does this print?

```cpp
int main() { int a = 5; int &r = a; r++; cout << a; }
```

<details><summary>Show the working</summary>

- r and a are the same place in memory.
- **Output:** `6`

</details>

**11.** What does this print?

```cpp
struct C { static int n; C() { n++; } };
int C::n = 0;
int main() { C a, b, c; cout << C::n; }
```

<details><summary>Show the working</summary>

- All objects share one static member.
- **Output:** `3`

</details>

**12.** What does this print?

```cpp
template <class T> T big(T a, T b) { return a > b ? a : b; }
int main() { cout << big(3, 9) << " " << big('a', 'z'); }
```

<details><summary>Show the working</summary>

- The compiler makes one version for int and one for char.
- **Output:** `9 z`

</details>

**13.** What does this print?

```cpp
int main() { try { throw 5; } catch (int e) { cout << "got " << e; } cout << " end"; }
```

<details><summary>Show the working</summary>

- throw jumps to the matching catch, and the program goes on after it.
- **Output:** `got 5 end`

</details>

**14.** What does this print?

```cpp
int main() { try { throw 'x'; } catch (int) { cout << "int"; } catch (...) { cout << "other"; } }
```

<details><summary>Show the working</summary>

- A char does not match int in a catch, so catch (...) takes it.
- **Output:** `other`

</details>

**15.** What does this print?

```cpp
struct P { int x; P(int a) : x(a) {} P operator+(P o) { return P(x + o.x); } };
int main() { P a(2), b(3); cout << (a + b).x; }
```

<details><summary>Show the working</summary>

- operator+ says what + means for P.
- **Output:** `5`

</details>

**16.** What does this print?

```cpp
struct A { int x = 1; };
struct B : A { int x = 2; };
int main() { B b; cout << b.x << " " << b.A::x; }
```

<details><summary>Show the working</summary>

- Both exist. The child’s x hides the parent’s x.
- **Output:** `2 1`

</details>

**17.** What does this print?

```cpp
struct A { A() { cout << "new "; } A(const A &) { cout << "copy "; } };
int main() { A a; A b = a; }
```

<details><summary>Show the working</summary>

- The second object is made from the first, so the copy constructor runs.
- **Output:** `new copy`

</details>

**18.** What does this print?

```cpp
int main() { string s = "NET"; s += "2026"; cout << s << " " << s.size(); }
```

<details><summary>Show the working</summary>

- += joins strings, and size() counts the letters.
- **Output:** `NET2026 7`

</details>

**19.** What does this print?

```cpp
struct A { virtual ~A() { cout << "~A "; } };
struct B : A { ~B() { cout << "~B "; } };
int main() { A *p = new B; delete p; }
```

<details><summary>Show the working</summary>

- The destructor is virtual, so the child’s destructor runs too.
- **Output:** `~B ~A`

</details>

**20.** What does this print?

```cpp
struct M { M(int i) { cout << i << " "; } };
struct A { M a, b; A() : b(2), a(1) {} };
int main() { A x; }
```

<details><summary>Show the working</summary>

- Members are built in the order they are declared, not in the order of the list.
- **Output:** `1 2`

</details>

## Remember

### C++ and Java

| Point | C++ | Java |
|---|---|---|
| Methods virtual by default | **No** | Yes |
| Multiple class inheritance | Yes | No (interfaces instead) |
| Operator overloading | Yes | No |
| Memory | Destructor, `delete`, smart pointers | Garbage collector |
| Generic code | Templates: one copy for each type | Generics: type erasure |
| Default access in a class | private | package |

In C++ `struct` and `class` differ only in the default: public for struct, private for class.

#### Access and inheritance

| Base member | public inheritance | protected | private |
|---|---|---|---|
| public | public | protected | private |
| protected | protected | protected | private |
| private | **not accessible** | not accessible | not accessible |

#### Constructors and destructors

- Same name as the class, no return type. **A constructor cannot be virtual.** A destructor can.
- **Order:** base constructor first, then members in the order of *declaration*, then the own body. Destructors run in the **reverse** order.
- **Copy constructor:** `T(const T&)`. It must take a *reference*, or it would call itself for ever. It is used for `T b = a;`, for passing by value and for returning.
- **Shallow copy** copies only the pointer, so two objects free the same memory. A class that owns memory needs its own copy constructor, assignment and destructor (*rule of three*).
- `T b = a;` calls the **copy constructor**; `b = a;` for an existing b calls the **assignment**.

#### Virtual functions

```cpp
class A { public: virtual void f() { cout << "A"; }  void g() { cout << "a"; } };
class B : public A { public: void f() { cout << "B"; }  void g() { cout << "b"; } };
A* p = new B();
p->f();   // B: virtual, the object decides
p->g();   // a: not virtual, the pointer type decides
```

```mermaid
flowchart LR
  P[p] --> O["B object: vptr, data"] --> V["vtable of B: f → B::f"]
```

- **Pure virtual:** `virtual void f() = 0;` makes the class **abstract**. It has no objects, but pointers to it are allowed.
- **Virtual destructor:** needed if you delete a derived object through a base pointer.
- **Object slicing:** `A a = b;` cuts off the B part.

#### The diamond

```mermaid
classDiagram
  Person <|-- Student
  Person <|-- Teacher
  Student <|-- Assistant
  Teacher <|-- Assistant
```

Assistant gets *two* Persons. **Virtual inheritance** (`class Student : virtual public Person`) keeps one.

#### Overloading

**Cannot be overloaded:** `::`, `.`, `.*`, `?:`, `sizeof`. New operators, precedence and number of operands cannot be changed. `=`, `()`, `[]`, `->` must be members. A **friend** can see private data; friendship is not inherited, not mutual and not transitive. Functions cannot differ in *return type only*.

`++x` is `operator++()`, and `x++` is `operator++(int)`.

#### Templates, exceptions, files

- `template <class T> T big(T a, T b) { return a > b ? a : b; }`. `big(3, 4.5)` fails, since T is not clear.
- `try`, `catch`, `throw`. `catch (...)` catches everything. Put derived classes **before** base classes. While an exception travels up, local objects are destroyed (*stack unwinding*). C++ has no `finally`.
- **Streams:** `ifstream`, `ofstream`, `fstream`. Modes: `ios::app`, `ios::binary`.
- **Multifile:** declarations in `.h`, definitions in `.cpp`; `extern` for shared variables.
- **inline** is a request. **static** members belong to the class.

## Recall

**In which order are the destructors of a base and a derived object called?**

**Derived first**, then base.

---

**Why must a copy constructor take a reference?**

By value, it would need a copy, which calls itself again without end.

---

**Class A has a non-virtual f, B : A redefines it. `A* p = new B; p->f();` Whose f runs?**

**A's**.
