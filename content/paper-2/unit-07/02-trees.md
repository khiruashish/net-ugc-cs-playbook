# Trees

Family-tree shaped data: binary, search, AVL, B, B+, heaps, tries, forests

## Start

### The idea in one minute

Look at the folders on your computer: one main folder, folders inside, files inside them. That shape is a tree, upside down, with the root at the top.

### Words you need first

| Word | Meaning |
|---|---|
| **Root** | the top node |
| **Child, parent** | below, above |
| **Leaf** | a node without children |
| **Height** | length of the longest way down |
| **Balanced** | left and right are nearly equal in height |

### The whole picture

```mermaid
flowchart TD
A((8)) --> B((4))
A --> C((12))
B --> D((2))
B --> E((6))
C --> F((10))
C --> G((14))
```

### Trees and forest

A tree has one root and no circles. A forest is several trees; remove the root of a tree and you get one.

**Where it is used**

- Folders, web pages, organisations

### Binary tree

Each node has at most two children. With n leaves there are n − 1 nodes with two children.

**Main points**

- **Full:** 0 or 2 children
- **Complete:** filled from the left
- **Perfect:** all levels full

**Where it is used**

- Expressions, decisions, heaps, search trees

### Threaded binary tree: the basics

Empty links are used to point to the next node in order.

**Advantages**

- Walks without a stack

**Disadvantages and limits**

- Harder insert and delete

### Binary search tree

Smaller to the left, larger to the right.

**Example:** To find 6 in the picture: 8 → left 4 → right 6. Three looks.

**Advantages**

- Quick search and sorted output

**Disadvantages and limits**

- Sorted input makes it a long chain, O(n)

### AVL tree

A search tree that repairs itself with rotations: heights of the two sides differ by at most 1.

```mermaid
flowchart LR
subgraph Before
A1((1)) --> A2((2)) --> A3((3))
end
subgraph Z[After rotation]
B2((2)) --> B1((1))
B2 --> B3((3))
end
Before --> Z
```

**Advantages**

- Search always O(log n)

**Disadvantages and limits**

- Extra work when inserting and deleting

### B-tree

Each node holds many keys and has many children, so the tree is very low.

**Advantages**

- Few disk reads

**Disadvantages and limits**

- Complicated splitting and joining

**Where it is used**

- Files and databases

### B+ tree: the basics

All data is in the leaves, and the leaves are linked.

```mermaid
flowchart TD
R["Guide keys: 20 , 40"] --> L
subgraph L[Leaves, linked in order]
direction LR
A["5 , 10"] --> B["20 , 30"] --> C["40 , 50"]
end
```

**Advantages**

- **Ideal for ranges:** "all from 10 to 50"

**Disadvantages and limits**

- Keys appear twice

**Where it is used**

- Indexes of nearly all databases

### B-star tree

A B-tree whose nodes are kept at least two thirds full by sharing with neighbours.

**Advantages**

- Less wasted space

**Disadvantages and limits**

- More work when inserting

## Lesson

### First walk-through

A **tree** looks like a family tree upside down. The top is the **root**. Items below are **children**, and those with none are **leaves**.

**Binary tree:** at most 2 children each. With height h (a root alone has height 0) it has at most 2^(h+1) − 1 nodes. Leaves = nodes with two children + 1.

**Ways to visit:** **inorder** (left, root, right), **preorder** (root, left, right), **postorder** (left, right, root), **level order** (row by row).

**Binary search tree (BST):** smaller values on the left, larger on the right. Inorder gives sorted order.

**Worked example.** Insert 50, 30, 70, 20, 40. Inorder: 20 30 40 50 70. Preorder: 50 30 20 40 70. Postorder: 20 40 30 70 50.

If you insert sorted data, a BST becomes a straight line and slows to O(n). **Balanced trees** fix this:

- **AVL:** left and right heights differ by at most 1. Repaired by **rotations** (LL, RR, LR, RL).
- **B-tree:** many keys per node, made for disks. Order m: at most m children and m − 1 keys.
- **B+ tree:** all data in linked leaves. Used in databases.

**Heap:** a complete binary tree in which each parent is larger (**max-heap**) or smaller (**min-heap**) than its children. In an array starting at 1, the children of i are 2i and 2i + 1.

**Trie:** a tree for words, one letter per step. **Forest:** several trees.

**Exam tip.** Inorder with preorder, or inorder with postorder, fixes one binary tree. Preorder with postorder alone usually does not. Number of BSTs with n keys: (2n)! / ((n+1)! n!). For 3 keys it is 5.

**Quick check.** A binary tree has 10 leaves. How many nodes have two children?

<details>
<summary>Show the answer</summary>

9.

</details>

### Tree words and counts

**Depth** is the distance from the root. **Height** is the longest way down. **Full:** every node has 0 or 2 children. **Complete:** filled row by row from the left. **Perfect:** all rows full.

**Worked example.** A complete binary tree with 100 nodes: height = ⌊log₂ 100⌋ = 6. It has 50 leaves.

**Worked example.** Shapes of binary trees with n nodes: Catalan number. For n = 4 it is 14. With labels, multiply by n!.

### Counting nodes and leaves

- **Strictly (full) binary tree** with L leaves: 2L − 1 nodes. = 12 leaves: 23 nodes.
- **Full m-ary tree** with i inner nodes: mi + 1 nodes and (m − 1)i + 1 leaves. = m = 3, i = 5: 16 nodes, 11 leaves.
- **Heap stored from place 1:** parent of i is ⌊i/2⌋. **From place 0:** ⌊(i − 1)/2⌋.

**Worked example.** Height of a BST from 8, 3, 10, 1, 6, 14, 4: 8 → 3 → 6 → 4 gives height **3** (counting edges).

**A BST from its postorder alone:** sort it to get the inorder. The two together fix the tree. So the inorder of any BST is simply the sorted list.

### Rebuilding a tree, worked

Inorder: D B E A C. Preorder: A B D E C.

1. The first in preorder is the root: **A**.
2. In inorder, left of A is D B E and right is C.
3. For the left part, preorder is B D E, so its root is **B**, with D on the left and E on the right.

```mermaid
flowchart TD
  A --> B
  A --> C
  B --> D
  B --> E
```

### Forest and general trees

A **forest** is a set of separate trees. Any forest can become one binary tree with **left child, right sibling**: the left pointer goes to the first child and the right pointer to the next brother.

### Threaded binary tree

A binary tree with n nodes has 2n pointers, but only n − 1 are used. So n + 1 are empty. **Threads** use these empty pointers to show the next or previous node in inorder. You can then walk through the tree without a stack or recursion.

### Binary search tree: insert and delete

```mermaid
flowchart TD
  A((50)) --> B((30))
  A --> C((70))
  B --> D((20))
  B --> E((40))
  C --> F((60))
  C --> G((80))
```

To insert, compare and go left or right until there is a free place. To delete:

- **Leaf:** remove it.
- **One child:** the child takes its place.
- **Two children:** copy the **inorder successor** (smallest on the right) and delete that one instead.

**Worked example.** Insert 50, 30, 70, 60, 80. Delete 50: the successor is 60, so 60 becomes the root.

### AVL rotations, worked

**Balance factor** = height of left − height of right. It must be −1, 0 or 1.

```mermaid
flowchart TD
  A{"Where was the item added?"} -->|"Left-Left"| R["One right rotation"]
  A -->|"Right-Right"| L["One left rotation"]
  A -->|"Left-Right"| X["Left, then right"]
  A -->|"Right-Left"| Y["Right, then left"]
```

| Case | Insert | Fix |
|---|---|---|
| LL | 30, 20, 10 | Rotate right; 20 on top |
| RR | 10, 20, 30 | Rotate left; 20 on top |
| LR | 30, 10, 20 | Left, then right; 20 on top |
| RL | 10, 30, 20 | Right, then left; 20 on top |

**Worked example.** Fewest nodes in an AVL tree of height h: N(h) = N(h − 1) + N(h − 2) + 1. With N(0) = 1 and N(1) = 2, we get 4, 7, 12, 20 for h = 2 to 5.

### Red-black trees and other balanced trees

A **red-black tree** is a BST with colours:

1. Every node is red or black; the root is black.
2. Empty leaves count as black.
3. A red node has black children (no two reds in a row).
4. Every path from a node down to a leaf has the same number of black nodes.

So the longest path is at most twice the shortest, and height ≤ 2 log₂(n + 1). Search, insert and delete take O(log n). It is less strictly balanced than AVL, so it needs fewer rotations when changing; AVL is quicker for searching.

**Splay tree:** moves the last used item to the root; O(log n) on average over many steps. **2-3 tree:** a B tree of order 3. **Treap:** BST with random priorities.

### B tree, B+ tree and B\* tree

Made for disks, where one node = one block. A **B tree of order m**: at most m children, at least ⌈m/2⌉ (except the root), and all leaves on one level.

**Insert:** add to a leaf. If it is too full, split it and send the middle key up.

**Worked example.** Order 3 (at most 2 keys). Insert 10, 20: [10 20]. Insert 30: split; 20 goes up with 10 and 30 below.

| | B tree | B+ tree | B\* tree |
|---|---|---|---|
| Data pointers | Every node | Leaves only | As in B or B+ |
| Leaves linked | No | Yes | |
| Nodes at least | Half full | Half full | Two-thirds full |
| Range search | Slow | Quick | |

**Worked example.** Block 1024 bytes, key 10, block pointer 6. An inner B+ node with p children: 6p + 10(p − 1) ≤ 1024, so p ≤ 64.6 and **p = 64**.

### B+ tree by insertion, worked

Order: at most 3 pointers, so at most 2 keys in a node. Insert 10, 20, 30, 40.

1. [10 20].
2. Insert 30: split into [10] and [20 30]; copy 20 up.
3. Insert 40: [20 30 40] is too full: [20] and [30 40]; copy 30 up. Root [20 30], leaves [10] [20] [30 40].

In a B+ tree a leaf split **copies** the key up. In a B tree the key **moves** up.

**Worked example.** Leaf order: block 512 bytes, key 9, data pointer 7, next-leaf pointer 6. 16p + 6 ≤ 512, so p = **31**.

### Heaps, worked

Build a max-heap from 4, 10, 3, 5, 1. Children of place i are 2i and 2i + 1.

1. Last parent is place 2 (value 10) with children 5 and 1: fine.
2. Place 1 (value 4) with children 10 and 3: swap with 10.
3. Now 4 is at place 2 with children 5 and 1: swap with 5.

Result: **10, 5, 3, 4, 1**.

**Insert:** add at the end and move up. **Remove the top:** put the last item on top and move down. Building by moving down takes O(n); by inserting one at a time O(n log n).

### How many nodes can have height h in a heap?

The height of a leaf is 0. In a heap with n items, at most **⌈n/2^(h + 1)⌉** nodes have height h.

| n = 10 | Limit | Really |
|---|---|---|
| Height 0 | ⌈10/2⌉ = 5 | 5 |
| Height 1 | ⌈10/4⌉ = 3 | 3 |
| Height 2 | ⌈10/8⌉ = 2 | 1 |
| Height 3 | ⌈10/16⌉ = 1 | 1 |

Most nodes are low and have little work, which is why **building a heap** takes only O(n) time, not O(n log n).

### AVL limits, word trees and heap insert

**How many can be added without more height?** An AVL tree of height h holds at most 2^(h+1) − 1 nodes. Example: Height 3, now 9 nodes: up to 15 − 9 = 6 more.

**Heights:** AVL ≤ 1.44 log₂ n; red-black ≤ 2 log₂(n + 1). So AVL trees are flatter.

**BST of words:** compare in dictionary order. Example: Insert mango, apple, pear, banana, plum. mango (level 0); apple, pear (1); banana, plum (2).

**Leaves of a full 4-ary tree with n nodes:** (3n + 1)/4. Example: 13 nodes: 10 leaves.

**Insert in a min-heap:** put it at the end; while it is smaller than its parent, swap. Example: 5 into [3, 8, 6, 12]: it lands under 8; 5 &lt; 8, swap; 5 > 3, stop: [3, 5, 6, 12, 8].

### 2-3-4 trees, labelled trees and weighted paths

A **2-3-4 tree** (B-tree of order 4) and a **red-black tree** are two pictures of the same thing.

**How many binary trees with n nodes?** Shapes: C(2n, n)/(n + 1). With labels: × n!. Example: n = 3: 5 shapes, 30 labelled trees; binary search trees: 5.

**Smallest weighted path:** join the two smallest weights again and again (Huffman); the answer is the sum of the joined values. Example: 2, 3, 5, 7: 5, 10, 17: total **32**.

**Join two balanced search trees** with m and n items: write both in order, merge, build again: O(m + n).

## Examples

### Building a binary search tree

Smaller goes left, larger goes right. Inorder must come out sorted.

**1.** Insert 5, 63, 1, 67, 85, 41, 26, 59 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 5. Children are 5: left 1, right 63; 63: left 41, right 67; 41: left 26, right 59; 67: right 85
- Preorder: 5, 1, 63, 41, 26, 59, 67, 85
- Inorder: 1, 5, 26, 41, 59, 63, 67, 85 (always sorted)
- Postorder: 1, 26, 59, 41, 85, 67, 63, 5
- **Height = 3** (counted in edges)

</details>

**2.** Insert 71, 97, 95, 47, 78, 20, 70, 92, 34 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 71. Children are 71: left 47, right 97; 47: left 20, right 70; 20: right 34; 97: left 95; 95: left 78; 78: right 92
- Preorder: 71, 47, 20, 34, 70, 97, 95, 78, 92
- Inorder: 20, 34, 47, 70, 71, 78, 92, 95, 97 (always sorted)
- Postorder: 34, 20, 70, 47, 92, 78, 95, 97, 71
- **Height = 4** (counted in edges)

</details>

**3.** Insert 52, 93, 43, 78, 29, 17, 85, 61, 6 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 52. Children are 52: left 43, right 93; 43: left 29; 29: left 17; 17: left 6; 93: left 78; 78: left 61, right 85
- Preorder: 52, 43, 29, 17, 6, 93, 78, 61, 85
- Inorder: 6, 17, 29, 43, 52, 61, 78, 85, 93 (always sorted)
- Postorder: 6, 17, 29, 43, 61, 85, 78, 93, 52
- **Height = 4** (counted in edges)

</details>

**4.** Insert 20, 6, 64, 68, 88, 38 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 20. Children are 20: left 6, right 64; 64: left 38, right 68; 68: right 88
- Preorder: 20, 6, 64, 38, 68, 88
- Inorder: 6, 20, 38, 64, 68, 88 (always sorted)
- Postorder: 6, 38, 88, 68, 64, 20
- **Height = 3** (counted in edges)

</details>

**5.** Insert 2, 31, 26, 55, 18, 38 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 2. Children are 2: right 31; 31: left 26, right 55; 26: left 18; 55: left 38
- Preorder: 2, 31, 26, 18, 55, 38
- Inorder: 2, 18, 26, 31, 38, 55 (always sorted)
- Postorder: 18, 26, 38, 55, 31, 2
- **Height = 3** (counted in edges)

</details>

**6.** Insert 35, 16, 94, 14, 70, 10 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 35. Children are 35: left 16, right 94; 16: left 14; 14: left 10; 94: left 70
- Preorder: 35, 16, 14, 10, 94, 70
- Inorder: 10, 14, 16, 35, 70, 94 (always sorted)
- Postorder: 10, 14, 16, 70, 94, 35
- **Height = 3** (counted in edges)

</details>

**7.** Insert 71, 4, 19, 98, 94, 91, 62, 92, 78 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 71. Children are 71: left 4, right 98; 4: right 19; 19: right 62; 98: left 94; 94: left 91; 91: left 78, right 92
- Preorder: 71, 4, 19, 62, 98, 94, 91, 78, 92
- Inorder: 4, 19, 62, 71, 78, 91, 92, 94, 98 (always sorted)
- Postorder: 62, 19, 4, 78, 92, 91, 94, 98, 71
- **Height = 4** (counted in edges)

</details>

**8.** Insert 71, 77, 79, 25, 21, 34, 24 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 71. Children are 71: left 25, right 77; 25: left 21, right 34; 21: right 24; 77: right 79
- Preorder: 71, 25, 21, 24, 34, 77, 79
- Inorder: 21, 24, 25, 34, 71, 77, 79 (always sorted)
- Postorder: 24, 21, 34, 25, 79, 77, 71
- **Height = 3** (counted in edges)

</details>

**9.** Insert 48, 69, 40, 20, 63, 55, 23, 72 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 48. Children are 48: left 40, right 69; 40: left 20; 20: right 23; 69: left 63, right 72; 63: left 55
- Preorder: 48, 40, 20, 23, 69, 63, 55, 72
- Inorder: 20, 23, 40, 48, 55, 63, 69, 72 (always sorted)
- Postorder: 23, 20, 40, 55, 63, 72, 69, 48
- **Height = 3** (counted in edges)

</details>

**10.** Insert 10, 2, 61, 29, 77, 33 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 10. Children are 10: left 2, right 61; 61: left 29, right 77; 29: right 33
- Preorder: 10, 2, 61, 29, 33, 77
- Inorder: 2, 10, 29, 33, 61, 77 (always sorted)
- Postorder: 2, 33, 29, 77, 61, 10
- **Height = 3** (counted in edges)

</details>

**11.** Insert 82, 19, 56, 68, 83, 50 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 82. Children are 82: left 19, right 83; 19: right 56; 56: left 50, right 68
- Preorder: 82, 19, 56, 50, 68, 83
- Inorder: 19, 50, 56, 68, 82, 83 (always sorted)
- Postorder: 50, 68, 56, 19, 83, 82
- **Height = 3** (counted in edges)

</details>

**12.** Insert 84, 80, 35, 46, 86, 45, 14, 1, 37 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 84. Children are 84: left 80, right 86; 80: left 35; 35: left 14, right 46; 14: left 1; 46: left 45; 45: left 37
- Preorder: 84, 80, 35, 14, 1, 46, 45, 37, 86
- Inorder: 1, 14, 35, 37, 45, 46, 80, 84, 86 (always sorted)
- Postorder: 1, 14, 37, 45, 46, 35, 80, 86, 84
- **Height = 5** (counted in edges)

</details>

**13.** Insert 89, 71, 40, 76, 10, 73, 29, 92 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 89. Children are 89: left 71, right 92; 71: left 40, right 76; 40: left 10; 10: right 29; 76: left 73
- Preorder: 89, 71, 40, 10, 29, 76, 73, 92
- Inorder: 10, 29, 40, 71, 73, 76, 89, 92 (always sorted)
- Postorder: 29, 10, 40, 73, 76, 71, 92, 89
- **Height = 4** (counted in edges)

</details>

**14.** Insert 74, 76, 35, 97, 98, 42, 88, 34, 66 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 74. Children are 74: left 35, right 76; 35: left 34, right 42; 42: right 66; 76: right 97; 97: left 88, right 98
- Preorder: 74, 35, 34, 42, 66, 76, 97, 88, 98
- Inorder: 34, 35, 42, 66, 74, 76, 88, 97, 98 (always sorted)
- Postorder: 34, 66, 42, 35, 88, 98, 97, 76, 74
- **Height = 3** (counted in edges)

</details>

**15.** Insert 64, 1, 52, 2, 36, 14, 18, 29 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 64. Children are 64: left 1; 1: right 52; 52: left 2; 2: right 36; 36: left 14; 14: right 18; 18: right 29
- Preorder: 64, 1, 52, 2, 36, 14, 18, 29
- Inorder: 1, 2, 14, 18, 29, 36, 52, 64 (always sorted)
- Postorder: 29, 18, 14, 36, 2, 52, 1, 64
- **Height = 7** (counted in edges)

</details>

**16.** Insert 93, 59, 23, 62, 31, 57, 80, 34 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 93. Children are 93: left 59; 59: left 23, right 62; 23: right 31; 31: right 57; 57: left 34; 62: right 80
- Preorder: 93, 59, 23, 31, 57, 34, 62, 80
- Inorder: 23, 31, 34, 57, 59, 62, 80, 93 (always sorted)
- Postorder: 34, 57, 31, 23, 80, 62, 59, 93
- **Height = 5** (counted in edges)

</details>

**17.** Insert 12, 10, 71, 23, 17, 31 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 12. Children are 12: left 10, right 71; 71: left 23; 23: left 17, right 31
- Preorder: 12, 10, 71, 23, 17, 31
- Inorder: 10, 12, 17, 23, 31, 71 (always sorted)
- Postorder: 10, 17, 31, 23, 71, 12
- **Height = 3** (counted in edges)

</details>

**18.** Insert 55, 23, 44, 79, 6, 84, 4, 73 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 55. Children are 55: left 23, right 79; 23: left 6, right 44; 6: left 4; 79: left 73, right 84
- Preorder: 55, 23, 6, 4, 44, 79, 73, 84
- Inorder: 4, 6, 23, 44, 55, 73, 79, 84 (always sorted)
- Postorder: 4, 6, 44, 23, 73, 84, 79, 55
- **Height = 3** (counted in edges)

</details>

**19.** Insert 15, 55, 47, 28, 86, 25, 46, 45, 3 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 15. Children are 15: left 3, right 55; 55: left 47, right 86; 47: left 28; 28: left 25, right 46; 46: left 45
- Preorder: 15, 3, 55, 47, 28, 25, 46, 45, 86
- Inorder: 3, 15, 25, 28, 45, 46, 47, 55, 86 (always sorted)
- Postorder: 3, 25, 45, 46, 28, 47, 86, 55, 15
- **Height = 5** (counted in edges)

</details>

**20.** Insert 71, 1, 36, 95, 16, 44, 13, 87, 77 into an empty binary search tree. Give the three traversals and the height.

<details><summary>Show the working</summary>

- Root 71. Children are 71: left 1, right 95; 1: right 36; 36: left 16, right 44; 16: left 13; 95: left 87; 87: left 77
- Preorder: 71, 1, 36, 16, 13, 44, 95, 87, 77
- Inorder: 1, 13, 16, 36, 44, 71, 77, 87, 95 (always sorted)
- Postorder: 13, 16, 44, 36, 1, 77, 87, 95, 71
- **Height = 4** (counted in edges)

</details>

### Rebuilding a tree from two traversals

Inorder plus one of the other two fixes the tree.

**1.** Inorder is C D B A E F. Postorder is C A B F E D. Find the preorder.

<details><summary>Show the working</summary>

- The root is the last of the postorder: D
- In the inorder, left of D: C. Right of it: B A E F.
- Do the same for each side. Children are D: left C, right E; E: left B, right F; B: right A
- **D C E B A F**

</details>

**2.** Inorder is D C H G E F A B. Preorder is B A G H D C E F. Find the postorder.

<details><summary>Show the working</summary>

- The root is the first of the preorder: B
- In the inorder, left of B: D C H G E F A. Right of it: nothing.
- Do the same for each side. Children are B: left A; A: left G; G: left H, right E; H: left D; D: right C; E: right F
- **C D H F E G A B**

</details>

**3.** Inorder is E F C G D A B. Preorder is E D G C F A B. Find the postorder.

<details><summary>Show the working</summary>

- The root is the first of the preorder: E
- In the inorder, left of E: nothing. Right of it: F C G D A B.
- Do the same for each side. Children are E: right D; D: left G, right A; G: left C; C: left F; A: right B
- **F C G B A D E**

</details>

**4.** Inorder is F A E D H B G C. Preorder is D F E A G H B C. Find the postorder.

<details><summary>Show the working</summary>

- The root is the first of the preorder: D
- In the inorder, left of D: F A E. Right of it: H B G C.
- Do the same for each side. Children are D: left F, right G; F: right E; E: left A; G: left H, right C; H: right B
- **A E F B H C G D**

</details>

**5.** Inorder is B D F E C A. Preorder is A B E F D C. Find the postorder.

<details><summary>Show the working</summary>

- The root is the first of the preorder: A
- In the inorder, left of A: B D F E C. Right of it: nothing.
- Do the same for each side. Children are A: left B; B: right E; E: left F, right C; F: left D
- **D F C E B A**

</details>

**6.** Inorder is D A B F C E. Postorder is A D F B E C. Find the preorder.

<details><summary>Show the working</summary>

- The root is the last of the postorder: C
- In the inorder, left of C: D A B F. Right of it: E.
- Do the same for each side. Children are C: left B, right E; B: left D, right F; D: right A
- **C B D A F E**

</details>

**7.** Inorder is C A B F D E. Postorder is C B D F E A. Find the preorder.

<details><summary>Show the working</summary>

- The root is the last of the postorder: A
- In the inorder, left of A: C. Right of it: B F D E.
- Do the same for each side. Children are A: left C, right E; E: left F; F: left B, right D
- **A C E F B D**

</details>

**8.** Inorder is A G C F B D E. Postorder is C G A B E D F. Find the preorder.

<details><summary>Show the working</summary>

- The root is the last of the postorder: F
- In the inorder, left of F: A G C. Right of it: B D E.
- Do the same for each side. Children are F: left A, right D; A: right G; G: right C; D: left B, right E
- **F A G C D B E**

</details>

**9.** Inorder is A D C E B. Postorder is E C B D A. Find the preorder.

<details><summary>Show the working</summary>

- The root is the last of the postorder: A
- In the inorder, left of A: nothing. Right of it: D C E B.
- Do the same for each side. Children are A: right D; D: right B; B: left C; C: right E
- **A D B C E**

</details>

**10.** Inorder is C B D E A. Preorder is D B C E A. Find the postorder.

<details><summary>Show the working</summary>

- The root is the first of the preorder: D
- In the inorder, left of D: C B. Right of it: E A.
- Do the same for each side. Children are D: left B, right E; B: left C; E: right A
- **C B A E D**

</details>

**11.** Inorder is D E A B C. Preorder is E D A B C. Find the postorder.

<details><summary>Show the working</summary>

- The root is the first of the preorder: E
- In the inorder, left of E: D. Right of it: A B C.
- Do the same for each side. Children are E: left D, right A; A: right B; B: right C
- **D C B A E**

</details>

**12.** Inorder is E D B G C F A. Postorder is G B A F C D E. Find the preorder.

<details><summary>Show the working</summary>

- The root is the last of the postorder: E
- In the inorder, left of E: nothing. Right of it: D B G C F A.
- Do the same for each side. Children are E: right D; D: right C; C: left B, right F; B: right G; F: right A
- **E D C B G F A**

</details>

**13.** Inorder is C E D G B F A. Postorder is E C D B G F A. Find the preorder.

<details><summary>Show the working</summary>

- The root is the last of the postorder: A
- In the inorder, left of A: C E D G B F. Right of it: nothing.
- Do the same for each side. Children are A: left F; F: left G; G: left D, right B; D: left C; C: right E
- **A F G D C E B**

</details>

**14.** Inorder is D G C E A H B F. Postorder is G C D H A E F B. Find the preorder.

<details><summary>Show the working</summary>

- The root is the last of the postorder: B
- In the inorder, left of B: D G C E A H. Right of it: F.
- Do the same for each side. Children are B: left E, right F; E: left D, right A; D: right C; C: left G; A: right H
- **B E D C G A H F**

</details>

**15.** Inorder is D E A F B C. Preorder is A E D B F C. Find the postorder.

<details><summary>Show the working</summary>

- The root is the first of the preorder: A
- In the inorder, left of A: D E. Right of it: F B C.
- Do the same for each side. Children are A: left E, right B; E: left D; B: left F, right C
- **D E F C B A**

</details>

**16.** Inorder is G D A C F B E. Preorder is G B F D C A E. Find the postorder.

<details><summary>Show the working</summary>

- The root is the first of the preorder: G
- In the inorder, left of G: nothing. Right of it: D A C F B E.
- Do the same for each side. Children are G: right B; B: left F, right E; F: left D; D: right C; C: left A
- **A C D F E B G**

</details>

**17.** Inorder is C D A E B. Preorder is D C E A B. Find the postorder.

<details><summary>Show the working</summary>

- The root is the first of the preorder: D
- In the inorder, left of D: C. Right of it: A E B.
- Do the same for each side. Children are D: left C, right E; E: left A, right B
- **C A B E D**

</details>

**18.** Inorder is G D B A F C E. Postorder is D G B C F A E. Find the preorder.

<details><summary>Show the working</summary>

- The root is the last of the postorder: E
- In the inorder, left of E: G D B A F C. Right of it: nothing.
- Do the same for each side. Children are E: left A; A: left B, right F; B: left G; G: right D; F: right C
- **E A B G D F C**

</details>

**19.** Inorder is A B F C D E. Postorder is A B D C E F. Find the preorder.

<details><summary>Show the working</summary>

- The root is the last of the postorder: F
- In the inorder, left of F: A B. Right of it: C D E.
- Do the same for each side. Children are F: left B, right E; B: left A; E: left C; C: right D
- **F B A E C D**

</details>

**20.** Inorder is D B A C F E. Preorder is B D C A F E. Find the postorder.

<details><summary>Show the working</summary>

- The root is the first of the preorder: B
- In the inorder, left of B: D. Right of it: A C F E.
- Do the same for each side. Children are B: left D, right C; C: left A, right F; F: right E
- **D A E F C B**

</details>

### Building a heap

Places start at 0. The children of place i are 2i + 1 and 2i + 2. One-by-one insertion and build-heap can give different heaps.

**1.** Turn the array 72, 41, 96, 2, 9, 91 into a min-heap by build-heap (from the last parent to the root).

<details><summary>Show the working</summary>

- Fix from place 2: 72, 41, 91, 2, 9, 96
- Fix from place 1: 72, 2, 91, 41, 9, 96
- Fix from place 0: 2, 9, 91, 41, 72, 96
- **2, 9, 91, 41, 72, 96**

</details>

**2.** Insert 14, 65, 13, 53, 59, 1, 75 one by one into an empty max-heap. Write the final array.

<details><summary>Show the working</summary>

- Insert 14: 14
- Insert 65: 65, 14
- Insert 13: 65, 14, 13
- Insert 53: 65, 53, 13, 14
- Insert 59: 65, 59, 13, 14, 53
- Insert 1: 65, 59, 13, 14, 53, 1
- Insert 75: 75, 59, 65, 14, 53, 1, 13
- **75, 59, 65, 14, 53, 1, 13**

</details>

**3.** Turn the array 23, 51, 37, 11, 61, 12 into a min-heap by build-heap (from the last parent to the root).

<details><summary>Show the working</summary>

- Fix from place 2: 23, 51, 12, 11, 61, 37
- Fix from place 1: 23, 11, 12, 51, 61, 37
- Fix from place 0: 11, 23, 12, 51, 61, 37
- **11, 23, 12, 51, 61, 37**

</details>

**4.** Insert 64, 48, 55, 98, 49, 89 one by one into an empty max-heap. Write the final array.

<details><summary>Show the working</summary>

- Insert 64: 64
- Insert 48: 64, 48
- Insert 55: 64, 48, 55
- Insert 98: 98, 64, 55, 48
- Insert 49: 98, 64, 55, 48, 49
- Insert 89: 98, 64, 89, 48, 49, 55
- **98, 64, 89, 48, 49, 55**

</details>

**5.** Insert 51, 33, 41, 68, 95, 83 one by one into an empty min-heap. Write the final array.

<details><summary>Show the working</summary>

- Insert 51: 51
- Insert 33: 33, 51
- Insert 41: 33, 51, 41
- Insert 68: 33, 51, 41, 68
- Insert 95: 33, 51, 41, 68, 95
- Insert 83: 33, 51, 41, 68, 95, 83
- **33, 51, 41, 68, 95, 83**

</details>

**6.** Turn the array 50, 79, 53, 56, 76, 33, 22, 78 into a min-heap by build-heap (from the last parent to the root).

<details><summary>Show the working</summary>

- Fix from place 3: 50, 79, 53, 56, 76, 33, 22, 78
- Fix from place 2: 50, 79, 22, 56, 76, 33, 53, 78
- Fix from place 1: 50, 56, 22, 78, 76, 33, 53, 79
- Fix from place 0: 22, 56, 33, 78, 76, 50, 53, 79
- **22, 56, 33, 78, 76, 50, 53, 79**

</details>

**7.** Turn the array 58, 54, 8, 14, 95, 2, 23, 13 into a min-heap by build-heap (from the last parent to the root).

<details><summary>Show the working</summary>

- Fix from place 3: 58, 54, 8, 13, 95, 2, 23, 14
- Fix from place 2: 58, 54, 2, 13, 95, 8, 23, 14
- Fix from place 1: 58, 13, 2, 14, 95, 8, 23, 54
- Fix from place 0: 2, 13, 8, 14, 95, 58, 23, 54
- **2, 13, 8, 14, 95, 58, 23, 54**

</details>

**8.** Turn the array 69, 92, 97, 83, 2, 70 into a max-heap by build-heap (from the last parent to the root).

<details><summary>Show the working</summary>

- Fix from place 2: 69, 92, 97, 83, 2, 70
- Fix from place 1: 69, 92, 97, 83, 2, 70
- Fix from place 0: 97, 92, 70, 83, 2, 69
- **97, 92, 70, 83, 2, 69**

</details>

**9.** Turn the array 43, 59, 31, 57, 7, 66 into a min-heap by build-heap (from the last parent to the root).

<details><summary>Show the working</summary>

- Fix from place 2: 43, 59, 31, 57, 7, 66
- Fix from place 1: 43, 7, 31, 57, 59, 66
- Fix from place 0: 7, 43, 31, 57, 59, 66
- **7, 43, 31, 57, 59, 66**

</details>

**10.** Turn the array 94, 49, 62, 92, 87, 29, 67 into a min-heap by build-heap (from the last parent to the root).

<details><summary>Show the working</summary>

- Fix from place 2: 94, 49, 29, 92, 87, 62, 67
- Fix from place 1: 94, 49, 29, 92, 87, 62, 67
- Fix from place 0: 29, 49, 62, 92, 87, 94, 67
- **29, 49, 62, 92, 87, 94, 67**

</details>

**11.** Insert 24, 44, 5, 92, 93, 39, 75, 12 one by one into an empty min-heap. Write the final array.

<details><summary>Show the working</summary>

- Insert 24: 24
- Insert 44: 24, 44
- Insert 5: 5, 44, 24
- Insert 92: 5, 44, 24, 92
- Insert 93: 5, 44, 24, 92, 93
- Insert 39: 5, 44, 24, 92, 93, 39
- Insert 75: 5, 44, 24, 92, 93, 39, 75
- Insert 12: 5, 12, 24, 44, 93, 39, 75, 92
- **5, 12, 24, 44, 93, 39, 75, 92**

</details>

**12.** Turn the array 33, 47, 29, 60, 38, 75 into a min-heap by build-heap (from the last parent to the root).

<details><summary>Show the working</summary>

- Fix from place 2: 33, 47, 29, 60, 38, 75
- Fix from place 1: 33, 38, 29, 60, 47, 75
- Fix from place 0: 29, 38, 33, 60, 47, 75
- **29, 38, 33, 60, 47, 75**

</details>

**13.** Insert 43, 55, 6, 9, 25, 24, 10 one by one into an empty min-heap. Write the final array.

<details><summary>Show the working</summary>

- Insert 43: 43
- Insert 55: 43, 55
- Insert 6: 6, 55, 43
- Insert 9: 6, 9, 43, 55
- Insert 25: 6, 9, 43, 55, 25
- Insert 24: 6, 9, 24, 55, 25, 43
- Insert 10: 6, 9, 10, 55, 25, 43, 24
- **6, 9, 10, 55, 25, 43, 24**

</details>

**14.** Turn the array 96, 7, 53, 82, 54, 33, 74 into a max-heap by build-heap (from the last parent to the root).

<details><summary>Show the working</summary>

- Fix from place 2: 96, 7, 74, 82, 54, 33, 53
- Fix from place 1: 96, 82, 74, 7, 54, 33, 53
- Fix from place 0: 96, 82, 74, 7, 54, 33, 53
- **96, 82, 74, 7, 54, 33, 53**

</details>

**15.** Insert 88, 18, 63, 7, 68, 71, 37 one by one into an empty min-heap. Write the final array.

<details><summary>Show the working</summary>

- Insert 88: 88
- Insert 18: 18, 88
- Insert 63: 18, 88, 63
- Insert 7: 7, 18, 63, 88
- Insert 68: 7, 18, 63, 88, 68
- Insert 71: 7, 18, 63, 88, 68, 71
- Insert 37: 7, 18, 37, 88, 68, 71, 63
- **7, 18, 37, 88, 68, 71, 63**

</details>

**16.** Insert 74, 48, 98, 21, 97, 47 one by one into an empty max-heap. Write the final array.

<details><summary>Show the working</summary>

- Insert 74: 74
- Insert 48: 74, 48
- Insert 98: 98, 48, 74
- Insert 21: 98, 48, 74, 21
- Insert 97: 98, 97, 74, 21, 48
- Insert 47: 98, 97, 74, 21, 48, 47
- **98, 97, 74, 21, 48, 47**

</details>

**17.** Insert 6, 4, 14, 11, 57, 96, 34, 67 one by one into an empty min-heap. Write the final array.

<details><summary>Show the working</summary>

- Insert 6: 6
- Insert 4: 4, 6
- Insert 14: 4, 6, 14
- Insert 11: 4, 6, 14, 11
- Insert 57: 4, 6, 14, 11, 57
- Insert 96: 4, 6, 14, 11, 57, 96
- Insert 34: 4, 6, 14, 11, 57, 96, 34
- Insert 67: 4, 6, 14, 11, 57, 96, 34, 67
- **4, 6, 14, 11, 57, 96, 34, 67**

</details>

**18.** Insert 22, 43, 32, 14, 88, 10 one by one into an empty max-heap. Write the final array.

<details><summary>Show the working</summary>

- Insert 22: 22
- Insert 43: 43, 22
- Insert 32: 43, 22, 32
- Insert 14: 43, 22, 32, 14
- Insert 88: 88, 43, 32, 14, 22
- Insert 10: 88, 43, 32, 14, 22, 10
- **88, 43, 32, 14, 22, 10**

</details>

**19.** Turn the array 73, 19, 30, 37, 67, 77, 41, 71 into a max-heap by build-heap (from the last parent to the root).

<details><summary>Show the working</summary>

- Fix from place 3: 73, 19, 30, 71, 67, 77, 41, 37
- Fix from place 2: 73, 19, 77, 71, 67, 30, 41, 37
- Fix from place 1: 73, 71, 77, 37, 67, 30, 41, 19
- Fix from place 0: 77, 71, 73, 37, 67, 30, 41, 19
- **77, 71, 73, 37, 67, 30, 41, 19**

</details>

**20.** Insert 64, 20, 72, 95, 16, 32 one by one into an empty max-heap. Write the final array.

<details><summary>Show the working</summary>

- Insert 64: 64
- Insert 20: 64, 20
- Insert 72: 72, 20, 64
- Insert 95: 95, 72, 64, 20
- Insert 16: 95, 72, 64, 20, 16
- Insert 32: 95, 72, 64, 20, 16, 32
- **95, 72, 64, 20, 16, 32**

</details>

### Counting nodes, leaves and height

Height here is counted in edges. Some books count levels, so check the question.

**1.** A binary tree has 59 leaves. How many nodes have two children?

<details><summary>Show the working</summary>

- Nodes with two children = leaves − 1, in every binary tree.
- **58**

</details>

**2.** A full binary tree has 44 internal nodes (each with two children). How many nodes does it have in all?

<details><summary>Show the working</summary>

- Leaves = 44 + 1 = 45
- 2 × 44 + 1 = **89**

</details>

**3.** A complete 4-ary tree has 60 internal nodes, each with 4 children. How many leaves does it have?

<details><summary>Show the working</summary>

- All nodes = 4 × 60 + 1 = 241
- Leaves = 241 − 60 = **181**

</details>

**4.** What are the largest and smallest numbers of nodes in a binary tree of height 6 (in edges)?

<details><summary>Show the working</summary>

- Largest: 2⁷ − 1 = **127**
- Smallest: a single chain, **7**

</details>

**5.** What is the smallest number of nodes in an AVL tree of height 4 (in edges)?

<details><summary>Show the working</summary>

- N(h) = N(h − 1) + N(h − 2) + 1, with N(0) = 1 and N(1) = 2
- 1, 2, 4, 7, 12
- **12**

</details>

**6.** A full binary tree has 47 internal nodes (each with two children). How many nodes does it have in all?

<details><summary>Show the working</summary>

- Leaves = 47 + 1 = 48
- 2 × 47 + 1 = **95**

</details>

**7.** How many different binary search trees can hold 3 different keys?

<details><summary>Show the working</summary>

- Catalan number: C(6, 3) ÷ (3 + 1) = 20 ÷ 4
- **5**

</details>

**8.** A complete 3-ary tree has 56 internal nodes, each with 3 children. How many leaves does it have?

<details><summary>Show the working</summary>

- All nodes = 3 × 56 + 1 = 169
- Leaves = 169 − 56 = **113**

</details>

**9.** What is the smallest number of nodes in an AVL tree of height 1 (in edges)?

<details><summary>Show the working</summary>

- N(h) = N(h − 1) + N(h − 2) + 1, with N(0) = 1 and N(1) = 2
- 1, 2
- **2**

</details>

**10.** A full binary tree has 21 internal nodes (each with two children). How many nodes does it have in all?

<details><summary>Show the working</summary>

- Leaves = 21 + 1 = 22
- 2 × 21 + 1 = **43**

</details>

**11.** What is the smallest number of nodes in an AVL tree of height 8 (in edges)?

<details><summary>Show the working</summary>

- N(h) = N(h − 1) + N(h − 2) + 1, with N(0) = 1 and N(1) = 2
- 1, 2, 4, 7, 12, 20, 33, 54, 88
- **88**

</details>

**12.** What is the smallest height (in edges) of a binary tree with 6 nodes?

<details><summary>Show the working</summary>

- ⌊log₂ 6⌋
- **2**

</details>

**13.** A complete 2-ary tree has 20 internal nodes, each with 2 children. How many leaves does it have?

<details><summary>Show the working</summary>

- All nodes = 2 × 20 + 1 = 41
- Leaves = 41 − 20 = **21**

</details>

**14.** What is the smallest number of nodes in an AVL tree of height 7 (in edges)?

<details><summary>Show the working</summary>

- N(h) = N(h − 1) + N(h − 2) + 1, with N(0) = 1 and N(1) = 2
- 1, 2, 4, 7, 12, 20, 33, 54
- **54**

</details>

**15.** A full binary tree has 27 internal nodes (each with two children). How many nodes does it have in all?

<details><summary>Show the working</summary>

- Leaves = 27 + 1 = 28
- 2 × 27 + 1 = **55**

</details>

**16.** What is the smallest height (in edges) of a binary tree with 57 nodes?

<details><summary>Show the working</summary>

- ⌊log₂ 57⌋
- **5**

</details>

**17.** A binary tree has 15 leaves. How many nodes have two children?

<details><summary>Show the working</summary>

- Nodes with two children = leaves − 1, in every binary tree.
- **14**

</details>

**18.** A binary tree has 37 leaves. How many nodes have two children?

<details><summary>Show the working</summary>

- Nodes with two children = leaves − 1, in every binary tree.
- **36**

</details>

**19.** What is the smallest height (in edges) of a binary tree with 5 nodes?

<details><summary>Show the working</summary>

- ⌊log₂ 5⌋
- **2**

</details>

**20.** A full binary tree has 4 internal nodes (each with two children). How many nodes does it have in all?

<details><summary>Show the working</summary>

- Leaves = 4 + 1 = 5
- 2 × 4 + 1 = **9**

</details>

## Remember

### Binary trees

**Start here.** A tree is a family chart with one ancestor at the top. In a binary tree each node has at most two children, and *left* and *right* are different places.

| Fact (height h counted in edges) | Value |
|---|---|
| Most nodes at level i (root = 0) | 2ⁱ |
| Most nodes in the tree | 2^(h + 1) − 1 |
| Fewest nodes | h + 1 |
| Height of a complete tree with n nodes | ⌊log₂ n⌋ |
| Leaves | nodes with two children + 1 |
| Null links | n + 1 |

**Why leaves = two-child nodes + 1?** A tree with n nodes has n − 1 edges. Edges are also n₁ + 2n₂, and n = n₀ + n₁ + n₂. Subtract to get n₀ = n₂ + 1.

**Full:** each node has 0 or 2 children. **Complete:** every level is filled except perhaps the last, which fills from the left. **Perfect:** all levels are full.

**Rebuild from traversals.** Preorder gives the root; inorder splits left and right. *Example:* preorder F B A D G, inorder A B D F G. The root is F, the left part is {A, B, D} with root B, and the right is G. Inorder is needed: preorder with postorder is unique only for *full* trees.

### Forests

A forest is a set of trees. Turn it into one binary tree by the rule **left = first child, right = next sibling**. The roots of the trees are treated as siblings. Preorder is the same in both forms.

### Threaded binary trees

**Start here.** n + 1 links are null. Use them to point to the next node in inorder, so you can walk the tree **without a stack or recursion**.

```mermaid
flowchart TD
  D((D)) --> B((B))
  D --> F((F))
  B --> A((A))
  B --> C((C))
  A -.->|thread| B
  C -.->|thread| D
```

A null right link becomes a *thread* to the inorder successor; in a two-way threaded tree a null left link points to the predecessor. One extra bit tells a thread from a real child.

### Binary search trees

**Start here.** Smaller keys go left and larger go right, at *every* node. Searching is like opening a dictionary in the middle.

**Delete a node**

1. Leaf: remove it.
2. One child: put the child in its place.
3. Two children: copy the **inorder successor** (smallest key on the right) and delete that node instead.

All operations take O(h). Inserting sorted keys makes a chain with h = n − 1. The number of BST shapes for n keys is the Catalan number: 1, 2, 5, 14, 42.

### AVL trees

**Start here.** An AVL tree repairs itself so that it never becomes a chain. The heights of the two sides of each node may differ by at most 1.

| Case | Where the new node went | Repair |
|---|---|---|
| LL | Left of left child | One right rotation |
| RR | Right of right child | One left rotation |
| LR | Right of left child | Left, then right |
| RL | Left of right child | Right, then left |

**Worked example.** Insert 10, 20, 30, 40, 50, 25.

- After 30: RR at 10, so 20 becomes the root.
- After 50: RR at 30, so 40 goes above 30 and 50.
- After 25: the root 20 is too heavy on the right, but 25 is on the *left* of 40. This is RL.

```mermaid
flowchart TD
  A((30)) --> B((20))
  A --> C((40))
  B --> D((10))
  B --> E((25))
  C ~~~ X[ ]
  C --> F((50))
  style X fill:none,stroke:none
```

- Fewest nodes for height h: N(h) = N(h − 1) + N(h − 2) + 1, giving 1, 2, 4, 7, 12, 20. So 7 is the least for height 3.
- Insertion needs **at most one** repair (single or double). Deletion may need O(log n).

**Red-black trees** are less strictly balanced (height ≤ 2 log₂(n + 1)), so they rotate less on updates. Java's `TreeMap` uses one.

### Heaps

**Start here.** A heap is a complete tree in which every parent is at least as large as its children (max-heap). Only the top is known; the rest is not sorted. It fits in an array with no pointers.

> Index from 1: parent of i is ⌊i/2⌋; children are 2i and 2i + 1.

**Worked example: build a max-heap** from 4, 10, 3, 5, 1. Start at the last parent, position 2: 10 ≥ 5 and 1, so it is fine. Position 1: 4 < 10, so swap; now 4 < 5, so swap again. Result: **10, 5, 3, 4, 1**.

```mermaid
flowchart TD
  A((10)) --> B((5))
  A --> C((3))
  B --> D((4))
  B --> E((1))
```

- **Bottom-up build is O(n)**, because most nodes are near the bottom and move little. Inserting one at a time is O(n log n).
- The leaves are at positions ⌊n/2⌋ + 1 to n. The smallest item of a max-heap is one of them.

### B-trees

**Start here.** A disk read is slow, and brings a whole block. So put many keys in one node: the tree becomes very flat and needs few reads.

A B-tree of **order m** (at most m children):

- each node has at most m − 1 keys;
- each node except the root has at least ⌈m/2⌉ − 1 keys;
- all leaves are on the same level.

**Worked example.** Order 3, so at most 2 keys. Insert 10, 20, 30, 40, 50.

- 10, 20 fill the root. 30 overflows it, so the middle key **20** moves up.
- 30, 40 share a leaf. 50 overflows it, so **40** moves up.

```mermaid
flowchart TD
  R["20 | 40"] --> A["10"]
  R --> B["30"]
  R --> C["50"]
```

A B-tree grows at the **root**, which is why the leaves stay level.

### B, B+ and B* compared

| | B-tree | B+ tree | B* tree |
|---|---|---|---|
| Records are in | All nodes | Leaves only | As in the B-tree |
| Keys repeated | No | Yes, inner keys are signposts | No |
| Leaves linked | No | **Yes** | No |
| Least filling | 1/2 | 1/2 | **2/3** |
| Range query | Moves up and down | One search, then along the leaves | As in the B-tree |

Databases prefer B+ trees: inner nodes hold only keys, so they have more branches and less height.

**Order from block size.** Block 512 bytes, key 8, block pointer 4. For an inner B+ node: 4p + 8(p − 1) ≤ 512, so p ≤ 520/12 = 43.3, giving **p = 43**.

**Trap.** "Order" has two meanings. Some books (CLRS) use *minimum degree t*: t − 1 to 2t − 1 keys. Read the definition in the question.

### Expert notes

- **Splay trees** store no balance data. They bring the used node to the root; O(log n) amortised.
- **Huffman trees** are explained in [graph theory](/content/paper-2/unit-01/06-graph-theory.md).
- **Tries** search in O(length of key), whatever the number of keys.

## Recall

**A binary tree has 15 leaves. How many nodes have two children?**

**14**.

---

**What is the least number of nodes in an AVL tree of height 4 (edges)?**

**12**.

---

**What is the most number of keys in a B-tree of order 4 and height 2 (root at 0)?**

**63**. 4³ − 1.

---

**Is 90, 60, 80, 20, 70 a max-heap?**

**No**. 70 at position 5 is under 60 at position 2.
