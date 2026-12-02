# 5 · Past Questions + Worked Answers (only the 4 topics)

[← back to the guide](README.md)

Every question on **Logic, Sets, Predicates & Quantifiers and Graphs** from the CSC 413 papers:
**2013/14 · 2016/17 · 2017/18 · 2019/20 · 2021/22 · 2024/25 (page 2 only)**.
Tag: **[2019/20 Q1b]** = 2019/20 paper, question 1b. *(figure)* = a diagram in the PDF (`CSC 413 (Discrete Mathematics)/Past Questions/`).

**How to use this:** cover the answer, try it on paper, then **tap ✅ Answer** to check.
- **🅾 Objective** = multiple choice / true-false. Answer fast.
- **📝 Theory** = written / solving. **Show the working** exactly as in the answer.

**Contents:** [Logic](#1-logic) · [Sets](#2-sets) · [Predicates & Quantifiers](#3-predicates--quantifiers) · [Graphs](#4-graphs) · [What keeps coming back](#-what-keeps-coming-back) · [Left out](#-left-out-other-topics)

---

## 1. Logic

### 📝 [2019/20 Q1c-ii] Using the table of logical equivalences, demonstrate that [¬p ∧ (p ∨ q)] → q is a tautology. (4 marks)
<details><summary>✅ Answer</summary>

```
[¬p ∧ (p ∨ q)] → q
≡ [(¬p ∧ p) ∨ (¬p ∧ q)] → q     Distributive law
≡ [F ∨ (¬p ∧ q)] → q            Negation law
≡ (¬p ∧ q) → q                  Identity law
≡ ¬(¬p ∧ q) ∨ q                 p → q ≡ ¬p ∨ q
≡ (¬¬p ∨ ¬q) ∨ q                De Morgan's law
≡ (p ∨ ¬q) ∨ q                  Double negation
≡ p ∨ (¬q ∨ q)                  Associative law
≡ p ∨ T                         Negation law
≡ T                             Domination law
```
It's equivalent to T, so it's a **tautology**. ∎ (Write the law name on every line. That's where the marks are.)
</details>

### 📝 [2021/22 Q3b] Determine whether each compound proposition is satisfiable. (4 marks)
i. (p → q) ∧ (p → ¬q) ∧ (¬p → q) ∧ (¬p → ¬q)  ii. (p ↔ q) ∧ (¬p ↔ q)
<details><summary>✅ Answer</summary>

**i. Unsatisfiable.**
- (p → q) ∧ (p → ¬q) both true ⇒ p must be **F** (if p were T we'd need q and ¬q).
- (¬p → q) ∧ (¬p → ¬q) both true ⇒ ¬p must be **F**, i.e. p is **T**.
- p can't be both F and T, so no assignment makes it true. *(Or: check all 4 rows of the truth table, every row is F.)*

**ii. Unsatisfiable.**
- p ↔ q is true only when q has the **same** value as p.
- ¬p ↔ q is true only when q has the **opposite** value to p.
- Both can't hold at once, so it's false in every row.

| p | q | p↔q | ¬p↔q | (p↔q)∧(¬p↔q) |
|---|---|---|---|---|
| T | T | T | F | F |
| T | F | F | T | F |
| F | T | F | T | F |
| F | F | T | F | F |
</details>

### 📝 [2021/22 Q1c] Phones: A (256 MB RAM, 32 GB ROM, 8 MP), B (288 MB, 64 GB, 4 MP), C (128 MB, 32 GB, 5 MP). Determine the truth value of: (1 mark each)
i. C has more ROM or a higher resolution camera than B.
ii. B has more RAM, more ROM, and a higher resolution camera than A.
iii. If B has more RAM and more ROM than C, then it also has a higher resolution camera.
iv. A has more RAM than B if and only if B has more RAM than A.
<details><summary>✅ Answer</summary>

| | Working | Value |
|---|---|---|
| i | C ROM > B ROM: 32 > 64 **F**; C camera > B camera: 5 > 4 **T** → F ∨ T | **True** |
| ii | RAM 288 > 256 **T**; ROM 64 > 32 **T**; camera 4 > 8 **F** → T ∧ T ∧ F | **False** |
| iii | Hypothesis: RAM 288 > 128 **T** ∧ ROM 64 > 32 **T** = T. Conclusion: camera 4 > 5 **F** → T → F | **False** |
| iv | A > B RAM: 256 > 288 **F**; B > A RAM: **T** → F ↔ T | **False** |
</details>

### 📝 [2021/22 Q1d] Three professors are asked "Does everyone want coffee?" P1: "I do not know." P2: "I do not know." P3: "No, not everyone wants coffee." The hostess then gives coffee to the right professors. How did she figure it out? (2 marks)
<details><summary>✅ Answer</summary>

- If P1 did **not** want coffee, P1 would already know the answer is "No". P1 said "I don't know", so **P1 wants coffee**.
- Same reasoning: **P2 wants coffee**.
- P3 now knows P1 and P2 want coffee. If P3 also wanted it, P3 would answer "Yes". P3 said "No", so **P3 doesn't want coffee**.
- **She serves P1 and P2 only.**
</details>

---

## 2. Sets

### 🅾 [2016/17 Q1–5] True or False?
A = {x | x real, 0 < x < 1}, B = {x | x real, x² + 1 = 0}, C = {x | x = 4m, m ∈ Z}, D = {0, 2, 4, 6, …}, E = {x | x ∈ Z, x² = 100}
1. C ∩ E ⊈ (C ∪ E) 2. ∅ ⊆ (A ∩ B) 3. C ∩ D = D 4. C ∪ E ⊆ D 5. A ∩ D ⊆ A ∩ C
<details><summary>✅ Answer</summary>

First work out the sets: B = **∅** (no real x has x² = −1) · C = {…, −8, −4, 0, 4, 8, …} · E = **{−10, 10}** · A has **no integers**.
| # | Working | Answer |
|---|---|---|
| 1 | 10 isn't a multiple of 4, so C ∩ E = ∅, and ∅ ⊆ every set. So "⊈" is wrong | **F** |
| 2 | ∅ is a subset of every set | **T** |
| 3 | C ∩ D = {0, 4, 8, …} ≠ D (2 ∈ D but 2 ∉ C) | **F** |
| 4 | −4 ∈ C but −4 ∉ D (and −10 ∈ E too) | **F** |
| 5 | A ∩ D = ∅ (A has no integers), and ∅ ⊆ anything | **T** |
</details>

### 🅾 [2016/17 Q13] |{3, {1,2,3,4}, ∅}| = ? a. 2 b. 5 c. 4 d. 3
<details><summary>✅ Answer</summary>

**d. 3**. The elements are 3, the set {1,2,3,4}, and ∅.
</details>

### 🅾 [2016/17 Q14] S = {2, 4, 9, 11, 17}. How many elements are in its power set? a. 5 b. 10 c. 16 d. 32
<details><summary>✅ Answer</summary>

**d. 32**: |P(S)| = 2⁵ = 32
</details>

### 🅾 [2021/22 Q3c] True or False? (5 marks) i. {0} ∈ {0} ii. {x} ⊆ {x} iii. {{∅}} ⊂ {∅, {∅}} iv. {x} ∈ {{x}} v. ∅ ∈ {0}
<details><summary>✅ Answer</summary>

| | Answer | Why |
|---|---|---|
| i | **F** | the only element of {0} is 0, not {0} |
| ii | **T** | every set is a subset of itself |
| iii | **T** | its only element {∅} IS in {∅, {∅}}, and the sets aren't equal, so it's a proper subset |
| iv | **T** | {x} is the element of {{x}} |
| v | **F** | the only element of {0} is 0, and ∅ ≠ 0 |

> **∈** asks "is it one of the elements?" **⊆** asks "is every element of the left also on the right?"
</details>

### 📝 [2016/17 SecB Q1b] U = {a, …, z}. List the elements and say which sets are equal. (10 marks)
A = {x | x is a vowel} · B = {x | x is a letter in "little"} · C = {x | x precedes f in the alphabet} · D = {x | x is a letter in "title"}
<details><summary>✅ Answer</summary>

- A = {a, e, i, o, u}
- B = {l, i, t, e} (repeats count once)
- C = {a, b, c, d, e}
- D = {t, i, l, e}
- **B = D** (same elements, and order doesn't matter). No other pair is equal.
</details>

### 📝 [2019/20 Q3a] Explain with examples: i. Union ii. Intersection iii. Disjoint (6 marks)
<details><summary>✅ Answer</summary>

Let A = {1, 4, 5}, B = {6, 9, 10}, C = {1, 2}.
- **Union:** A ∪ B = {x | x ∈ A or x ∈ B}, the elements in **either** set. A ∪ C = {1, 2, 4, 5}.
- **Intersection:** A ∩ B = {x | x ∈ A and x ∈ B}, the elements in **both**. A ∩ C = {1}.
- **Disjoint:** A and B are disjoint if A ∩ B = ∅ (nothing in common). A and B above: A ∩ B = ∅, so they're disjoint.
(Draw a quick Venn diagram for each: overlapping circles shaded for ∪ and ∩, separate circles for disjoint.)
</details>

### 📝 [2017/18 Q1b] Show that A ⊕ B = (A ∪ B) − (A ∩ B). (4 marks)
<details><summary>✅ Answer</summary>

**Method 1: membership (logic).**
```
x ∈ A ⊕ B  ⇔ (x ∈ A ∧ x ∉ B) ∨ (x ∈ B ∧ x ∉ A)        def. of ⊕ (in exactly one)
           ⇔ (x ∈ A ∨ x ∈ B) ∧ ¬(x ∈ A ∧ x ∈ B)       in exactly one = in at least one AND not in both
           ⇔ x ∈ (A ∪ B) ∧ x ∉ (A ∩ B)                def. of ∪ and ∩
           ⇔ x ∈ (A ∪ B) − (A ∩ B)                     def. of difference   ∎
```
**Method 2: set identities** (like the handwritten solution):
```
A ⊕ B = (A − B) ∪ (B − A)
      = (A ∩ B̄) ∪ (B ∩ Ā)
      = [(A ∩ B̄) ∪ B] ∩ [(A ∩ B̄) ∪ Ā]                         Distributive
      = [(A ∪ B) ∩ (B̄ ∪ B)] ∩ [(A ∪ Ā) ∩ (B̄ ∪ Ā)]             Distributive
      = [(A ∪ B) ∩ U] ∩ [U ∩ (Ā ∪ B̄)]                         Complement
      = (A ∪ B) ∩ (Ā ∪ B̄)                                     Identity
      = (A ∪ B) ∩ complement(A ∩ B)                           De Morgan
      = (A ∪ B) − (A ∩ B)                                     X ∩ Ȳ = X − Y   ∎
```
</details>

### 📝 [2021/22 Q4a] U = {1, …, 10}. Write as bit strings: i. {3, 4, 5} ii. {1, 3, 6, 10} iii. {2, 3, 4, 7, 8, 9} (3 marks)
<details><summary>✅ Answer</summary>

Position i = 1 if i is in the set (positions 1 to 10):
- i. **00 1110 0000** → 0011100000
- ii. **10 1001 0001** → 1010010001
- iii. **01 1100 1110** → 0111001110
</details>

### 📝 [2016/17 SecB Q1a] 109 of 150 students take at least one of Java, Python, C++. Java 45, Python 61, C++ 53, Java & Python 18, Python & C++ 15, Java & C++ 23. i. How many study all three? ii. How many study only Python? (10 marks)
<details><summary>✅ Answer</summary>

**i.** |J ∪ P ∪ C| = |J| + |P| + |C| − |J∩P| − |P∩C| − |J∩C| + |J∩P∩C|
109 = 45 + 61 + 53 − 18 − 15 − 23 + x
109 = 103 + x → **x = 6 study all three**

**ii.** Only Python = |P| − (only J∩P) − (only P∩C) − (all three)
= 61 − (18 − 6) − (15 − 6) − 6 = 61 − 12 − 9 − 6 = **34**
(Draw the 3-circle Venn diagram, fill 6 in the middle, then 12 and 9 in the pair regions.)
</details>

### 📝 [2019/20 Q3c] = [2024/25 Q5a] Class of 40, each plays at least one of Chess (18), Scrabble (20), Carrom (27). Chess & Scrabble 7, Scrabble & Carrom 12, all three 4. How many play i. Chess and Carrom? ii. Chess and Carrom but not Scrabble?
<details><summary>✅ Answer</summary>

Let x = |Chess ∩ Carrom|.
**i.** 40 = 18 + 20 + 27 − 7 − 12 − x + 4
40 = 50 − x → **x = 10 play Chess and Carrom**

**ii.** Chess and Carrom but not Scrabble = |Ch ∩ Ca| − |all three| = 10 − 4 = **6**
</details>

---

## 3. Predicates & Quantifiers

### 🅾 [2016/17 Q18–21] Domain = all integers. True or False? 18. ∀n (n + 1 > n) 19. ∃n (2n = 3n) 20. ∃n (n = −n) 21. ∀n (3n ≤ 4n)
<details><summary>✅ Answer</summary>

| # | Answer | Why |
|---|---|---|
| 18 | **T** | adding 1 always makes it bigger |
| 19 | **T** | n = 0 works (one example is enough for ∃) |
| 20 | **T** | n = 0 works |
| 21 | **F** | counterexample n = −1: −3 ≤ −4 is false |
</details>

### 📝 [2024/25 Q5c] A = {1, …, 10}. If it's a statement give its truth value; if it's a propositional function give its truth set.
i. (∀x∈A)(∃y∈A)(x + y < 14) ii. (∀y∈A)(x + y < 14) iii. (∀x∈A)(∀y∈A)(x + y < 14) iv. (∃y∈A)(x + y < 14)
<details><summary>✅ Answer</summary>

| | Type | Answer | Working |
|---|---|---|---|
| i | statement | **True** | for any x, pick y = 1: x + 1 ≤ 11 < 14 |
| ii | propositional function of x (x is free) | truth set **{1, 2, 3}** | need x + y < 14 for ALL y, including y = 10 → x + 10 < 14 → x < 4 |
| iii | statement | **False** | counterexample x = y = 10: 20 < 14 is false |
| iv | propositional function of x | truth set **{1, …, 10} = A** | need SOME y: take y = 1 → x + 1 < 14 → x < 13, true for every x in A |
</details>

### 📝 [2019/20 Q3b] Domain Z. Find the truth set: i. x³ ≥ 1 ii. x² = 2 iii. x < x² iv. x² < 3 v. x² > x vi. 2x + 1 = 0 (6 marks)
<details><summary>✅ Answer</summary>

| | Truth set | Why |
|---|---|---|
| i | **{1, 2, 3, …} = Z⁺** | x³ ≥ 1 ⇔ x ≥ 1 |
| ii | **∅** | x = ±√2, not an integer |
| iii | **Z − {0, 1}** | fails only for x = 0 (0 < 0) and x = 1 (1 < 1). Negatives work: −2 < 4 |
| iv | **{−1, 0, 1}** | x² ∈ {0, 1} |
| v | **Z − {0, 1}** | same inequality as iii |
| vi | **∅** | x = −½, not an integer |
</details>

> **⭐ Method for every "express using predicates and quantifiers" question:**
> ① State the **domain** ② **Define each predicate** in words ③ "every/all/each" → **∀ with →** · "some/at least one/there is" → **∃ with ∧** ④ Write the formula.
> Even if your formula is slightly off, the definitions earn marks.

### 📝 [2017/18 Q1a] Express using predicates, quantifiers and logical connectives: (2 marks each)
i. At least one mail message, among the nonempty set of messages, can be saved if there is a disk with more than 10 kilobytes of free space.
ii. Whenever there is an active alert, all queued messages are transmitted.
iii. The diagnostic monitor tracks the status of all systems except the main console.
iv. Each participant on the conference call whom the host of the call did not put on a special list was billed.
<details><summary>✅ Answer</summary>

**i.** D(x, y): "disk x has more than y kilobytes of free space"; S(m): "mail message m can be saved".
**∃x D(x, 10) → ∃m S(m)**

**ii.** A(x): "alert x is active"; Q(m): "message m is queued"; T(m): "message m is transmitted".
**∃x A(x) → ∀m (Q(m) → T(m))**

**iii.** Domain: all systems. T(x): "the diagnostic monitor tracks the status of system x".
**∀x (x ≠ main console → T(x))**

**iv.** Domain: participants on the call. L(x): "the host put x on the special list"; B(x): "x was billed".
**∀x (¬L(x) → B(x))**
</details>

### 📝 [2019/20 Q1b] Express using predicates and quantifiers: (2 marks each)
i. A passenger on an airline qualifies as an elite flyer if the passenger flies more than 25,000 miles in a year or takes more than 25 flights during that year.
ii. If a user is active, at least one network link will be available.
<details><summary>✅ Answer</summary>

**i.** Domain: passengers. M(x, y): "x flies more than y miles in a year"; F(x, y): "x takes more than y flights in a year"; E(x): "x qualifies as an elite flyer".
**∀x ((M(x, 25000) ∨ F(x, 25)) → E(x))**

**ii.** A(u): "user u is active"; L(n): "network link n is available".
**∃u A(u) → ∃n L(n)**
</details>

### 📝 [2021/22 Q1b] Express using predicates, quantifiers and logical connectives: (2 marks each)
i. A student must take at least 60 course hours, or at least 45 course hours and write a master's thesis, and receive a grade no lower than a B in all required courses, to receive a master's degree.
ii. Video on demand can be delivered when there are at least 8 megabytes of memory available and the connection speed is at least 56 kilobits per second.
iii. At least one router is functioning normally if the throughput is between 100 kbps and 500 kbps and the proxy server is not in diagnostic mode.
iv. Each participant on the conference call whom the host did not put on a special list was billed.
<details><summary>✅ Answer</summary>

**i.** Domain: students. H(x, n): "x has taken at least n course hours"; T(x): "x wrote a master's thesis"; G(x): "x got at least a B in all required courses"; M(x): "x receives a master's degree".
"must … to receive" means these are **necessary** conditions, so M(x) is on the LEFT:
**∀x (M(x) → ((H(x, 60) ∨ (H(x, 45) ∧ T(x))) ∧ G(x)))**

**ii.** M(y): "at least y MB of memory is available"; S(y): "connection speed is at least y kbps"; V: "video on demand can be delivered".
"when" = "if": **(M(8) ∧ S(56)) → V**

**iii.** N(r): "router r is functioning normally"; T(y): "throughput is y kbps"; D(p): "proxy p is in diagnostic mode".
**(∃y (T(y) ∧ 100 ≤ y ≤ 500) ∧ ¬D(proxy)) → ∃r N(r)**

**iv.** Same as 2017/18 iv: **∀x (¬L(x) → B(x))** (domain: participants on the call).
</details>

### 📝 [2021/22 Q3a] P(x): "x is a baby", Q(x): "x is logical", R(x): "x is able to manage a crocodile", S(x): "x is despised". Domain: all people. Express: (2 marks each)
i. Nobody is despised who can manage a crocodile. ii. Illogical persons are despised. iii. Babies cannot manage crocodiles.
<details><summary>✅ Answer</summary>

- **i.** ∀x (R(x) → ¬S(x)) *(equivalently ¬∃x (R(x) ∧ S(x)))*
- **ii.** ∀x (¬Q(x) → S(x))
- **iii.** ∀x (P(x) → ¬R(x))
</details>

---

## 4. Graphs

### 🅾 Objectives: definitions & types
| Q | Question | ✅ Answer |
|---|---|---|
| [2013/14 Q1] | ___ if every vertex is connected to every other vertex | **c. Complete** |
| [2013/14 Q2] | Number of distinct simple graphs with up to three nodes | **b. 7** (1 + 2 + 4 non-isomorphic) |
| [2013/14 Q4] | All nodes have equal degree | **d. Regular graph** |
| [2013/14 Q6] | Minimum edges in a connected **cyclic** graph on n vertices | **b. n** (the cycle Cₙ) |
| [2013/14 Q7] | *(figure: e4 and e5 both join C and D)* e4 and e5 are called | **d. Multiple edges** (parallel edges) |
| [2013/14 Q8] | *(figure)* Number of simple cycles | **c. 7** (see below) |
| [2013/14 Q9] = [2016/17 Q26] | Undirected G with n nodes, n − 1 edges | **c. G is connected** (the expected answer: n − 1 edges is the tree count) |
| [2013/14 Q14] | All trees are graphs? | **a. True** |
| [2013/14 Q15] | A binary tree is a special case of a rooted tree? | **a. True** |
| [2013/14 Q16] | Adjacency matrix of an undirected graph is symmetric? | **a. True** |
| [2013/14 Q17] | Can be drawn with no edges crossing | **c. Planar** |
| [2013/14 Q18] | V splits into M and N, every edge goes M–N | **b. Bipartite** |
| [2013/14 Q19] | Vertex v where G − v is disconnected | **c. Cutpoint** (cut vertex) |
| [2013/14 Q20] | Edge e where G − e is disconnected | **b. Bridge** |
| [2016/17 Q30] | Course prerequisites form a | **c. Directed acyclic graph** |
| [2016/17 Q15] | Identifying all edges in an adjacency **list** takes | **c. Θ(m + n)** |
| [2016/17 Q16] | Good for a **sparse** graph | **b. Adjacency list** |
| [2016/17 Q17] | Identifying all edges in an adjacency **matrix** takes | **d. Θ(n²)** |
| [2013/14 Q5] | Minimum number of spanning trees in a connected graph | **d. 1** |
| [2013/14 Q3] | V = {A,B,C,D}, E = {AB, BC, CD}: degrees of A, B, C, D | **c. 1, 2, 2, 1** |

<details><summary>✅ Working for [2013/14 Q8] (7 simple cycles)</summary>

Edges: 1-2, 1-3, 2-3, 2-4, 2-5, 3-5, 3-7, 3-8, 7-8, 4-5, 5-6.
Cycles: **1-2-3**, **2-3-5**, **2-4-5**, **3-7-8**, **1-2-5-3**, **2-3-5-4** (2-3-5-4-2), **1-2-4-5-3** (1-2-4-5-3-1). Total = **7**.
(Vertex 6 hangs off 5, so it's in no cycle.)
</details>

### 🅾 [2016/17 Q7] Which graph G = (V, E, φ), |V| = 5, is NOT connected?
a. {1,2},{1,2},{2,3},{3,4},{1,5},{1,5} · b. {4,5},{1,3},{1,3},{2,3},{2,5},{4,5} · c. {1,2},{2,3},{1,2},{1,3},{2,3},{4,5} · d. {4,5},{1,3},{1,3},{2,3},{2,4},{4,5}
<details><summary>✅ Answer</summary>

**c.** Its edges only join 1, 2, 3 among themselves, plus 4–5. There's no edge between {1,2,3} and {4,5}, so it's 2 pieces.
(a: 5–1–2–3–4 ✓ connected · b: 1–3–2–5–4 ✓ · d: 1–3–2–4–5 ✓)
</details>

### 🅾 [2016/17 Q6] V = {1,2,3,4}, edges a{1,2}=3, b{1,2}=2, c{1,4}=1, d{2,3}=2, e{3,4}=4, f{3,4}=2. How many minimum spanning trees? a. 2 b. 3 c. 4 d. 5
<details><summary>✅ Answer</summary>

**b. 3.** A spanning tree needs 3 edges. Cheapest: c (1) plus two of the weight-2 edges b, d, f.
- b + d + c: 1–2–3, 1–4 ✓ · b + f + c: 1–2, 3–4, 1–4 ✓ · d + f + c: 2–3–4–1 ✓
- All three of b, d, f with c would make a cycle. So there are **3 MSTs**, each of weight **5**.
</details>

### 🅾 [2016/17 Q27–29] + 📝 [2013/14 SecB Q2a] Graph M on {a, b, c, d}, matrix (rows = from, columns = to):
```
    a b c d
a [ 1 0 0 0 ]
b [ 0 1 0 0 ]
c [ 1 1 1 0 ]
d [ 0 1 0 1 ]
```
<details><summary>✅ Answer</summary>

- **Directed** (Q28 **a**): the matrix is **not symmetric** (e.g. c→a is there but a→c isn't).
- Edges: a→a, b→b, c→c, d→d (**loops**), c→a, c→b, d→b
- **In-degrees = column sums:** a 2, b 3, c 1, d 1 → **2, 3, 1, 1** (Q27 **c**)
- **Out-degrees = row sums:** a 1, b 1, c 3, d 2 → **1, 1, 3, 2** (Q29 **b**)
- Check: Σ in = Σ out = 7 = number of edges ✓
- *Construct the graph:* draw 4 dots a, b, c, d, a loop on each, and arrows c→a, c→b, d→b.
</details>

### 📝 [2019/20 Q1a] With diagram(s), differentiate between a complete graph and a complete bipartite graph. (4 marks)
<details><summary>✅ Answer</summary>

- **Complete graph Kₙ:** a simple graph where **every pair of distinct vertices** is joined by exactly one edge. Edges = n(n−1)/2.
  Diagram: **K₄**, 4 dots with all 6 lines (a square plus both diagonals).
- **Complete bipartite graph Kₘ,ₙ:** the vertices split into two sets V₁ (m vertices) and V₂ (n vertices); **every vertex in V₁ is joined to every vertex in V₂**, and **no edges inside** V₁ or V₂. Edges = m·n.
  Diagram: **K₂,₃**, 2 dots on top, 3 below, each top dot joined to all 3 bottom dots (6 edges).
- **Key difference:** in Kₙ, ALL pairs are adjacent. In Kₘ,ₙ only pairs from **different** sides are adjacent.
</details>

### 📝 [2017/18 Q1c] *(figure)* Are graphs A and B isomorphic? (8 marks)
Graph A: outer square a–b–c–d, inner square e–f–g–h, plus b–f and d–h. Graph B: outer s–t–u–v, inner w–x–y–z, plus s–w and v–z.
<details><summary>✅ Answer</summary>

**Check the invariants first:**
- Both have **8 vertices** and **10 edges**.
- Both have **four vertices of degree 2** and **four of degree 3**. A: deg 2 = a, c, e, g; deg 3 = b, d, f, h. B: deg 2 = t, u, x, y; deg 3 = s, v, w, z.

All of these agree, so they *might* be isomorphic. **But they are NOT isomorphic:**
- In A, the degree-2 vertex **a** is adjacent only to **b and d**, which both have degree 3. In fact **no two degree-2 vertices in A are adjacent**.
- In B, every degree-2 vertex **is adjacent to another degree-2 vertex** (t–u and x–y).
- An isomorphism must send a to a degree-2 vertex of B (t, u, x or y) and preserve adjacency. Each of those has a degree-2 neighbour, but a doesn't. So **no isomorphism exists.** ∎
</details>

### 📝 [2019/20 Q1c-i] Explain two application areas of graph isomorphism. (2 marks)
<details><summary>✅ Answer</summary>

Any two of:
- **Chemistry:** identifying whether two molecular structures are the same compound.
- **Electronic circuit / chip design:** verifying that a chip layout produced by an automated tool matches the original schematic.
- **Intellectual property:** checking whether a chip from one vendor contains another vendor's design.
- **Bioinformatics** and **computer vision** (pattern matching).
</details>

### 📝 [2021/22 Q4c] Explain, with a diagram, the concept of graph isomorphism. (2 marks)
<details><summary>✅ Answer</summary>

Two graphs G₁ and G₂ are **isomorphic** if there's a **one-to-one and onto function f: V₁ → V₂** such that **u and v are adjacent in G₁ ⇔ f(u) and f(v) are adjacent in G₂**. They have the same structure but are drawn or labelled differently.
Diagram: G₁ = square a–b–c–d–a. G₂ = vertices 1, 2, 3, 4 with edges 1–3, 3–2, 2–4, 4–1 (a "bow-tie" drawing). f: a→1, b→3, c→2, d→4 maps every edge to an edge, so G₁ ≅ G₂.
</details>

### 📝 [2013/14 SecB Q2b] *(figure: map with regions A–G)* i. Construct the graph ii. Construct the adjacency matrix iii. Write a simple Java program using Welch-Powell to find the chromatic number.
<details><summary>✅ Answer</summary>

**i.** Regions = vertices, shared border = edge. From the map: **A–B, A–C, A–D, A–E, B–E, B–F, C–D, D–E, D–G, E–F, E–G** (11 edges).

**ii.**
```
    A B C D E F G
A [ 0 1 1 1 1 0 0 ]
B [ 1 0 0 0 1 1 0 ]
C [ 1 0 0 1 0 0 0 ]
D [ 1 0 1 0 1 0 1 ]
E [ 1 1 0 1 0 1 1 ]
F [ 0 1 0 0 1 0 0 ]
G [ 0 0 0 1 1 0 0 ]
```
**iii.** Welch-Powell by hand: degrees E 5, A 4, D 4, B 3, C 2, F 2, G 2.
- Colour 1: E, C · Colour 2: A, F, G · Colour 3: D, B → **chromatic number 3** (A–D–E is a triangle, so 3 is the minimum).

```java
import java.util.Arrays;

public class WelchPowell {
    public static void main(String[] args) {
        String[] name = {"A", "B", "C", "D", "E", "F", "G"};
        int[][] adj = {
            {0,1,1,1,1,0,0}, {1,0,0,0,1,1,0}, {1,0,0,1,0,0,0}, {1,0,1,0,1,0,1},
            {1,1,0,1,0,1,1}, {0,1,0,0,1,0,0}, {0,0,0,1,1,0,0}
        };
        int n = adj.length;
        int[] deg = new int[n];                          // Step 1: degrees
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) deg[i] += adj[i][j];
        Integer[] order = new Integer[n];                // Step 2: sort by decreasing degree
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> deg[b] - deg[a]);
        int[] colour = new int[n];                       // 0 = uncoloured
        int c = 0, coloured = 0;
        while (coloured < n) {                           // Step 3: one colour at a time
            c++;
            for (int v : order) {
                if (colour[v] != 0) continue;
                boolean ok = true;
                for (int u = 0; u < n; u++)
                    if (adj[v][u] == 1 && colour[u] == c) ok = false;
                if (ok) { colour[v] = c; coloured++; }
            }
        }
        for (int i = 0; i < n; i++) System.out.println(name[i] + " -> colour " + colour[i]);
        System.out.println("Chromatic number = " + c);
    }
}
```
*(Tested: prints "Chromatic number = 3".)*
</details>

### 📝 [2017/18 Q2a] Courses MAT 201, MAT 116, MAT 203, MAT 207, CSC 101, CSC 102, CSC 201, CSC 405. **No** common students for: MAT201–CSC405, MAT116–CSC405, MAT207–CSC101, MAT207–CSC102, MAT201–MAT116, MAT201–MAT203, MAT203–MAT207. Every other pair has common students. i. Represent as a graph (8) ii. Schedule exams in the fewest time slots (6)
<details><summary>✅ Answer</summary>

**i.** Vertices = the 8 courses. **Edge = the two courses share students** (so their exams can't be at the same time). That's every pair except the 7 listed: 28 − 7 = **21 edges**.

**ii.** Colour the graph; each colour = one time slot.
| Slot | Exams |
|---|---|
| 1 | MAT 201, MAT 116, CSC 405 |
| 2 | MAT 203, MAT 207 |
| 3 | CSC 101 |
| 4 | CSC 102 |
| 5 | CSC 201 |

**Minimum = 5 slots.** MAT 116, MAT 203, CSC 101, CSC 102 and CSC 201 **all share students with each other** (none of those pairs is on the "no students" list). That's a K₅, which needs 5 colours.
Check slot 1: MAT201–MAT116, MAT201–CSC405, MAT116–CSC405 are all "no common students" ✓. Slot 2: MAT203–MAT207 ✓.
</details>

### 📝 [2016/17 SecB Q2] ≈ [2019/20 Q2a] Six stations; two can't share a channel if within 150 miles. *(distance table)* Represent as a graph, give the adjacency matrix, find how many channels are needed, assign them, and explain.

| | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| **1** | — | 85 | 175 | 200 | 50 | 100 |
| **2** | 85 | — | 125 | 175 | 100 | 160 |
| **3** | 175 | 125 | — | 100 | 200 | 250 |
| **4** | 200 | 175 | 100 | — | 210 | 220 |
| **5** | 50 | 100 | 200 | 210 | — | 100 |
| **6** | 100 | 160 | 250 | 220 | 100 | — |
<details><summary>✅ Answer</summary>

**Graph:** vertices = stations. **Edge = distance ≤ 150** (they would interfere):
**1–2 (85), 1–5 (50), 1–6 (100), 2–3 (125), 2–5 (100), 3–4 (100), 5–6 (100)**: 7 edges.

**Adjacency matrix:**
```
    1 2 3 4 5 6
1 [ 0 1 0 0 1 1 ]
2 [ 1 0 1 0 1 0 ]
3 [ 0 1 0 1 0 0 ]
4 [ 0 0 1 0 0 0 ]
5 [ 1 1 0 0 0 1 ]
6 [ 1 0 0 0 1 0 ]
```
**Welch-Powell:** degrees 1:3, 2:3, 5:3, 3:2, 6:2, 4:1 → order 1, 2, 5, 3, 6, 4
- Channel A: 1, then 3 (not adjacent to 1) → **{1, 3}**
- Channel B: 2, then 6, then 4 → **{2, 4, 6}**
- Channel C: **{5}**

**3 channels are needed.** Stations 1, 2, 5 are all within 150 miles of each other (a triangle), so they need 3 different channels. That means 3 is the minimum.
</details>

### 📝 [2021/22 Q1a] A zoo: some animals eat others. How can a graph model and colouring find the number of habitats needed and where to put the animals? (6 marks)
<details><summary>✅ Answer</summary>

1. **Model:** each **animal = a vertex**. Draw an **edge between two animals if one would eat the other** (they can't share a habitat).
2. **Colour** the graph so adjacent vertices get different colours (e.g. with Welch-Powell). Each **colour = one habitat**.
3. Animals with the same colour are never joined by an edge, so they can safely live together.
4. The **minimum number of habitats = the chromatic number χ(G)**. The **placement** = put each animal in the habitat of its colour.
</details>

### 🅾 [2013/14 Q10] *(figure: graph S)* Kruskal: sum of the MST weights? a. 49 b. 50 c. 51 d. 52
<details><summary>✅ Answer</summary>

Graph S has the same edges as the **slides' In-Class Activity 1**: BD 3, AE 4, DF 4, BF 5, CE 5, AC 7, AF 7, BE 7, BC 8.
Kruskal: BD 3 ✓, AE 4 ✓, DF 4 ✓, BF 5 ✗ (cycle), CE 5 ✓, AC 7 ✗ (cycle), AF 7 ✓ → **MST weight = 23**.
⚠ **None of the options is correct.** 50 is the sum of **all** the edges (3+4+4+5+5+7+7+7+8), not the MST. If this shows up again, check the options carefully.
</details>

### 📝 [2013/14 SecB Q3a] 8 cities (Lagos, Sagamu, Ibadan, Ikorodu, Ijebu-Ode, Abeokuta, Benin, Epe; the same table as the slides). Kruskal MST and total distance?
<details><summary>✅ Answer</summary>

Sort all distances and take the smallest that don't form a cycle, until 7 edges (n − 1):
| Edge | km | |
|---|---|---|
| Sagamu–Epe | 16 | ✅ |
| Lagos–Ikorodu | 30 | ✅ |
| Sagamu–Ibadan | 52 | ✅ |
| Ibadan–Epe | 59 | ❌ cycle |
| Lagos–Epe | 63 | ✅ |
| Ikorodu–Abeokuta | 63 | ✅ |
| Abeokuta–Benin | 66 | ✅ |
| Lagos–Sagamu 69, Lagos–Abeokuta 70 | | ❌ cycles |
| Ikorodu–Ijebu-Ode | 92 | ✅ (7th edge, stop) |

**Total = 16 + 30 + 52 + 63 + 63 + 66 + 92 = 382**
</details>

### 📝 [2016/17 SecB Q3b] ≈ [2021/22 Q4b] *(figure: graph on a–j)* i. Kruskal MST (9 marks) ii. Weight of the MST
Edges: ac 1, ad 2, bg 2, cd 2, ei 2, bd 3, fh 4, hi 4, ij 5, ab 6, ae 8, eh 8, gh 8, fi 9, ef 11, gi 14, dh 15, gj 19
<details><summary>✅ Answer</summary>

10 vertices, so the MST needs **9 edges**. Go through the edges smallest first:
| Edge | Weight | Decision |
|---|---|---|
| a–c | 1 | ✅ take |
| a–d | 2 | ✅ take |
| b–g | 2 | ✅ take |
| c–d | 2 | ❌ skip (a–c–d cycle) |
| e–i | 2 | ✅ take |
| b–d | 3 | ✅ take |
| f–h | 4 | ✅ take |
| h–i | 4 | ✅ take |
| i–j | 5 | ✅ take |
| a–b | 6 | ❌ skip (a–d–b cycle) |
| a–e | 8 | ✅ take: **9th edge, stop** |

**MST = {ac, ad, bg, ei, bd, fh, hi, ij, ae}**
**Weight = 1 + 2 + 2 + 2 + 3 + 4 + 4 + 5 + 8 = 31**
(The tie a–e 8 / e–h 8 / g–h 8 could give a different tree, but the **weight is always 31**.)
</details>

### 📝 [2019/20 Q2b] An MST must include a certain edge. Give a modified Kruskal's algorithm. (6 marks)
<details><summary>✅ Answer</summary>

```
procedure ModifiedKruskal(G: weighted connected graph with n vertices, e: required edge)
    T := {e}                                  // put the required edge in FIRST
    sort the remaining edges by increasing weight
    for each edge f in that order, while T has fewer than n − 1 edges:
        if adding f to T does not form a cycle:
            T := T ∪ {f}
    return T     // the minimum spanning tree that contains e
```
Start with the forced edge, then continue exactly as in normal Kruskal: cheapest edge first, skip anything that makes a cycle, stop at n − 1 edges.
</details>

### 📝 [2013/14 SecB Q3b] *(figure: complete graph on A–E; AB 100, BC 125, AC 200, AD 150, AE 175, BE 225, BD 250, CE 275, CD 300, DE 75)* Nearest-neighbour from i. A ii. B
<details><summary>✅ Answer</summary>

**i. Start at A:** A → B (100, the cheapest from A) → C (125) → E (275, cheaper than D 300) → D (75) → back to A (150)
Circuit **A-B-C-E-D-A**, weight = 100 + 125 + 275 + 75 + 150 = **725**

**ii. Start at B:** B → A (100) → D (150) → E (75) → C (275) → back to B (125)
Circuit **B-A-D-E-C-B**, weight = 100 + 150 + 75 + 275 + 125 = **725**

(Both give 725. By brute force, 725 is also the true minimum here.)
</details>

---

## 📊 What keeps coming back
| Question type | Years | Where to revise |
|---|---|---|
| **Express specifications using predicates & quantifiers** | 2017/18, 2019/20, 2021/22 (Q1, compulsory) | [Predicates §8](3-predicates-and-quantifiers.md#8-translating-english--logic-expressions) |
| **Kruskal / MST** | 2013/14, 2016/17, 2019/20, 2021/22 | [Graphs §13](4-graphs.md#13-spanning-trees--mst-kruskal--prim) |
| **Colouring / scheduling** (stations, exams, zoo, map) | every year | [Graphs §10](4-graphs.md#10-graph-colouring) |
| **Inclusion–exclusion (3 sets)** | 2016/17, 2019/20, 2024/25 | [Sets §8](2-sets.md#8-set-operations) |
| **Quantifier truth values / truth sets** | 2016/17, 2019/20, 2024/25 | [Predicates](3-predicates-and-quantifiers.md) |
| **Isomorphism** | 2017/18, 2019/20, 2021/22 | [Graphs §9](4-graphs.md#9-isomorphism) |
| **∈ vs ⊆, set T/F** | 2016/17, 2021/22 | [Sets §4](2-sets.md#4-subsets-and-the-empty-set) |
| **Tautology / satisfiability** | 2019/20, 2021/22 | [Logic §8–9](1-logic.md#8-proving-with-the-laws) |

> Since 2017/18: **answer 4 questions, Q1 and Q2 compulsory**. Q1 always has a predicates/quantifiers part.

---

## 🚫 Left out (other topics)
| Paper | Questions | Topic |
|---|---|---|
| 2013/14 | Q11; Q12–13; SecB Q1 | NP-hardness; finite state machines; tree traversal + Huffman |
| 2016/17 | Q8–12; Q22–25; SecB Q3a | functions, relations; NP / decidability; bijections |
| 2017/18 | Q2b; Q3; Q4; Q5 | NP; relations, GCD/LCM, probability, counting, modular arithmetic |
| 2019/20 | Q1c (Huffman); Q4; Q5 | Huffman; functions, recursion; congruence, hashing, relations |
| 2021/22 | Q2; Q5; Q6 | congruence, hashing, induction; relations; functions |
| 2024/25 | Q2; Q3; Q4; Q5b | hashing; induction, recursion, functions; relations; Huffman |
