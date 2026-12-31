# Data modelling

Planning tables: ER diagrams, relational model, keys, constraints, relational algebra and calculus

## Start

### The idea in one minute

Before building a house you draw a plan. Before building a database you draw things (entities), facts about them (attributes) and links between them (relationships).

### Words you need first

| Word | Meaning |
|---|---|
| **Entity** | a thing we store facts about |
| **Attribute** | one fact |
| **Relationship** | a link |
| **Key** | what makes a row unique |
| **Tuple** | a row |
| **Constraint** | a rule for data |

### The whole picture

```mermaid
erDiagram
STUDENT ||--o{ ENROLMENT : makes
COURSE ||--o{ ENROLMENT : has
```

### Entity-relationship diagram

Rectangle: entity. Oval: attribute. Diamond: relationship. Underline: key.

**Main points**

- **One to one:** person and passport
- **One to many:** department and employees
- **Many to many:** students and courses
- **Weak entity:** cannot be identified alone (double rectangle)

**Advantages**

- Easy to discuss with people who do not know computers

**Disadvantages and limits**

- Cannot show every rule

### Relational model: the basics

Everything is in tables. Rows have no order, and each cell has one value.

**Advantages**

- Simple
- Strong mathematics
- One language, SQL

**Disadvantages and limits**

- Joining many tables is slow
- Not natural for pictures or graphs

### Keys and constraints

Super key: any set that is unique. Candidate key: a smallest one. Primary key: the chosen one. Foreign key: points to the key of another table.

**Main points**

- **Domain:** right kind of value
- **Key:** no two alike
- **Entity:** primary key is never NULL
- **Referential:** a foreign key must match or be NULL

**Example:** Roll number is a candidate key. Roll number with name is only a super key.

**Advantages**

- Wrong and double entries are stopped

**Disadvantages and limits**

- Checks slow down large loads

### From diagram to tables

Each entity becomes a table. One to many: put the key of the "one" side into the "many" side. Many to many: make a new table with both keys.

```mermaid
erDiagram
DEPARTMENT ||--o{ EMPLOYEE : has
EMPLOYEE }o--o{ PROJECT : works_on
```

**Where it is used**

- The step from the plan to a real database

### Update operations and violations

Insert, delete and update can break rules. The system may refuse, set NULL, or cascade (change the others too).

**Example:** Deleting a department that still has employees breaks referential integrity.

**Advantages**

- **Cascade:** nothing left hanging
- **Refuse:** safe

**Disadvantages and limits**

- **Cascade:** one delete may remove much more than expected

### Relational algebra: the basics

Operations that take tables and give a table. It says how to get the answer.

**Main points**

- σ select rows
- π select columns
- ⋈ join
- ∪ union
- − difference
- × product
- ÷ division ("for all")

**Where it is used**

- Inside every query optimiser

### Relational calculus: the basics

Says what is wanted and not how. Tuple calculus uses rows as variables; domain calculus uses values.

**Advantages**

- You think about the result and not the steps

**Disadvantages and limits**

- Unsafe expressions could give endless answers

**Where it is used**

- The idea behind SQL and QBE

> **Common mistake:** Algebra and safe calculus have equal power.

### Codd's rules: the basics

Thirteen rules, numbered 0 to 12, that say what a truly relational system must do: all data in tables, proper NULLs, one full language, independence.

**Where it is used**

- A yardstick; hardly any product satisfies all of them

## Lesson

### First walk-through

Before making tables, we draw a plan called an **ER diagram** (entity-relationship).

![ER diagram: Student enrols in Course, many to many, with attributes](/assets/diagrams/er-diagram.svg)

*Underline = key. Double oval = multivalued. Dashed oval = derived.*

- **Entity** (rectangle): a thing, such as Student.
- **Attribute** (oval): a fact about it, such as name. **Multivalued** (double oval): several phone numbers. **Derived** (dashed oval): age from birth date.
- **Relationship** (diamond): a link, such as "enrols in".
- **Cardinality:** 1:1, 1:N or M:N. A **weak entity** cannot be identified without another entity.

The **relational model** stores data in tables. A row is a **tuple**, a column is an **attribute**. Number of rows = **cardinality**; number of columns = **degree**.

**Keys:** a **super key** identifies a row. A **candidate key** is a super key with nothing extra. The **primary key** is the chosen one. A **foreign key** points to a key in another table.

**Constraints:** the primary key cannot be empty (**entity integrity**). A foreign key must match an existing row or be empty (**referential integrity**).

**Relational algebra:** **σ** picks rows, **π** picks columns, **∪** joins lists, **−** removes, **×** pairs every row with every row, **⋈** joins matching rows, **÷** answers "for all" questions.

**Worked example.** Names of students in CS: π_name(σ_dept='CS'(Student)). Pick the rows, then the column.

**Relational calculus** says what you want, not how. **Tuple calculus** uses rows, **domain calculus** uses values.

**Exam tip.** An M:N relationship always becomes its own table, with both keys. A 1:N link goes on the "many" side as a foreign key.

**Quick check.** R has 5 rows and S has 4. How many rows in R × S?

<details>
<summary>Show the answer</summary>

20.

</details>

### Attributes in an ER diagram

| Kind | Example | Drawn as |
|---|---|---|
| Simple | Age | Oval |
| Composite | Name = first + last | Oval with ovals |
| Multivalued | Phone numbers | Double oval |
| Derived | Age from birth date | Dashed oval |
| Key | Roll number | Underlined |

**Participation:** **total** (double line) means every entity must take part. **Partial** (single line) means it may.

### Weak entities and extended ER

A **weak entity** has no key of its own. "Room 5" means nothing without the hostel name. It uses its owner's key plus a **partial key**.

**Extended ER** adds:

- **Specialisation:** top down, Employee into Engineer and Clerk.
- **Generalisation:** bottom up, Car and Truck into Vehicle.
- **Aggregation:** treats a relationship as one unit, so that another relationship can use it.

### Specialisation and generalisation, in exam words

**Specialisation:** start with Employee and define **subclasses** such as Engineer, each with its own extra attributes and relationships. **Generalisation:** start with Car and Truck and define a **general** type, Vehicle. Making a general type is therefore not specialisation.

**Constraints:** **disjoint** (one subclass at most) or **overlapping**; **total** (must be in one) or **partial**.

A relationship set is a subset of the **Cartesian product** of the entity sets.

**ON DELETE CASCADE, worked:** R(A, C), where C refers to A: (2,4), (3,4), (4,3), (5,2), (7,2). Delete (2,4). Then rows with C = 2 go: (5,2), (7,2). Then rows with C = 5 or 7: none. In all, **3** rows go.

### From ER diagram to tables, worked

```mermaid
flowchart TD
  E["Entity"] --> T["Its own table"]
  M["M:N relationship"] --> J["A new table with both keys"]
  O["1:N relationship"] --> F["Foreign key on the N side"]
  V["Multivalued attribute"] --> N["A new table"]
```

1. Each strong entity becomes a table.
2. A weak entity becomes a table with its owner's key added.
3. 1:1: add one key as a foreign key, best on the side that must take part.
4. 1:N: put the key of the "one" side into the table of the "many" side.
5. M:N: make a new table with both keys.
6. A multivalued attribute becomes its own table.

**Worked example.** Student (M) enrols in Course (N), and Teacher (1) teaches Course (N). Tables: Student, Course (with teacher_id), Teacher and Enrols (roll, course_id). That is **4 tables**.

### Constraints and what breaks them

| Operation | May break |
|---|---|
| Insert | Domain, key, entity integrity, referential integrity |
| Delete | Referential integrity only |
| Update | Any of them, depending on the column |

If you delete a department that still has students, the DBMS may **restrict** (refuse), **cascade** (delete the students too) or **set null**.

### How the kinds of keys relate

Every **primary** key is a **candidate** key, and every candidate key is a **super** key. **Alternate keys** are candidate keys not chosen. A **composite** key has several columns. A **surrogate** key is an invented number.

```mermaid
flowchart TD
  N0["Super key: identifies a row"] --> N1
  N1["Candidate key: no extra column"] --> N2
  N2["Primary key: the chosen one"]
```

**A many-to-one relationship as a rule:** if many rows of R1 go with one row of R2, then pk(R1) → pk(R2). One-to-one gives arrows both ways.

**Kinds of integrity:** **entity** (no duplicate or empty key), **domain** (allowed values), **referential** (links are valid), **user-defined** (business rules).

**When can a foreign key from R1 to R2 break?** On **insert into R1**, **delete from R2**, and updates of these columns. Delete from R1 and insert into R2 are always safe.

### Counting super keys

**Worked example.** R(A, B, C, D) with one candidate key A. A super key is A plus any of the other 3 columns: 2³ = **8**.

**Worked example.** If A and B are each candidate keys of R(A, B, C, D): 8 + 8 − 4 = **12** (inclusion-exclusion).

### Relational algebra, worked

Student: (1, Asha, CS), (2, Ravi, IT), (3, Meena, CS). Marks: (1, 80), (3, 65).

| Question | Algebra | Answer |
|---|---|---|
| CS students | σ dept=CS (Student) | Rows 1 and 3 |
| All names | π name (Student) | Asha, Ravi, Meena |
| Names with marks | π name, marks (Student ⋈ Marks) | (Asha, 80), (Meena, 65) |
| Students with no marks | π roll (Student) − π roll (Marks) | 2 |

**Basic operators:** σ, π, ∪, −, ×, ρ (rename). ⋈, ∩ and ÷ can be made from them.

**Division** answers "for all": Takes ÷ Courses gives students who take **every** course.

### Kinds of join

| Join | Keeps |
|---|---|
| Theta join | Pairs that meet any condition, such as A.x > B.y |
| Equi join | Pairs with equal values; both columns stay |
| Natural join | Like equi join on all columns with the same name; the repeated column is dropped |
| Semi join | Rows of A that have a partner in B, only the columns of A |
| Anti join | Rows of A that have **no** partner in B |
| Outer joins | Also the rows without a partner, filled with NULL |

Every join can be made from a Cartesian product followed by a selection.

**Set operations** from mathematics (union, intersection, difference, product) are also part of relational algebra. The first three need tables with matching columns.

### Kinds of attributes, and counting join rows

| Attribute | Example |
|---|---|
| Simple | Age |
| Composite (has parts) | Address: street, city, PIN |
| Multivalued | Phone numbers |
| Derived | Age, worked out from date of birth |
| Complex | Composite and multivalued mixed |

**Join counts:** X has 5 rows and Y has 3. The product has 15. A natural join has from 0 to 15.

**Worked example.** Keys in X: a, b, c, d. Keys in Y: b, c, e. Inner join 2; left outer 4; right outer 3; full outer 5.

**Degree** = number of columns. **Cardinality** = number of rows.

**Alternate key:** a candidate key that was not chosen as the primary key.

### Relational calculus and Codd's rules

**Tuple calculus:** { t.name ∣ Student(t) ∧ t.dept = 'CS' } means "names of all rows t in Student whose dept is CS". A **safe** expression gives a finite answer. Safe calculus and relational algebra have equal power.

**Codd's rules** (numbered 0 to 12) say what a truly relational system must do. Key ones: all data is in tables (information rule), every value can be reached by table, column and key (guaranteed access), NULL is handled in one way, the catalogue is itself in tables, views that can be updated in theory must be updatable, and physical and logical data independence.

## Examples

### From an ER story to a design

Decide the kind of attribute, link or entity, or the number of tables.

**1.** Age can be found from the date of birth.

<details><summary>Show the working</summary>

- It need not be stored.
- **Derived attribute (dashed oval)**

</details>

**2.** A person can have many phone numbers.

<details><summary>Show the working</summary>

- It needs its own table.
- **Multivalued attribute (double oval)**

</details>

**3.** Name is made of first name and last name.

<details><summary>Show the working</summary>

- It can be split into parts.
- **Composite attribute**

</details>

**4.** Roll number tells one student from another.

<details><summary>Show the working</summary>

- Its value is different for each one.
- **Key attribute (underlined)**

</details>

**5.** A room number has meaning only inside its hostel.

<details><summary>Show the working</summary>

- It needs the key of its owner.
- **Weak entity (double rectangle)**

</details>

**6.** Every loan must belong to a customer.

<details><summary>Show the working</summary>

- No loan can be alone.
- **Total participation of loan (double line)**

</details>

**7.** Some employees manage a department, but most do not.

<details><summary>Show the working</summary>

- Taking part is not a must.
- **Partial participation of employee (single line)**

</details>

**8.** One country has one capital, and a capital belongs to one country.

<details><summary>Show the working</summary>

- At most one on each side.
- **1 : 1**

</details>

**9.** One department has many employees, and each employee has one department.

<details><summary>Show the working</summary>

- The foreign key goes on the N side, in Employee.
- **1 : N**

</details>

**10.** Students take many courses, and a course has many students.

<details><summary>Show the working</summary>

- It needs a third table with both keys.
- **M : N**

</details>

**11.** How many tables for M : N between Student and Course, with no multivalued attributes?

<details><summary>Show the working</summary>

- Student, Course, and one for the link.
- **3 tables**

</details>

**12.** What is the smallest number of tables for 1 : N between Department and Employee?

<details><summary>Show the working</summary>

- The link becomes a foreign key in Employee.
- **2 tables**

</details>

**13.** What is the smallest number of tables for 1 : 1 when both sides take part totally?

<details><summary>Show the working</summary>

- Both can be joined in one.
- **1 table**

</details>

**14.** Entity Student has one multivalued attribute, phone. How many tables?

<details><summary>Show the working</summary>

- Student, and (roll number, phone).
- **2 tables**

</details>

**15.** What is the key of the table for a weak entity Room (room number) owned by Hostel (hostel id)?

<details><summary>Show the working</summary>

- The owner’s key and the partial key together.
- **(hostel id, room number)**

</details>

**16.** Car and Truck have common features, so you make Vehicle above them.

<details><summary>Show the working</summary>

- From below to above.
- **Generalisation**

</details>

**17.** You split Employee into Engineer and Clerk.

<details><summary>Show the working</summary>

- From above to below.
- **Specialisation**

</details>

**18.** A person can be both a student and an employee in the college.

<details><summary>Show the working</summary>

- One member may be in two subclasses.
- **Overlapping specialisation (o)**

</details>

**19.** Every account is either savings or current, never both.

<details><summary>Show the working</summary>

- Exactly one of the two.
- **Disjoint specialisation (d), total**

</details>

**20.** The link "works on" between Employee and Project has its own link to Manager.

<details><summary>Show the working</summary>

- A link is treated as one entity.
- **Aggregation**

</details>

## Remember

### Entity-relationship model

**Start here.** Before making tables, draw the *things* (entities), their *facts* (attributes) and how they are *connected* (relationships).

```mermaid
erDiagram
  DEPARTMENT ||--o{ STUDENT : has
  STUDENT }o--o{ COURSE : takes
  STUDENT ||--o{ GUARDIAN : "is supported by"
  STUDENT {
    int roll PK
    string name
  }
  COURSE {
    string code PK
    string title
  }
  GUARDIAN {
    string name "partial key"
    string phone
  }
```

| Chen symbol | Meaning |
|---|---|
| Rectangle, double rectangle | Entity, weak entity |
| Diamond, double diamond | Relationship, identifying relationship |
| Ellipse | Attribute; underlined = key, double = multivalued, dashed = derived |
| Double line | Total participation: every entity must take part |

A **weak entity** has no key of its own. GUARDIAN needs roll + name.

#### ER to tables

| In the diagram | In tables |
|---|---|
| Strong entity | One table |
| Weak entity | Owner's key + partial key = primary key |
| 1:N | Foreign key on the **N** side |
| M:N | New table with both keys |
| 1:1 | Foreign key on the side with total participation |
| Multivalued attribute | New table |

**Worked example.** The diagram above gives DEPARTMENT, STUDENT (with dept_id), COURSE, GUARDIAN and TAKES(roll, code): **5 tables**.

**Extended ER:** *specialisation* (top-down: Person → Student, Teacher), *generalisation* (bottom-up), *aggregation* (a relationship treated as an entity).

### Relational model

A relation is a set of tuples, so there are **no duplicate rows and no order**. *Degree* = columns; *cardinality* = rows.

| Key | Meaning |
|---|---|
| Super key | Any set of columns that identifies a row |
| Candidate key | A super key with nothing to spare |
| Primary key | The chosen candidate key; never NULL |
| Alternate key | The other candidate keys |
| Foreign key | Refers to a candidate key, perhaps of the same table; may be NULL |

**Counting.** R(A, B, C, D) with the only candidate key A has 2³ = **8** super keys. With candidate keys A and B: 8 + 8 − 4 = **12**.

**Which rule can each operation break?**

| | Domain | Key | Entity integrity | Referential |
|---|---|---|---|---|
| Insert | Yes | Yes | Yes | Yes |
| Delete | No | No | No | **Yes** |
| Update | Yes | Yes | Yes | Yes |

Reactions to a referential violation: RESTRICT, CASCADE, SET NULL, SET DEFAULT.

### Relational algebra

| Operator | Does | SQL |
|---|---|---|
| σ | Chooses rows | WHERE |
| π | Chooses columns and removes duplicates | SELECT DISTINCT |
| × | All pairs | CROSS JOIN |
| ⋈ | Matching pairs | JOIN |
| ∪, ∩, − | Set operations on compatible relations | UNION, INTERSECT, EXCEPT |
| ρ | Renames | AS |
| ÷ | "For all" | Double NOT EXISTS |

**Basic six:** σ, π, ×, ∪, −, ρ. The others are built from them: R ∩ S = R − (R − S).

**Worked example.** Names of students who took CS101: π_name(σ_code = 'CS101'(STUDENT ⋈ TAKES)).

**Division.** Who took *all* the required courses?

| TAKES | | REQUIRED | | TAKES ÷ REQUIRED |
|---|---|---|---|---|
| 1, C1 | | C1 | | **1** |
| 1, C2 | | C2 | | |
| 2, C1 | | | | |

**Sizes.** R has m rows and S has n. Then R × S has mn. A natural join has 0 to mn. If the join column is the key of S and a non-null foreign key in R, the join has exactly **m** rows. If there is no common column, a natural join becomes a cross product.

### Relational calculus

- **Tuple calculus:** variables stand for rows. {t.name : STUDENT(t) ∧ t.marks > 60}
- **Domain calculus:** variables stand for values. {n : ∃r ∃m (STUDENT(r, n, m) ∧ m > 60)}

*Safe* expressions give finite answers. {t : ¬STUDENT(t)} is unsafe. Relational algebra and safe calculus have **equal power** (Codd's theorem). Neither can find *all* ancestors at any depth; SQL needs recursion for this.

### Codd's rules

There are 13 rules, numbered 0 to 12. The ones usually asked:

| Rule | Says |
|---|---|
| 0 Foundation | Manage data entirely by relational means |
| 1 Information | All data as values in tables |
| 2 Guaranteed access | Table name + primary key + column name finds any value |
| 3 NULLs | Systematic treatment of missing values |
| 4 Catalogue | The description of the database is also in tables |
| 6 View updating | Views that can be updated in theory should be updatable |
| 8, 9 | Physical, logical data independence |
| 11 | Distribution independence |
| 12 Non-subversion | A low-level language must not bypass the rules |

## Recall

**An M:N relationship joins two strong entities. How many tables are needed at least?**

**3**.

---

**R(A, B, C, D, E) has the only candidate key AB. How many super keys are there?**

**8**. 2³.

---

**Which operation can break only referential integrity?**

**Delete**.
