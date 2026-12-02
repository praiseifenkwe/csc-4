# 5 · Past Questions (only the 4 topics)

[← back to the guide](README.md)

Every question on **Logic, Sets, Predicates & Quantifiers and Graphs** from the CSC 413 papers you have:
**2013/14 · 2016/17 · 2017/18 · 2019/20 · 2021/22 · 2024/25 (page 2 only)**.
Questions on other topics (functions, relations, hashing/congruence, induction, Huffman, NP-completeness, finite state machines, counting) are **left out**. They're listed at the [bottom](#-left-out-other-topics).

Tag format: **[2019/20 Q1b]** = 2019/20 paper, question 1b. *(figure)* = there's a diagram in the PDF (`CSC 413 (Discrete Mathematics)/Past Questions/`).

**Contents:** [Logic](#1-logic) · [Sets](#2-sets) · [Predicates & Quantifiers](#3-predicates--quantifiers) · [Graphs](#4-graphs) · [What keeps coming back](#-what-keeps-coming-back)

---

## 1. Logic

**[2019/20 Q1c-ii]** Using the table of logical equivalences, demonstrate that **[¬p ∧ (p ∨ q)] → q** is a tautology. (4 marks)

**[2021/22 Q3b]** Determine whether each of these compound propositions is satisfiable. (4 marks)
- i. (p → q) ∧ (p → ¬q) ∧ (¬p → q) ∧ (¬p → ¬q)
- ii. (p ↔ q) ∧ (¬p ↔ q)

**[2021/22 Q1c]** Smartphone A has 256 MB RAM, 32 GB ROM and an 8 MP camera. Smartphone B has 288 MB RAM, 64 GB ROM and a 4 MP camera. Smartphone C has 128 MB RAM, 32 GB ROM and a 5 MP camera. Determine the truth value of each proposition: (1 mark each)
- i. Smartphone C has more ROM or a higher resolution camera than Smartphone B.
- ii. Smartphone B has more RAM, more ROM, and a higher resolution camera than Smartphone A.
- iii. If Smartphone B has more RAM and more ROM than Smartphone C, then it also has a higher resolution camera.
- iv. Smartphone A has more RAM than Smartphone B if and only if Smartphone B has more RAM than Smartphone A.

**[2021/22 Q1d]** When three professors are seated in a restaurant, the hostess asks them: "Does everyone want coffee?" The first professor says: "I do not know." The second professor then says: "I do not know." Finally, the third professor says: "No, not everyone wants coffee." The hostess comes back and gives coffee to the professors who want it. How did she figure out who wanted coffee? (2 marks)

---

## 2. Sets

**[2016/17 Q1–5]** *(True / False)* Let
A = {x | x is a real number and 0 < x < 1}, B = {x | x is a real number and x² + 1 = 0}, C = {x | x = 4m, m ∈ Z}, D = {0, 2, 4, 6, …}, E = {x | x ∈ Z and x² = 100}.
1. C ∩ E ⊈ (C ∪ E)
2. ∅ ⊆ (A ∩ B)
3. C ∩ D = D
4. C ∪ E ⊆ D
5. A ∩ D ⊆ A ∩ C

**[2016/17 Q13]** What is the cardinality of the set |{3, {1,2,3,4}, ∅}|? a. 2 b. 5 c. 4 d. 3

**[2016/17 Q14]** What is the power set of S? (i.e. how many elements) S = {2, 4, 9, 11, 17}. a. 5 b. 10 c. 16 d. 32

**[2021/22 Q3c]** Determine whether each statement is true or false. (5 marks)
- i. {0} ∈ {0}
- ii. {x} ⊆ {x}
- iii. {{∅}} ⊂ {∅, {∅}}
- iv. {x} ∈ {{x}}
- v. ∅ ∈ {0}

**[2016/17 SecB Q1b]** List the elements of the following sets if the universal set is U = {a, b, c, …, y, z}. Furthermore, identify which of the sets, if any, are equal. (10 marks)
- i. A = {x | x is a vowel}
- ii. B = {x | x is a letter in the word "little"}
- iii. C = {x | x precedes f in the alphabet}
- iv. D = {x | x is a letter in the word "title"}

**[2019/20 Q3a]** Explain with examples the following set terms: (6 marks) i. Union set ii. Intersection iii. Disjoint

**[2017/18 Q1b]** Show that **A ⊕ B = (A ∪ B) − (A ∩ B)**. (4 marks)

**[2021/22 Q4a]** Suppose the universal set is U = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}. Express each of these sets with bit strings, where the i-th bit is 1 if i is in the set and 0 otherwise. (3 marks)
- i. {3, 4, 5} ii. {1, 3, 6, 10} iii. {2, 3, 4, 7, 8, 9}

**[2016/17 SecB Q1a]** *(inclusion–exclusion)* Suppose that 109 of the 150 Computer Science students at Lake University take at least one of the following programming languages: Java, Python, C++. Suppose 45 study Java, 61 study Python, 53 study C++, 18 study Java and Python, 15 study Python and C++, and 23 study Java and C++.
- i. How many students study all three languages? Show how you got your answer. (5 marks)
- ii. How many students study only Python? Show how you got your answer. (5 marks)

**[2019/20 Q3c] = [2024/25 Q5a]** *(asked twice!)* Each student in a class of 40 plays at least one indoor game: Chess, Carrom and Scrabble. 18 play Chess, 20 play Scrabble and 27 play Carrom. 7 play Chess and Scrabble, 12 play Scrabble and Carrom, and 4 play Chess, Carrom and Scrabble. Find the number of students who play:
- i. Chess and Carrom. ii. Chess, Carrom but not Scrabble.

---

## 3. Predicates & Quantifiers

**[2016/17 Q18–21]** *(True / False)* Determine the truth value of each statement if the domain consists of all integers.
- 18. ∀n (n + 1 > n)
- 19. ∃n (2n = 3n)
- 20. ∃n (n = −n)
- 21. ∀n (3n ≤ 4n)

**[2024/25 Q5c]** Let A = {1, 2, …, 9, 10}. Consider each of the following sentences. If it is a statement, determine its truth value. If it is a propositional function, determine its truth set. (1 mark each)
- i. (∀x ∈ A)(∃y ∈ A)(x + y < 14)
- ii. (∀y ∈ A)(x + y < 14)
- iii. (∀x ∈ A)(∀y ∈ A)(x + y < 14)
- iv. (∃y ∈ A)(x + y < 14)

**[2019/20 Q3b]** Find the truth set of each of these predicates, where the domain is the set of integers. (6 marks)
- i. P(x): x³ ≥ 1 ii. Q(x): x² = 2 iii. R(x): x < x²
- iv. T(x): x² < 3 v. S(x): x² > x vi. K(x): 2x + 1 = 0

**[2017/18 Q1a]** Express each of these system specifications using predicates, quantifiers and logical connectives. (2 marks each)
- i. At least one mail message, among the nonempty set of messages, can be saved if there is a disk with more than 10 kilobytes of free space.
- ii. Whenever there is an active alert, all queued messages are transmitted.
- iii. The diagnostic monitor tracks the status of all systems except the main console.
- iv. Each participant on the conference call whom the host of the call did not put on a special list was billed.

**[2019/20 Q1b]** Express each of these statements using predicates and quantifiers. (2 marks each)
- i. A passenger on an airline qualifies as an elite flyer if the passenger flies more than 25,000 miles in a year or takes more than 25 flights during that year.
- ii. If a user is active, at least one network link will be available. *(this one is also on the lecture slides)*

**[2021/22 Q1b]** Express each of these system specifications using predicates, quantifiers and logical connectives. (2 marks each)
- i. A student must take at least 60 course hours, or at least 45 course hours and write a master's thesis, and receive a grade no lower than a B in all required courses, to receive a master's degree.
- ii. Video on demand can be delivered when there are at least 8 megabytes of memory available and the connection speed is at least 56 kilobits per second.
- iii. At least one router is functioning normally if the throughput is between 100 kbps and 500 kbps and the proxy server is not in diagnostic mode.
- iv. Each participant on the conference call whom the host of the call did not put on a special list was billed. *(same as 2017/18 Q1a-iv)*

**[2021/22 Q3a]** Let P(x), Q(x), R(x) and S(x) be the statements "x is a baby", "x is logical", "x is able to manage a crocodile" and "x is despised", respectively. Suppose the domain consists of all people. Express each statement using quantifiers, logical connectives and P(x), Q(x), R(x), S(x). (2 marks each)
- i. Nobody is despised who can manage a crocodile.
- ii. Illogical persons are despised.
- iii. Babies cannot manage crocodiles.

---

## 4. Graphs

### Definitions & types *(mostly multiple choice)*
**[2013/14 Q1]** A graph G is said to be ______ if every vertex in G is connected to every other vertex in G. a. Bipartite b. Irregular c. Complete d. Connected

**[2013/14 Q2]** The number of distinct simple graphs with up to three nodes is ______. a. 9 b. 7 c. 10 d. none of the above

**[2013/14 Q4]** A graph in which all nodes are of equal degree is known as ______. a. Multigraph b. Complete graph c. Non-regular graph d. Regular graph

**[2013/14 Q7]** *(figure: vertices A, B, C, D with edges e1–e5)* Edges e4 and e5 of the graph above are called ______. a. Double edges b. Looping edges c. Arc edges d. Multiple edges

**[2013/14 Q8]** *(figure: graph on vertices 1–7)* How many simple cycles are present in the graph above? a. 5 b. 6 c. 7 d. 8

**[2013/14 Q6]** The minimum number of edges in a connected cyclic graph on n vertices is ______. a. n−1 b. n c. n+1 d. none of the above

**[2013/14 Q9] = [2016/17 Q26]** Which of the following is true for an undirected graph G with n nodes and n−1 edges? a. G is a multigraph b. G is a complete graph c. G is connected d. G is a clique

**[2013/14 Q14]** All trees are graphs? a. True b. False c. I don't know d. None of the above

**[2013/14 Q15]** A binary tree is a special case of a rooted tree? a. True b. False c. I don't know d. None of the above

**[2013/14 Q17]** A graph or multigraph which can be drawn in the plane so that its edges do not cross is said to be ______. a. Connected b. Bipartite c. Planar d. Plane-oriented

**[2013/14 Q18]** A graph G is said to be ______ if its vertices V can be partitioned into two subsets M and N such that each edge of G connects a vertex of M to a vertex of N. a. Connected b. Bipartite c. Planar d. Plane-oriented

**[2013/14 Q19]** Let G be a connected graph. A vertex v in G is called a ______ if G − v is disconnected. a. Cross-over b. Bridge c. Cutpoint d. Join-point

**[2013/14 Q20]** Let G be a connected graph. An edge e of G is called a ______ if G − e is disconnected. a. Cross-over b. Bridge c. Cutpoint d. Join-point

**[2016/17 Q30]** The prerequisite relationships among required courses in the Computer Science major form a: a. binary tree b. linked list c. directed acyclic graph d. weighted graph e. spanning tree

**[2016/17 Q7]** Indicate which, if any, of the following four graphs G = (V, E, φ), |V| = 5, is **not connected**:
- a. φ = (1:{1,2}, 2:{1,2}, 3:{2,3}, 4:{3,4}, 5:{1,5}, 6:{1,5})
- b. φ = (b:{4,5}, a:{1,3}, e:{1,3}, d:{2,3}, c:{2,5}, f:{4,5})
- c. φ = (a:{1,2}, b:{2,3}, c:{1,2}, d:{1,3}, e:{2,3}, f:{4,5})
- d. φ = (b:{4,5}, f:{1,3}, e:{1,3}, d:{2,3}, c:{2,4}, a:{4,5})

**[2019/20 Q1a]** With the aid of diagram(s), differentiate between a **complete graph** and a **complete bipartite graph**. (4 marks)

### Degree
**[2013/14 Q3]** Consider the graph G where V(G) = {A, B, C, D} and E(G) = [{A,B}, {B,C}, {C,D}]. The degree of each vertex A, B, C, D respectively is ______. a. 1,2,3,2 b. 1,3,2,2 c. 1,2,2,1 d. 2,1,1,1

**[2016/17 Q27–29]** Consider the graph M where V(M) = {a, b, c, d}, represented by the matrix:
```
1 0 0 0
0 1 0 0
1 1 1 0
0 1 0 1
```
- 27. Which of the following represents the **in-degrees** of the vertices? a. 2,3,1,2 b. 1,1,3,2 c. 2,3,1,1 d. 1,1,3,1
- 28. The graph is: a. directed b. undirected c. planar d. none of the above
- 29. Which of the following represents the **out-degrees** of the vertices? a. 2,3,1,2 b. 1,1,3,2 c. 2,3,1,1 d. 1,1,3,1

**[2013/14 SecB Q2a]** *(same matrix as above)* Consider the graph M where V(M) = {a, b, c, d}, represented by that matrix.
- i. Is M a directed or an undirected graph? ii. Construct the graph of M. iii. List the in-degrees and out-degrees of all the vertices of M.

### Representation
**[2016/17 Q15]** Identifying all edges in an adjacency list takes: a. Θ(n²) b. O(m+n) c. Θ(m+n) d. O(n²)

**[2016/17 Q16]** Which representation is good for a sparse graph? a. Adjacency matrix b. Adjacency list c. None of these d. All of these

**[2016/17 Q17]** Identifying all edges in an adjacency matrix takes: a. O(n²+1) b. O(m+n) c. Θ(m+n) d. Θ(n²)

**[2013/14 Q16]** The adjacency matrix representation of an undirected graph is symmetric? a. True b. False c. I don't know d. None of the above

### Isomorphism
**[2017/18 Q1c]** *(figure: Graph A on a–h, Graph B on s–z, both drawn as a square inside a square)* Show whether graphs A and B are isomorphic or not. (8 marks)

**[2019/20 Q1c-i]** Explain two application areas of graph isomorphism. (2 marks)

**[2021/22 Q4c]** Explain, with the aid of a diagram, the concept of graph isomorphism. (2 marks)

### Colouring & scheduling
**[2013/14 SecB Q2b]** *(figure: a map with regions A–G)*
- i. Construct a graph for the map. ii. Construct the adjacency matrix of the graph. iii. Write a simple Java program using the Welch-Powell algorithm to determine the chromatic number of the graph.

**[2017/18 Q2a]** The following courses are offered by the department during first semester 2017–2018: MAT 201, MAT 116, MAT 203, MAT 207, CSC 101, CSC 102, CSC 201 and CSC 405. There are no students taking both MAT 201 and CSC 405, both MAT 116 and CSC 405, both MAT 207 and CSC 101, both MAT 207 and CSC 102, both MAT 201 and MAT 116, both MAT 201 and MAT 203, or both MAT 203 and MAT 207, but there are students in every other pair of courses.
- i. Represent the problem by means of a graph. (8 marks)
- ii. Schedule the final exams using the fewest number of different time slots. (6 marks)

**[2016/17 SecB Q2] ≈ [2019/20 Q2a]** *(asked twice!)* The distances between six stations are shown in the table below. Two stations cannot use the same channel when they are within 150 miles of each other.

| | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| **1** | — | 85 | 175 | 200 | 50 | 100 |
| **2** | 85 | — | 125 | 175 | 100 | 160 |
| **3** | 175 | 125 | — | 100 | 200 | 250 |
| **4** | 200 | 175 | 100 | — | 210 | 220 |
| **5** | 50 | 100 | 200 | 210 | — | 100 |
| **6** | 100 | 160 | 250 | 220 | 100 | — |

- 2016/17: a. Represent the problem by means of a graph (6) b. Construct the adjacency matrix of the graph (6) c. How many different channels are needed for the six stations? (2) List the stations and assign channels to each of them (3). Explain how you got your answer (3).
- 2019/20: i. Represent the problem by means of a graph (6) ii. How many different channels are needed? (2) iii. List the stations and assign channels to each (3) iv. Explain how you got your answer (3)

**[2021/22 Q1a]** A zoo wants to set up natural habitats in which to exhibit its animals. Unfortunately, some animals will eat some of the others when given the opportunity. How can a graph model and a colouring be used to determine the number of different habitats needed and the placement of the animals in these habitats? (6 marks)

### Spanning trees (Kruskal / MST)
**[2013/14 Q5]** The minimum number of spanning trees in a connected graph with n nodes is ______. a. n−1 b. n/2 c. 2 d. 1

**[2013/14 Q10]** *(figure: graph S on A–F with weights)* Using Kruskal's algorithm, what is the sum of the weights of the minimal spanning tree for graph S? a. 49 b. 50 c. 51 d. 52

**[2016/17 Q6]** A graph with V = {1, 2, 3, 4} is described by φ = (a:{1,2}, b:{1,2}, c:{1,4}, d:{2,3}, e:{3,4}, f:{3,4}), with edge weights λ = (a:3, b:2, c:1, d:2, e:4, f:2). How many minimum spanning trees does it have? a. 2 b. 3 c. 4 d. 5

**[2013/14 SecB Q3a]** The distances between eight cities are given in the table (Lagos, Sagamu, Ibadan, Ikorodu, Ijebu-Ode, Abeokuta, Benin, Epe; **the same table as In-Class Activity 2 on the slides**). Use Kruskal's algorithm to find a minimal spanning tree whose vertices are these cities. What is the total distance for the tree?

**[2016/17 SecB Q3b] ≈ [2021/22 Q4b]** *(asked twice; figure: the same weighted graph on vertices a–j)*
- i. Using Kruskal's algorithm, determine the minimum spanning tree of the graph. (9 marks)
- ii. What is the weight of the MST? (1–2 marks)

**[2019/20 Q2b]** Suppose that in constructing a minimal spanning tree a certain edge **must be included**. Give a modified Kruskal's algorithm for this case. (6 marks)

### Travelling salesman
**[2013/14 SecB Q3b]** *(figure: complete weighted graph G on A, B, C, D, E)* Apply the nearest-neighbour algorithm to G beginning at: i. Vertex A ii. Vertex B

---

## 📊 What keeps coming back
| Question type | Years |
|---|---|
| **Express specifications using predicates & quantifiers** | 2017/18, 2019/20, 2021/22 (every recent paper; Q1, compulsory) |
| **Kruskal / MST** | 2013/14, 2016/17, 2019/20, 2021/22 |
| **Graph colouring / scheduling** (stations, exams, zoo, map) | 2013/14, 2016/17, 2017/18, 2019/20, 2021/22 |
| **Inclusion–exclusion (3 sets)** | 2016/17, 2019/20, 2024/25 |
| **Quantifier truth values / truth sets** | 2016/17, 2019/20, 2024/25 |
| **Isomorphism** | 2017/18, 2019/20, 2021/22 |
| **Set membership / subset T/F** | 2016/17, 2021/22 |
| **Tautology / satisfiability** | 2019/20, 2021/22 |

> Since 2017/18 the format has been: **answer 4 questions, Q1 and Q2 compulsory**. Q1 always contains a predicates/quantifiers part.

---

## 🚫 Left out (other topics)
These were in the papers but are **not** Logic / Sets / Predicates / Graphs:
| Paper | Questions | Topic |
|---|---|---|
| 2013/14 | Q11; Q12–13; SecB Q1 | NP-hardness; finite state machines; binary tree traversal + Huffman |
| 2016/17 | Q8–10; Q11–12; Q22–25; SecB Q3a | functions (1-1, onto, bijection); relations; NP / decidability; bijections |
| 2017/18 | Q2b; Q3; Q4; Q5 | NP / NPC; relations, GCD, LCM, probability; counting; relations, modular arithmetic, primes |
| 2019/20 | Q1c (Huffman); Q4; Q5 | Huffman decoding; functions, recursion; congruence, hashing, relations |
| 2021/22 | Q2; Q5; Q6 | congruence, hashing, induction; relations, proofs; induction, onto / injective functions |
| 2024/25 | Q2; Q3; Q4; Q5b | hashing; induction, recursion, functions; relations; Huffman |
