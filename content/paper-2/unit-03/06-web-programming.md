# Web programming

Making web pages: HTML, DHTML, XML, scripting, Java, servlets, applets

## Start

### The idea in one minute

A web page is like a house: HTML is the walls, CSS the paint, and JavaScript the electricity. A server far away sends it when you knock.

### Words you need first

| Word | Meaning |
|---|---|
| **Browser** | shows pages |
| **Tag** | a mark such as &lt;b> |
| **Client side** | runs in your browser |
| **Server side** | runs on the server |
| **DOM** | the tree of a page in memory |

### The whole picture

```mermaid
sequenceDiagram
participant B as Browser
participant S as Web server
B->>S: Give me the page
S-->>B: HTML, CSS and JavaScript
B->>B: Draws the page and runs the script
```

### HTML

HyperText Markup Language gives the structure: headings, paragraphs, links, pictures, tables, forms.

**Advantages**

- Simple; works in every browser

**Disadvantages and limits**

- **Static:** no logic of its own

**Where it is used**

- Every web page

> **Common mistake:** HTML is a markup language and not a programming language.

### DHTML

Not a language, but HTML + CSS + JavaScript + DOM used together, so that a page changes without loading again.

**Advantages**

- Quick reaction, less traffic

**Disadvantages and limits**

- Browsers used to differ

**Where it is used**

- Menus, checking forms, animation

### XML

A language to describe data with your own tags. It says what the data is, not how it looks.

**Main points**

- **Well-formed:** correct tags
- **Valid:** also follows a DTD or schema

**Example:** &lt;book>&lt;title>Logic&lt;/title>&lt;/book>

**Advantages**

- Readable by people and machines

**Disadvantages and limits**

- Long

**Where it is used**

- Data exchange, settings, office files

### Scripting

Small programs that run without separate compiling. Client side: JavaScript. Server side: PHP, Python.

**Advantages**

- **Client:** fast, no trip to the server
- **Server:** safe, can use the database

**Disadvantages and limits**

- Client code can be seen and switched off by the user

### Java

An object-oriented language that compiles to bytecode for the JVM.

**Main points**

- Portable
- **Safe:** no direct pointers
- Automatic garbage collection
- Threads

**Advantages**

- Same program on every system

**Disadvantages and limits**

- Needs a JVM and more memory

**Where it is used**

- Business systems, Android, servers

### Servlets

Java programs on the server that answer web requests. Life: init once, service for each request, destroy at the end.

**Advantages**

- One process with many threads, so quicker than old CGI

**Disadvantages and limits**

- Mixing HTML in Java is clumsy; JSP was made for that

### Applets

Small Java programs that ran inside the browser: init, start, paint, stop, destroy.

**Disadvantages and limits**

- Security risks; modern browsers no longer run them

> **Common mistake:** Still in the syllabus, but history in practice.

## Lesson

### First walk-through

A **web page** is a text file that a browser turns into what you see.

- **HTML** gives the structure using **tags**: &lt;h1> is a heading, &lt;p> a paragraph, &lt;a href="..."> a link, &lt;img> a picture, &lt;table> a table and &lt;form> a form.
- **CSS** gives the look: colours, fonts, spacing.
- **JavaScript** gives actions, such as checking a form. It runs in the browser.
- **DHTML** is HTML + CSS + JavaScript used together so that a page can change after it loads.

**XML** stores and carries data using tags that you invent, such as &lt;student>&lt;name>Ravi&lt;/name>&lt;/student>. HTML shows data and XML describes it. XML is **well-formed** if every tag is closed and nested properly. It is **valid** if it also matches a rule file (**DTD** or schema).

**Client side** runs in your browser. **Server side** runs on the far computer.

- **Applet:** a small Java program that ran inside the browser (now outdated, but in the syllabus). Its life: init, start, paint, stop, destroy.
- **Servlet:** a Java program on the server that answers requests. Its life: init, service, destroy.
- **JSP** and **ASP:** pages with code that the server runs first.

**Worked example.** A login form: HTML draws the boxes, JavaScript checks they are not empty, and a servlet on the server checks the password in the database.

**Exam tip.** GET puts data in the web address, so it can be seen and saved. POST puts it in the request body.

**Quick check.** Is &lt;b>&lt;i>Hi&lt;/b>&lt;/i> well-formed XML?

<details>
<summary>Show the answer</summary>

No. The tags cross. The inner tag must close first.

</details>

### A complete small web page

```html
<!DOCTYPE html>
<html>
  <head><title>My page</title></head>
  <body>
    <h1>Hello</h1>
    <p>This is <b>bold</b> text.</p>
    <ul><li>Tea</li><li>Coffee</li></ul>
    <a href="about.html">About me</a>
    <form action="/login" method="post">
      <input type="text" name="user">
      <input type="submit">
    </form>
  </body>
</html>
```

&lt;head> holds facts about the page. &lt;body> holds what you see. &lt;ul> is a list with dots and &lt;ol> a list with numbers. In a table, &lt;tr> is a row, &lt;td> a cell and &lt;th> a heading cell.

### CSS and the DOM

CSS can be **inline** (in the tag), **internal** (in the head) or **external** (a separate file, the best for many pages). A dot selects a class and # selects an id: .red { color: red; }.

The browser turns the page into a tree, the **DOM** (document object model). JavaScript changes the tree and the screen changes at once. This is what **DHTML** means.

```html
<p id="msg">Hi</p>
<script> document.getElementById("msg").innerHTML = "Welcome"; </script>
```

### HTML alignment, and CSS and XML facts

- In a table cell: **align** = left, center, right; **valign** = top, middle, bottom. Modern pages use CSS (text-align, vertical-align).
- **colspan** joins columns, **rowspan** joins rows.
- **CSS** is not a programming language; it describes looks. **XML** has no ready-made tags. **JavaScript** is not a short form of Java.
- **Well-formed** = correct syntax. **Valid** = well-formed and follows its DTD or schema.

### XML, DTD and schema

```mermaid
flowchart TD
  X["XML document"] --> W{"Tags closed and nested?"}
  W -->|Yes| F["Well formed"]
  F --> V{"Follows its DTD or schema?"}
  V -->|Yes| Y["Valid"]
```

```xml
<?xml version="1.0"?>
<student roll="7">
  <name>Asha</name>
  <marks>82</marks>
</student>
```

**Well-formed rules:** one root element, every tag closed, tags nested properly, attribute values in quotes, and names are case-sensitive.

A **DTD** says which tags are allowed: &lt;!ELEMENT student (name, marks)>. An **XML Schema (XSD)** does more: it knows data types and is itself written in XML. **XSLT** turns XML into HTML or other forms.

### Scripting: client side and server side

| | Client side | Server side |
|---|---|---|
| Runs in | Your browser | The web server |
| Languages | JavaScript | PHP, JSP, ASP, Python |
| Can see the database | No | Yes |
| You can read the code | Yes | No |

A **cookie** is a small note saved in your browser. A **session** keeps your data on the server. **AJAX** fetches data without reloading the page.

### JavaScript scope and closures

```html
<script>
  var y = 1;
  function outer() {
    var y = 2;
    function inner() { console.log(y); }   // looks outwards: 2
    inner();
    console.log(this.y);                   // plain call, non-strict: global y = 1
  }
  outer();
</script>
```

A function remembers the variables around the place where it was **written**. This is a **closure**. **this** depends on how the function is **called**.

### Java, applets and servlets

Java code is compiled to **bytecode**, which the **JVM** runs on any system: "write once, run anywhere". Java has automatic **garbage collection** and no pointers for the programmer.

```mermaid
flowchart TD
  N0["Browser sends a request"] --> N1
  N1["Web server"] --> N2
  N2["Servlet runs Java code"] --> N3
  N3["Database"] --> N4
  N4["Servlet makes HTML"] --> N5
  N5["Browser shows it"]
```

**Applet life:** init() once, start() each time it is shown, paint() to draw, stop() when hidden, destroy() at the end. Modern browsers no longer support applets.

**Servlet life:** init() once, service() for each request (it calls doGet or doPost), destroy() at the end. One servlet object serves many users with threads.

### Java web names and useful HTML tags

| Name | Meaning |
|---|---|
| JVM | Runs byte code |
| JRE | JVM plus libraries: enough to run |
| JDK | JRE plus compiler: needed to develop |
| JNDI | Finds things by name (naming and directory) |
| RMI | Calls a method on another computer |
| JDBC | Talks to databases |

**A servlet session** goes on when the user refreshes the page. It ends after a time-out or invalidate(). HTTP itself remembers nothing, so cookies or URL rewriting carry the session number.

| Tag | Use |
|---|---|
| &lt;map> | Clickable areas on an image |
| &lt;ul>, &lt;ol>, &lt;dl> | Bullet, numbered and definition list |
| &lt;tr> | One table row |
| valign | Up-down position in a cell |
| alt | Text for people who cannot see the image |

## Examples

### Output of JavaScript

Every program was run in Node.js. console.log prints a line.

**1.** What does this print?

```js
console.log(1 + "2");
```

<details><summary>Show the working</summary>

- With a string, + joins. The 1 becomes "1".
- **Output:** `12`

</details>

**2.** What does this print?

```js
console.log("5" - 2);
```

<details><summary>Show the working</summary>

- − works only on numbers, so "5" becomes 5.
- **Output:** `3`

</details>

**3.** What does this print?

```js
console.log(1 + 2 + "3");
```

<details><summary>Show the working</summary>

- Left to right: 3 first, then "3" is joined.
- **Output:** `33`

</details>

**4.** What does this print?

```js
console.log(5 == "5", 5 === "5");
```

<details><summary>Show the working</summary>

- == changes the type before it compares. === does not.
- **Output:** `true false`

</details>

**5.** What does this print?

```js
console.log(typeof [], typeof null);
```

<details><summary>Show the working</summary>

- Both say object. For null this is an old mistake in the language.
- **Output:** `object object`

</details>

**6.** What does this print?

```js
let x;
console.log(x);
```

<details><summary>Show the working</summary>

- A variable without a value is undefined.
- **Output:** `undefined`

</details>

**7.** What does this print?

```js
console.log(y);
var y = 5;
```

<details><summary>Show the working</summary>

- var is lifted to the top without its value (hoisting).
- **Output:** `undefined`

</details>

**8.** What does this print?

```js
const a = [1, 2, 3];
a.push(4);
console.log(a.length);
```

<details><summary>Show the working</summary>

- const stops a new assignment, but the array can still change.
- **Output:** `4`

</details>

**9.** What does this print?

```js
const a = [1, 2, 3];
const b = a;
b[0] = 9;
console.log(a[0]);
```

<details><summary>Show the working</summary>

- a and b are the same array.
- **Output:** `9`

</details>

**10.** What does this print?

```js
console.log([1, 2, 3].map(x => x * 2));
```

<details><summary>Show the working</summary>

- map makes a new array by changing each item.
- **Output:** `[ 2, 4, 6 ]`

</details>

**11.** What does this print?

```js
console.log([5, 8, 2, 9].filter(x => x > 4).length);
```

<details><summary>Show the working</summary>

- 5, 8 and 9 pass the test.
- **Output:** `3`

</details>

**12.** What does this print?

```js
console.log([10, 9, 1].sort());
```

<details><summary>Show the working</summary>

- Without a compare function, sort compares as text, and "10" comes before "9".
- **Output:** `[ 1, 10, 9 ]`

</details>

**13.** What does this print?

```js
console.log("exam".toUpperCase(), "exam".indexOf("a"));
```

<details><summary>Show the working</summary>

- Places start at 0.
- **Output:** `EXAM 2`

</details>

**14.** What does this print?

```js
console.log(0.1 + 0.2 === 0.3);
```

<details><summary>Show the working</summary>

- 0.1 and 0.2 cannot be stored exactly in binary.
- **Output:** `false`

</details>

**15.** What does this print?

```js
console.log(isNaN("abc"), Number("12"));
```

<details><summary>Show the working</summary>

- "abc" cannot become a number.
- **Output:** `true 12`

</details>

**16.** What does this print?

```js
function f() { return; }
console.log(f());
```

<details><summary>Show the working</summary>

- A function that returns nothing gives undefined.
- **Output:** `undefined`

</details>

**17.** What does this print?

```js
function add() { let c = 0; return () => ++c; }
const g = add();
g(); g();
console.log(g());
```

<details><summary>Show the working</summary>

- The inner function remembers c. This is a closure.
- **Output:** `3`

</details>

**18.** What does this print?

```js
setTimeout(() => console.log("B"), 0);
console.log("A");
```

<details><summary>Show the working</summary>

- The timer waits until the running code is finished.
- **Output:** `A` / `B` (a slash here means a new line)

</details>

**19.** What does this print?

```js
const p = { name: "Asha", age: 20 };
const { age } = p;
console.log(age, "name" in p);
```

<details><summary>Show the working</summary>

- Destructuring takes age out of the object.
- **Output:** `20 true`

</details>

**20.** What does this print?

```js
console.log(Boolean(""), Boolean("0"), Boolean([]));
```

<details><summary>Show the working</summary>

- An empty string is false. A string with any letter, and any array, is true.
- **Output:** `false true true`

</details>

## Remember

### Web programming

```mermaid
sequenceDiagram
  participant B as Browser
  participant S as Web container
  participant D as Database
  B->>S: GET /students
  S->>D: Query
  D->>S: Rows
  S->>B: HTML or JSON
  Note over B: CSS styles it, JavaScript reacts
```

| | HTML | XML |
|---|---|---|
| Purpose | **Show** data | **Carry** data |
| Tags | Fixed | You define them |
| Case, closing | Relaxed | Strict |

**DHTML** = HTML + CSS + JavaScript + DOM, so the page changes without a reload. It is a combination, not a language.

**HTML points.** Block elements (`div`, `p`) and inline (`span`, `a`). GET puts data in the URL and can be bookmarked; POST puts it in the body. HTML5 added `video`, `canvas`, `section`, `localStorage`.

**CSS priority:** inline > id > class > element. **Box model:** content, padding, border, margin.

**JavaScript:** dynamic types. `==` converts types and `===` does not: `"5" == 5` is true, `"5" === 5` is false. `typeof null` is `"object"`.

**Scripting:** client side (JavaScript) or server side (PHP, JSP, Node.js). Validate again on the server, because the client can be bypassed.

#### Java for the web

| | Applet | Servlet |
|---|---|---|
| Runs in | Browser (now removed from use) | Server |
| Life | init, start, paint, stop, destroy | **init** (once), **service** (each request), **destroy** (once) |

One servlet object serves many threads, so instance variables are not thread-safe. Spring MVC's `DispatcherServlet` is a servlet. **JSP** is translated into a servlet. **Session tracking:** cookies, URL rewriting, hidden fields, `HttpSession`. **JDBC steps:** driver, connection, statement, execute, result set, close.

**Java points for the exam**

- `String` is immutable; `StringBuilder` is not.
- `final` class: no subclass. `final` method: no override. `finally`: always runs. `finalize`: deprecated.
- *Checked* exceptions (IOException) must be handled; *unchecked* ones (RuntimeException) need not.
- `static`, `private` and `final` methods are not overridden.

## Recall

**How many times is `init` of a servlet called for 100 requests?**

**Once**.
