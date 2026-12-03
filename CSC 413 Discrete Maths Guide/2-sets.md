# 2 · Set Theory

[← back to the guide](README.md) · Slides: Compilation pp. 51–103

**Contents:** [Basics](#1-what-is-a-set) · [Notation](#2-notation) · [Number sets](#3-standard-number-sets) · [Subsets & empty set](#4-subsets-and-the-empty-set) · [Cardinality](#5-cardinality-s) · [Power set](#6-power-set) · [Tuples & Cartesian product](#7-tuples-and-the-cartesian-product) · [Operations](#8-set-operations) · [Identities](#9-set-identities-laws) · [Proofs](#10-proofs) · [Bit strings](#11-sets-as-bit-strings) · [✅ Check yourself](#-check-yourself)

---

> **Priority key:** 🔴 top priority, do first · 🟡 medium · ⚪ low, skip if short on time · 🧩 standalone (start anywhere) · 🔗 needs another section first
> **Fast path:** read only the 🔴 sections, in order. Then 🟡 if you have time.

## 🎯 What you must be able to DO (read this first)
| # | Skill: "I can…" | Mini exam question | Answer | Learn it in |
|---|---|---|---|---|
| 1 | switch between listing and set-builder | List {x ∈ Z \| 0 < x < 4} | {1, 2, 3} | [§2](#2-notation) |
| 2 | name the number sets | Is −3 in N? In Z? | No, yes | [§3](#3-standard-number-sets) |
| 3 | ⭐ tell ∈ from ⊆ (objective favourite) | A = {1, {2}}. Is 2 ∈ A? Is {2} ∈ A? | F, T | [§4](#4-subsets-and-the-empty-set) |
| 4 | count \|S\| | \|{1, 1, {1}, ∅}\| | 3 | [§5](#5-cardinality-s) |
| 5 | list a power set and count it | \|P({a, b, c})\| | 8 | [§6](#6-power-set) |
| 6 | write and count a Cartesian product | A = {1,2}, B = {x}: A × B | {(1,x), (2,x)}, size 2 | [§7](#7-tuples-and-the-cartesian-product) |
| 7 | do ∪ ∩ − ⊕ and complement | A = {1,2,3}, B = {2,4}: A ⊕ B | {1, 3, 4} | [§8](#8-set-operations) |
| 8 | 📝 **solve a 3-set inclusion–exclusion word problem + draw the Venn** (asked 3 times) | (Java/Python/C++ example) | x = 6 | [§8](#-inclusionexclusion-for-3-sets-asked-in-3-past-papers) |
| 9 | use the set laws | complement(A ∪ B) = ? | Ā ∩ B̄ | [§9](#9-set-identities-laws) |
| 10 | 📝 **prove a set identity** (laws or set-builder) | Show complement(A ∩ B) = Ā ∪ B̄ | see §10(a) | [§10](#10-proofs) |
| 11 | write sets as bit strings and operate on them | U = {a,b,c,d}, {a, c} as bits | 1010 | [§11](#11-sets-as-bit-strings) |

📝 = theory (written/solving). The rest usually come as objectives.

---

## 1. What is a set?

> 🟡 **MEDIUM** · 🧩 **Standalone**: needs nothing before it · *basics, read in 1 minute*

**A set is an unordered collection of distinct objects, called elements (members).**
- **Unordered:** {1, 2, 3} = {3, 1, 2}
- **Repeats don't count:** {1, 1, 2} = {1, 2}
- Sets → uppercase (A, S). Elements → lowercase (a, x).
- Sets are the building block of other discrete structures: relations, graphs, finite state machines…

## 2. Notation

> 🔴 **TOP PRIORITY** · 🧩 **Standalone**: needs nothing before it · *📜 asked; everything else uses it*

| Symbol | Meaning |
|---|---|
| a ∈ A | a **is an element of** A (∈ is "epsilon") |
| a ∉ A | a is **not** an element of A |
| { 1, 2, 3 } | **listing** (roster) method |
| { x \| x is a positive prime < 15 } | **set-builder** notation: "the set of x **such that** …" |

**Set-builder `{ f(x) | P(x) }`:** left of `|` = what the elements look like, right of `|` = the condition. `|` reads "such that".
- {x ∈ N | ∃y (x = 2y)} = the even natural numbers
- {x³ | x ∈ N} = the perfect cubes {0, 1, 8, 27, 64, …}

**More examples (practise converting both ways):**
| Set-builder | Read it as | Listed |
|---|---|---|
| {x \| x is a positive prime < 15} | "x such that x is a prime below 15" | {2, 3, 5, 7, 11, 13} |
| {x ∈ Z \| −2 ≤ x < 2} | "integers from −2 up to (not incl.) 2" | {−2, −1, 0, 1} |
| {2x \| x ∈ {1, 2, 3}} | "double each of 1, 2, 3" | {2, 4, 6} |
| {x \| x is a vowel} | | {a, e, i, o, u} |

**∈ / ∉ examples:** A = {1, 2, 3}
- 2 ∈ A ✅ (2 is listed) · 5 ∉ A ✅ (5 is not listed) · {2} ∈ A ❌ ({2} is a set, and A contains numbers, not sets)

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2016/17 SecB Q1b] U = {a, …, z}. List the elements and say which sets are equal. (10 marks)
A = {x | x is a vowel} · B = {x | x is a letter in "little"} · C = {x | x precedes f in the alphabet} · D = {x | x is a letter in "title"}
<details><summary>✅ Answer</summary>

- A = {a, e, i, o, u}
- B = {l, i, t, e} (repeats count once)
- C = {a, b, c, d, e}
- D = {t, i, l, e}
- **B = D** (same elements, and order doesn't matter). No other pair is equal.
</details>


## 3. Standard number sets

> ⚪ **LOW: skip if short on time** · 🧩 **Standalone**: needs nothing before it · *just know N, Z, Q, R*

| Set | Name | Elements |
|---|---|---|
| **N** | natural numbers | {0, 1, 2, 3, …} (this course **includes 0**) |
| **Z** | integers | {…, −2, −1, 0, 1, 2, …} |
| **Z⁺** | positive integers | {1, 2, 3, …} |
| **Q** | rational numbers | {p/q \| p, q ∈ Z, q ≠ 0}: fractions, integers, repeating decimals |
| **R** | real numbers | all decimals |
| **R⁺** | positive reals | |
| **C** | complex numbers | |

**Quiz from slides:** numbers in R but not in Q: **√2, π, e** (any irrational number).

## 4. Subsets and the empty set

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §2 · *📜 ∈ vs ⊆ T/F, asked twice*

- **S ⊆ T** (S is a **subset** of T): every element of S is also in T. In logic: **∀x (x ∈ S → x ∈ T)**
- **S ⊂ T** (S is a **proper** subset): S ⊆ T **and** S ≠ T.
- **Empty set ∅ = { }**: no elements (also called the null set).
- ∅ is a subset of **every** set, and every set is a subset of itself.
- ⚠ **∅ ≠ {∅}**. ∅ has 0 elements, {∅} has 1 element (the empty set). Think: an empty bag vs. a bag holding an empty bag.

**Subset examples:**
| Statement | True? | Why |
|---|---|---|
| {1, 2} ⊆ {1, 2, 3} | ✅ | 1 and 2 are both in the right set |
| {1, 2} ⊂ {1, 2, 3} | ✅ | subset **and** not equal (3 is extra) → proper |
| {1, 4} ⊆ {1, 2, 3} | ❌ | 4 is not in the right set |
| {1, 2, 3} ⊆ {1, 2, 3} | ✅ | every set is a subset of itself |
| {1, 2, 3} ⊂ {1, 2, 3} | ❌ | equal, so not *proper* |
| ∅ ⊆ {5, 6} | ✅ | ∅ is a subset of every set |

### ⭐ ∈ vs ⊆ (the #1 objective trap)
- **x ∈ A** asks: "Is x **one of the things listed** inside A?"
- **X ⊆ A** asks: "Is **every** element of X also inside A?" (X must be a set)

Take **A = {1, {2}, 3}** (3 elements: 1, the set {2}, and 3):
| Statement | Answer | Reason |
|---|---|---|
| 1 ∈ A | **T** | 1 is listed |
| 2 ∈ A | **F** | 2 itself isn't listed, only {2} is |
| {2} ∈ A | **T** | {2} is listed as an element |
| {1} ⊆ A | **T** | its only element, 1, is in A |
| {2} ⊆ A | **F** | its element 2 is not in A |
| {{2}} ⊆ A | **T** | its element {2} is in A |
| ∅ ∈ A | **F** | ∅ isn't listed |
| ∅ ⊆ A | **T** | ∅ ⊆ every set |

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 🅾 [2016/17 Q1–5] True or False?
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

#### 📜 Past question: 🅾 [2021/22 Q3c] True or False? (5 marks) i. {0} ∈ {0} ii. {x} ⊆ {x} iii. {{∅}} ⊂ {∅, {∅}} iv. {x} ∈ {{x}} v. ∅ ∈ {0}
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


## 5. Cardinality |S|

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §1 · *📜 asked, 1-mark objective*

**|S| = the number of DISTINCT elements.** Finite if it's a whole number, otherwise infinite (N, Z, Q, R are infinite).

**Trick:** remove duplicates, then count the **top-level** commas + 1 (an empty set has 0).
| Set | Cardinality | Why |
|---|---|---|
| {1, −13, 4, −13, 1} | **3** | = {1, −13, 4} |
| {3, {1,2,3,4}, ∅} | **3** | the inner set counts as ONE element |
| { } | **0** | |
| {∅, {∅}, {{∅}}} | **3** | three different elements |
| {∅} | **1** | |

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 🅾 [2016/17 Q13] |{3, {1,2,3,4}, ∅}| = ? a. 2 b. 5 c. 4 d. 3
<details><summary>✅ Answer</summary>

**d. 3**. The elements are 3, the set {1,2,3,4}, and ∅.
</details>


## 6. Power set

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §4, §5 · *📜 asked, 1-mark objective*

**P(S) (also written 2ˢ) = the set of ALL subsets of S. |P(S)| = 2^|S|**

S = {1, 2, 3}:
| Size | Subsets | Count |
|---|---|---|
| 0 | ∅ | 1 |
| 1 | {1}, {2}, {3} | 3 |
| 2 | {1,2}, {1,3}, {2,3} | 3 |
| 3 | {1,2,3} | 1 |
| | **total** | **8 = 2³** |

- P(∅) = {∅} (1 element, since 2⁰ = 1)
- Always include **∅** and **S itself** in a power set.

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 🅾 [2016/17 Q14] S = {2, 4, 9, 11, 17}. How many elements are in its power set? a. 5 b. 10 c. 16 d. 32
<details><summary>✅ Answer</summary>

**d. 32**: |P(S)| = 2⁵ = 32
</details>


## 7. Tuples and the Cartesian product

> 🟡 **MEDIUM** · 🔗 **Needs first:** §5 · *|A × B| = |A|·|B| is all most questions need*

- **Ordered n-tuple** (a₁, a₂, …, aₙ): **order and repetition MATTER** (unlike sets).
  (1, 2) ≠ (2, 1), and (11, 11, 12) ≠ (11, 12). A 2-tuple is an **ordered pair**.
- **A × B = {(a, b) | a ∈ A and b ∈ B}**: every pairing, with the first from A and the second from B.
- **|A × B| = |A| · |B|** (and |A₁ × … × Aₙ| = |A₁| · … · |Aₙ|)
- R² = R × R is the Cartesian plane (named after Descartes).
- A × B ≠ B × A (in general)

**Example:** A = {1,2}, B = {3,4}, C = {5,6,7} → |A × B × C| = 2 · 2 · 3 = **12**:
(1,3,5) (1,3,6) (1,3,7) (1,4,5) (1,4,6) (1,4,7) (2,3,5) (2,3,6) (2,3,7) (2,4,5) (2,4,6) (2,4,7)

**∅ × S = ∅** (since 0 · |S| = 0)

## 8. Set operations

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §2 · *📜 inclusion–exclusion asked 3 times (10 marks)*

| Operation | Symbol | Elements | Set-builder |
|---|---|---|---|
| Union | A ∪ B | in A **or** B (or both) | {x \| x ∈ A ∨ x ∈ B} |
| Intersection | A ∩ B | in **both** A and B | {x \| x ∈ A ∧ x ∈ B} |
| Difference | A − B | in A but **not** B | {x \| x ∈ A ∧ x ∉ B} |
| Symmetric difference | A ⊕ B | in **exactly one** | {x \| x ∈ A ⊕ x ∈ B} = (A − B) ∪ (B − A) |
| Complement | Ā | in U but **not** in A | {x \| x ∉ A} |

> ⚠ Slide 81 says intersection is "elements in exactly one of the two sets". That's a **copy-paste slip** from symmetric difference. Intersection = elements in **both**.

**Example:** U = {1,…,8}, A = {1,2,3,4}, B = {3,4,5,6}
| | |
|---|---|
| A ∪ B | {1,2,3,4,5,6} |
| A ∩ B | {3,4} |
| A − B | {1,2} |
| B − A | {5,6} |
| A ⊕ B | {1,2,5,6} |
| Ā | {5,6,7,8} |

- **Disjoint:** A ∩ B = ∅ (nothing in common). Then |A ∪ B| = |A| + |B|.
- In general: **|A ∪ B| = |A| + |B| − |A ∩ B|** (inclusion–exclusion)
- **Venn diagram:** a rectangle = the universe U, circles = sets.

### ⭐ Inclusion–exclusion for 3 sets (asked in 3 past papers!)
**|A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|**
(add singles, subtract pairs, add back the triple)

**Recipe to fill a 3-circle Venn diagram (do it from the MIDDLE outwards):**
1. Middle: |A∩B∩C|
2. Each "exactly two" region: |A∩B| − middle, etc.
3. Each "only one" region: |A| − (its two pair regions) − middle
4. Check: all 7 regions add up to |A ∪ B ∪ C|

**Example (2016/17):** 109 students take at least one of Java (45), Python (61), C++ (53). J∩P = 18, P∩C = 15, J∩C = 23.
- All three: 109 = 45 + 61 + 53 − 18 − 15 − 23 + x = 103 + x → **x = 6**
- Only Python = 61 − (18 − 6) − (15 − 6) − 6 = 61 − 12 − 9 − 6 = **34**

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2019/20 Q3a] Explain with examples: i. Union ii. Intersection iii. Disjoint (6 marks)
<details><summary>✅ Answer</summary>

Let A = {1, 4, 5}, B = {6, 9, 10}, C = {1, 2}.
- **Union:** A ∪ B = {x | x ∈ A or x ∈ B}, the elements in **either** set. A ∪ C = {1, 2, 4, 5}.
- **Intersection:** A ∩ B = {x | x ∈ A and x ∈ B}, the elements in **both**. A ∩ C = {1}.
- **Disjoint:** A and B are disjoint if A ∩ B = ∅ (nothing in common). A and B above: A ∩ B = ∅, so they're disjoint.
(Draw a quick Venn diagram for each: overlapping circles shaded for ∪ and ∩, separate circles for disjoint.)
</details>

#### 📜 Past question: 📝 [2016/17 SecB Q1a] 109 of 150 students take at least one of Java, Python, C++. Java 45, Python 61, C++ 53, Java & Python 18, Python & C++ 15, Java & C++ 23. i. How many study all three? ii. How many study only Python? (10 marks)
<details><summary>✅ Answer</summary>

**i.** |J ∪ P ∪ C| = |J| + |P| + |C| − |J∩P| − |P∩C| − |J∩C| + |J∩P∩C|
109 = 45 + 61 + 53 − 18 − 15 − 23 + x
109 = 103 + x → **x = 6 study all three**

**ii.** Only Python = |P| − (only J∩P) − (only P∩C) − (all three)
= 61 − (18 − 6) − (15 − 6) − 6 = 61 − 12 − 9 − 6 = **34**
(Draw the 3-circle Venn diagram, fill 6 in the middle, then 12 and 9 in the pair regions.)
</details>

#### 📜 Past question: 📝 [2019/20 Q3c] = [2024/25 Q5a] Class of 40, each plays at least one of Chess (18), Scrabble (20), Carrom (27). Chess & Scrabble 7, Scrabble & Carrom 12, all three 4. How many play i. Chess and Carrom? ii. Chess and Carrom but not Scrabble?
<details><summary>✅ Answer</summary>

Let x = |Chess ∩ Carrom|.
**i.** 40 = 18 + 20 + 27 − 7 − 12 − x + 4
40 = 50 − x → **x = 10 play Chess and Carrom**

**ii.** Chess and Carrom but not Scrabble = |Ch ∩ Ca| − |all three| = 10 − 4 = **6**
</details>


## 9. Set identities (laws)

> 🟡 **MEDIUM** · 🔗 **Needs first:** §8 + Logic A4 (same laws) · *needed for §10*

These mirror the logic laws (∪ ↔ ∨, ∩ ↔ ∧, complement ↔ ¬, U ↔ T, ∅ ↔ F):
| Law | Identities |
|---|---|
| Identity | A ∪ ∅ = A · A ∩ U = A |
| Domination | A ∪ U = U · A ∩ ∅ = ∅ |
| Idempotent | A ∪ A = A · A ∩ A = A |
| Complementation | complement of Ā = A |
| Commutative | A ∪ B = B ∪ A · A ∩ B = B ∩ A |
| Associative | A ∪ (B ∪ C) = (A ∪ B) ∪ C · same for ∩ |
| Distributive | A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C) · A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C) |
| **De Morgan** | **complement(A ∩ B) = Ā ∪ B̄ · complement(A ∪ B) = Ā ∩ B̄** |
| Absorption | A ∪ (A ∩ B) = A · A ∩ (A ∪ B) = A |
| Complement | A ∪ Ā = U · A ∩ Ā = ∅ |

**Check the laws with real sets.** U = {1,…,6}, A = {1,2,3}, B = {3,4}
| Law | Left side | Right side |
|---|---|---|
| Identity: A ∪ ∅ = A | {1,2,3} ∪ { } = {1,2,3} | A = {1,2,3} ✅ |
| Domination: A ∩ ∅ = ∅ | nothing in common with { } | ∅ ✅ |
| De Morgan: complement(A ∪ B) = Ā ∩ B̄ | A ∪ B = {1,2,3,4} → complement **{5,6}** | Ā = {4,5,6}, B̄ = {1,2,5,6} → ∩ = **{5,6}** ✅ |
| De Morgan: complement(A ∩ B) = Ā ∪ B̄ | A ∩ B = {3} → complement **{1,2,4,5,6}** | {4,5,6} ∪ {1,2,5,6} = **{1,2,4,5,6}** ✅ |
| Absorption: A ∪ (A ∩ B) = A | {1,2,3} ∪ {3} = {1,2,3} | A ✅ |
| Complement: A ∩ Ā = ∅ | {1,2,3} ∩ {4,5,6} = { } | ∅ ✅ |

## 10. Proofs

> 🟡 **MEDIUM** · 🔗 **Needs first:** §9 · *📜 asked once (4 marks)*

**(a) De Morgan, complement(A ∩ B) = Ā ∪ B̄, by set-builder:**
```
complement(A ∩ B) = {x | x ∉ A ∩ B}              def. of complement
                  = {x | ¬(x ∈ A ∩ B)}           def. of ∉
                  = {x | ¬(x ∈ A ∧ x ∈ B)}       def. of intersection
                  = {x | ¬(x ∈ A) ∨ ¬(x ∈ B)}    De Morgan (logic)
                  = {x | x ∉ A ∨ x ∉ B}          def. of ∉
                  = {x | x ∈ Ā ∨ x ∈ B̄}          def. of complement
                  = {x | x ∈ Ā ∪ B̄}              def. of union
                  = Ā ∪ B̄                         ∎
```
The recipe: **definition → logic law → definition back.**

**(b) Show complement(A ∪ (B ∩ C)) = (C̄ ∪ B̄) ∩ Ā:**
```
complement(A ∪ (B ∩ C)) = Ā ∩ complement(B ∩ C)    De Morgan (1st)
                        = Ā ∩ (B̄ ∪ C̄)              De Morgan (2nd)
                        = (B̄ ∪ C̄) ∩ Ā              Commutative (∩)
                        = (C̄ ∪ B̄) ∩ Ā              Commutative (∪)   ∎
```

**(c) In-class: if A ⊆ B and B ⊆ C then A ⊆ C.**
Take any x ∈ A. Since A ⊆ B, x ∈ B. Since B ⊆ C, x ∈ C. So every element of A is in C, i.e. **A ⊆ C**. ∎

**(d) Associativity of union by set-builder:** (A ∪ B) ∪ C = {x | (x ∈ A ∨ x ∈ B) ∨ x ∈ C} = {x | x ∈ A ∨ (x ∈ B ∨ x ∈ C)} (logical associativity) = A ∪ (B ∪ C). ∎

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2017/18 Q1b] Show that A ⊕ B = (A ∪ B) − (A ∩ B). (4 marks)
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


## 11. Sets as bit strings

> 🟡 **MEDIUM** · 🔗 **Needs first:** §8 + Logic Task 9 · *📜 asked 2021/22 (3 easy marks)*

Fix an order for U, then **1 = in the set, 0 = not**.
U = {ant, beetle, cicada, dragonfly} (alphabetical):
- {ant, dragonfly} → **1001**
- **0111** → {beetle, cicada, dragonfly}

Set operations become bit operations: **∪ = OR, ∩ = AND, ⊕ = XOR, complement = flip every bit.**
{beetle} ⊕ {ant, beetle, dragonfly} = 0100 XOR 1101 = **1001** = {ant, dragonfly}

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2021/22 Q4a] U = {1, …, 10}. Write as bit strings: i. {3, 4, 5} ii. {1, 3, 6, 10} iii. {2, 3, 4, 7, 8, 9} (3 marks)
<details><summary>✅ Answer</summary>

Position i = 1 if i is in the set (positions 1 to 10):
- i. **00 1110 0000** → 0011100000
- ii. **10 1001 0001** → 1010010001
- iii. **01 1100 1110** → 0111001110
</details>


---

## ✅ Check yourself
Tap each one to see the answer.

<details><summary>1. |{a, b, a, {a, b}}| = ?</summary>

3 → {a, b, {a,b}}
</details>

<details><summary>2. If |S| = 5, how many subsets does S have?</summary>

2⁵ = 32
</details>

<details><summary>3. List P({a, b}).</summary>

{∅, {a}, {b}, {a, b}}
</details>

<details><summary>4. A = {1,2}, B = {x, y, z}. What is |A × B|? Is (x, 1) in A × B?</summary>

6. No: (x, 1) is in B × A. Order matters.
</details>

<details><summary>5. Is ∅ ∈ {∅}? Is ∅ ⊆ {1,2}?</summary>

Yes and yes. ∅ is an element of {∅}, and ∅ is a subset of every set.
</details>

<details><summary>6. A = {1,3,5,7}, B = {3,4,5}. Find A − B and A ⊕ B.</summary>

A − B = {1, 7}. A ⊕ B = {1, 4, 7}
</details>

<details><summary>7. Complement of (A ∪ B) by De Morgan?</summary>

Ā ∩ B̄
</details>

<details><summary>8. U = {1,2,3,4,5}. As bit strings, A = 11010 and B = 01110. Find A ∩ B and A ∪ B.</summary>

A ∩ B = 01010 = {2, 4}. A ∪ B = 11110 = {1, 2, 3, 4}
</details>

<details><summary>9. Give a number in Q but not in Z.</summary>

1/2 (any fraction that isn't a whole number)
</details>

<details><summary>10. Is {1,2} ⊂ {1,2}? Is {1,2} ⊆ {1,2}?</summary>

⊂: No (a proper subset must be different). ⊆: Yes.
</details>
