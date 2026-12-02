# CSC 413: Discrete Mathematics (first 4 topics)

Built from the **Discrete Maths (Compilation).pdf** slides (Dr Odumuyiwa), plus `LOGIC.pdf` (logic part 2) and the class quiz `Questions.pdf`.
Every topic page has the **concepts in plain words → worked examples from the slides (solved) → ✅ tap-to-reveal check questions**.

## 🧭 Go through it in this order
| # | Topic | What's in it | Slides | Time |
|---|---|---|---|---|
| **1** | [**Logic**](1-logic.md) | propositions, truth tables, → and its tricks, converse/contrapositive, tautology, equivalence laws, proofs, satisfiability | pp. 1–50 + LOGIC.pdf | 60 min |
| **2** | [**Sets**](2-sets.md) | notation, subsets, cardinality, power set, Cartesian product, operations, identities, proofs | pp. 51–103 | 40 min |
| **3** | [**Predicates & Quantifiers**](3-predicates-and-quantifiers.md) | ∀ ∃, order of quantifiers, negation, English → logic | pp. 104–157 | 40 min |
| **4** | [**Graphs**](4-graphs.md) | types, degree, handshaking, Kₙ Cₙ Wₙ Qₙ, bipartite, matrices, isomorphism, colouring, DFS/BFS, TSP, MST | pp. 158–289 | 75 min |
| **5** | [**📝 Past Questions**](5-past-questions.md) | every past-paper question on these 4 topics (2013–2025), grouped by topic + what repeats | 6 papers | — |

📱 **On your phone:** tap a topic → read top to bottom → tap each **Check yourself** question at the end and answer it before revealing.

## ⭐ The 15 things most likely to be asked
1. Is it a proposition? (Questions and commands are NOT. Statements that are false still ARE.)
2. Truth tables for ¬ ∧ ∨ ⊕ → ↔. **→ is false only for T → F.**
3. "**p only if q**" = p → q. "q is **necessary** for p" = p → q. "p is **sufficient** for q" = p → q.
4. **Contrapositive ≡ original. Converse ≡ inverse.** Neither of those is ≡ the original.
5. Tautology / contradiction / contingency, plus **2ⁿ rows** for n variables.
6. **De Morgan** (logic, sets AND quantifiers): ¬(p ∧ q) ≡ ¬p ∨ ¬q · ¬∀x P ≡ ∃x ¬P.
7. **p → q ≡ ¬p ∨ q** and **¬(p → q) ≡ p ∧ ¬q**.
8. **|P(S)| = 2^|S|**, **|A × B| = |A|·|B|**, cardinality counts **distinct top-level** elements.
9. Union / intersection / difference / symmetric difference / complement on small sets.
10. **∀ goes with →, ∃ goes with ∧** when translating English.
11. **Order of mixed quantifiers matters** (∀x∃y ≠ ∃y∀x).
12. **Handshaking:** Σdeg = 2|E| · the number of odd-degree vertices is even. A loop adds 2 to the degree.
13. Edges: **Kₙ = n(n−1)/2 · Cₙ = n · Wₙ = 2n · Qₙ = n·2ⁿ⁻¹ · Kₘ,ₙ = mn**.
14. **Bipartite ⇔ no odd cycle** (Cₙ bipartite ⇔ n even). Chromatic number + Welch-Powell.
15. **Kruskal / Prim** (n − 1 edges), **(n−1)! Hamilton circuits in Kₙ**, **BFS = queue, DFS = stack**.

## ⚠ Slide slip to watch out for
- **Sets, slide 81:** says intersection is "elements in exactly one of the two sets". It means elements in **both**.

## 📝 About the class quiz (Questions.pdf)
Q1–Q2 (propositions) and Q7 (BFS uses a queue) are covered in these pages. Q3–Q6 and Q8–Q10 (functions, Big-O, recursion, loop counting) are from **later topics**, outside the first 4.
