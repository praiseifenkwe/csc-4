# CSC 413: Discrete Mathematics (test prep: first 4 topics)

**The test:** 🅾 **Objective** (multiple choice / true-false) **+** 📝 **Theory** (anything written: definitions, proofs, solving, drawing graphs).
**Topics:** Logic · Sets · Predicates & Quantifiers · Graphs.
Built from the lecture slides (Dr Odumuyiwa), `LOGIC.pdf`, the class quiz, and **6 past papers (2013–2025)**.

---

## 🧭 The order to study (do it top to bottom)

| Step | Open | What to do | Time |
|---|---|---|---|
| **1** | [**Logic**](1-logic.md) · 🎥 [**watch instead**](1-logic-videos.md) | Learn the truth tables, the → tricks, the laws. Do the tautology proof yourself on paper. | 60 min |
| **2** | [**Sets**](2-sets.md) | Notation, ∈ vs ⊆, power set, operations, **3-set inclusion–exclusion**, the 2 proofs. | 40 min |
| **3** | [**Predicates & Quantifiers**](3-predicates-and-quantifiers.md) | ∀/∃ truth values, truth sets, negation, and the **"express in predicates" method**. | 45 min |
| **4** | [**Graphs**](4-graphs.md) | Terms table, degree/handshaking, special graphs, bipartite, isomorphism, **colouring**, **Kruskal**, nearest neighbour. | 75 min |
| **5** | The cheat sheet below | Read it last thing tonight and again before the test. | 10 min |

**Each topic page has:** 🎯 what you must be able to do → the explanation with worked examples → 📜 **the real past questions for that section, right under it** (try first, then tap ✅ Answer) → ✅ "Check yourself" at the end.

## 📊 What keeps coming back in past papers
| Question type | Years | Where |
|---|---|---|
| **Express specifications using predicates & quantifiers** | 2017/18, 2019/20, 2021/22 (Q1, compulsory) | [Predicates §8](3-predicates-and-quantifiers.md#8-translating-english--logic-expressions) |
| **Kruskal / MST** | 2013/14, 2016/17, 2019/20, 2021/22 | [Graphs §13](4-graphs.md#13-spanning-trees--mst-kruskal--prim) |
| **Colouring / scheduling** (stations, exams, zoo, map) | every year | [Graphs §10](4-graphs.md#10-graph-colouring) |
| **Inclusion–exclusion (3 sets)** | 2016/17, 2019/20, 2024/25 | [Sets §8](2-sets.md#8-set-operations) |
| **Quantifier truth values / truth sets** | 2016/17, 2019/20, 2024/25 | [Predicates §2–3](3-predicates-and-quantifiers.md#2-universe-of-discourse-predicates-propositional-functions) |
| **Isomorphism** | 2017/18, 2019/20, 2021/22 | [Graphs §9](4-graphs.md#9-isomorphism) |
| **∈ vs ⊆, set T/F** | 2016/17, 2021/22 | [Sets §4](2-sets.md#4-subsets-and-the-empty-set) |
| **Tautology proof / satisfiability** | 2019/20, 2021/22 | [Logic Tasks 7–8](1-logic.md#task-7-prove-with-the-laws-no-truth-table) |

> Since 2017/18: **answer 4 questions, Q1 and Q2 compulsory**. Q1 always has a predicates/quantifiers part.
> Papers used: 2013/14 · 2016/17 · 2017/18 · 2019/20 · 2021/22 · 2024/25 (page 2 only). Questions on other topics (functions, relations, Huffman, hashing, induction, NP…) were left out.
📱 **On your phone:** tap a step → read top to bottom → do its Check-yourself questions.

---

## 🅾 How to handle objectives
- **Read every option.** Old papers had a wrong set of options once (2013/14 Q10).
- **∃ needs ONE example, ∀ is killed by ONE counterexample.**
- **∈ vs ⊆:** ∈ = "is it one of the elements?" · ⊆ = "is every element of the left also on the right?"
- **Graph terms:** complete, regular, bipartite, planar, cut vertex, bridge, tree (n − 1 edges), DAG. They're in the [Graphs terms table](4-graphs.md#key-terms-past-papers-ask-these-as-objectives).

## 📝 How to write theory answers (where the marks are)
| Question type | Write this |
|---|---|
| **Prove a tautology / equivalence** | one step per line, with the **law name** beside each line |
| **Truth table** | all 2ⁿ rows, a column for each sub-part, and a conclusion sentence |
| **Express using predicates** | ① domain ② **define each predicate in words** ③ the formula (∀ with →, ∃ with ∧) |
| **Set proof** | membership (x ∈ … ⇔ …) or set laws, naming each law |
| **Inclusion–exclusion** | write the formula, substitute, solve, **draw the 3-circle Venn** |
| **Colouring / scheduling** | vertices = ?, edge = ? (say what an edge means), Welch-Powell order, colour classes, **why it's the minimum** (find a triangle/Kₖ) |
| **Kruskal** | a table: edge · weight · take/skip (say "cycle" when you skip), stop at **n − 1 edges**, add up the total |
| **Isomorphism** | check vertices, edges and degrees; then give the mapping (isomorphic) or the property that differs (not isomorphic) |
| **Nearest neighbour** | the route step by step with each weight, back to the start, the total |

---

## ⚡ Cheat sheet (read last)
**Logic**
- **→ is false only for T → F.** ↔ is true when both are the same. ⊕ is true when they differ.
- **p → q ≡ ¬p ∨ q** · **¬(p → q) ≡ p ∧ ¬q** · **contrapositive ¬q → ¬p ≡ p → q** · converse ≡ inverse.
- "p only if q" = p → q · "q is necessary for p" = p → q · "p is sufficient for q" = p → q.
- De Morgan: ¬(p ∧ q) ≡ ¬p ∨ ¬q · ¬(p ∨ q) ≡ ¬p ∧ ¬q · truth table rows = 2ⁿ.
- Tautology = always T · contradiction = always F · contingency = mixed · satisfiable = at least one T row.

**Sets**
- |P(S)| = 2^|S| · |A × B| = |A|·|B| · ∅ ⊆ every set · ∅ ≠ {∅}.
- A − B = in A not B · A ⊕ B = in exactly one = (A ∪ B) − (A ∩ B).
- |A ∪ B ∪ C| = |A| + |B| + |C| − |A∩B| − |A∩C| − |B∩C| + |A∩B∩C|.
- Bit strings: ∪ = OR, ∩ = AND, ⊕ = XOR.

**Predicates & Quantifiers**
- ∀ = AND over everything (one counterexample kills it) · ∃ = OR (one example proves it).
- **¬∀x P ≡ ∃x ¬P · ¬∃x P ≡ ∀x ¬P.**
- **Every S is Q: ∀x (S(x) → Q(x)) · Some S is Q: ∃x (S(x) ∧ Q(x)).**
- ∀x∃y ≠ ∃y∀x (order matters when the quantifiers are mixed). A free variable means you give a truth set.

**Graphs**
- **Σ deg = 2|E|** (a loop adds 2) · odd-degree vertices come in an even number · directed: Σ in = Σ out = |E|.
- Kₙ: n(n−1)/2 edges · Cₙ: n · Wₙ: 2n · Qₙ: n·2ⁿ⁻¹ · Kₘ,ₙ: mn.
- Bipartite ⇔ no odd cycle · Cₙ bipartite ⇔ n even · χ(Kₙ) = n · Four Colour Theorem: planar ⇒ χ ≤ 4.
- Tree: connected, no cycles, n − 1 edges · MST: Kruskal (cheapest edge, no cycle) / Prim (grow from one vertex).
- Hamilton circuits in Kₙ = (n−1)! · BFS = queue · DFS = stack · adjacency list = sparse graphs, Θ(m+n).

---

## ⚠ Slide slip
- **Sets, slide 81:** says intersection is "elements in exactly one of the two sets". It means elements in **both**.
