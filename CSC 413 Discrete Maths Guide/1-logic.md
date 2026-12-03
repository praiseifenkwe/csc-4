# 1 · Logic (Propositional Logic)

[← back to the guide](README.md) · Slides: Compilation pp. 1–50 + `LOGIC.pdf` (part 2)

**Contents:** [Propositions](#1-propositions) · [Connectives](#2-the-6-connectives) · [Truth tables](#3-truth-tables-tautology-contradiction-contingency) · [Conditional →](#4-the-conditional--the-tricky-one) · [English → logic](#5-translating-english--logic) · [Converse etc.](#6-converse-contrapositive-inverse) · [Equivalence](#7-logical-equivalence-by-truth-table) · [Laws](#8-the-laws) · [Proof by laws](#9-proving-with-the-laws-no-truth-table) · [Satisfiability](#10-satisfiability) · [Bit strings](#11-bit-strings) · [From data](#12-evaluating-propositions-from-data) · [Puzzles](#13-logic-puzzles) · [✅ Check yourself](#-check-yourself)

---

> **Priority key:** 🔴 top priority, do first · 🟡 medium · ⚪ low, skip if short on time · 🧩 standalone (start anywhere) · 🔗 needs another section first
> **Fast path:** read only the 🔴 sections, in order. Then 🟡 if you have time.

## 🎯 What you must be able to DO (read this first)
| # | Skill: "I can…" | Mini exam question | Answer | Learn it in |
|---|---|---|---|---|
| 1 | say whether a sentence is a proposition | Is "Close the door!" a proposition? | No (a command) | [§1](#1-propositions) |
| 2 | work out a formula's T/F value | p = F, q = T, r = F: (p ∨ q) ∧ ¬r | T | [§2](#2-the-6-connectives) |
| 3 | 📝 build a truth table and classify it | Classify p ∨ ¬p | tautology | [§3](#3-truth-tables-tautology-contradiction-contingency) |
| 4 | turn "only if / sufficient / necessary / unless" into → | "You pass only if you study" (p, s) | p → s | [§4](#4-the-conditional--the-tricky-one) |
| 5 | translate English into symbols | "It's hot and not sunny" (h, s) | h ∧ ¬s | [§5](#5-translating-english--logic) |
| 6 | write the converse / contrapositive / inverse | Contrapositive of p → q? | ¬q → ¬p | [§6](#6-converse-contrapositive-inverse) |
| 7 | 📝 show two formulas are equivalent with a truth table | Is p → q ≡ q → p? | No | [§7](#7-logical-equivalence-by-truth-table) |
| 8 | use De Morgan and the other laws | ¬(p ∧ q) = ? | ¬p ∨ ¬q | [§8](#8-the-laws) |
| 9 | 📝 **prove a tautology/equivalence with the laws** (asked) | Show ¬(p → q) ≡ p ∧ ¬q | see §9 | [§9](#9-proving-with-the-laws-no-truth-table) |
| 10 | 📝 decide satisfiable or not (asked) | Is p ∧ ¬p satisfiable? | No | [§10](#10-satisfiability) |
| 11 | do OR / AND / XOR on bit strings | 1100 XOR 1010 | 0110 | [§11](#11-bit-strings) |
| 12 | 📝 evaluate statements from a data table (asked) | | | [§12](#12-evaluating-propositions-from-data) |
| 13 | 📝 solve a logic puzzle (asked) | | | [§13](#13-logic-puzzles) |

📝 = theory (written/solving). The rest usually come as objectives.

---

## 1. Propositions

> 🟡 **MEDIUM** · 🧩 **Standalone**: needs nothing before it · *quick objective marks*

**A proposition is a sentence that is either TRUE or FALSE, but not both.** We name them with letters: p, q, r…
**Test:** "Can I answer this with True or False?" Questions, commands, and sentences with an unknown x are NOT propositions.

| Sentence | Proposition? | Why |
|---|---|---|
| 2 + 3 = 7 | ✅ (it's **F**) | a wrong fact is still a proposition |
| Julius Caesar was president of the US | ✅ (**F**) | |
| 2 + 2 = 4 | ✅ (**T**) | |
| What time is it? / How are you? | ❌ | a question has no T/F |
| Be quiet! | ❌ | a command |
| The difference of two primes. | ❌ | doesn't claim anything |
| x + 1 = 2 | ❌ | depends on x (it becomes one once x is given) |

(These are Questions 1 and 2 from the class quiz, with the lecturer's answers.)

- **Atomic** = one simple statement: p = "It is raining".
- **Compound** = statements joined with connectives: p ∧ q = "It is raining **and** I carry an umbrella".
- Logic only cares about **T/F, not meaning**. "Clinton was president (T) and lions like to sleep (T)" = T ∧ T = **T**, even though they're unrelated. Same for "4 + 5 = 9 **or** Nigeria is in Europe" = T ∨ F = **T**. It sounds silly in English but is fine in logic.

<details><summary>🧪 Try: "5 is a prime number" · "Is 5 prime?" · "y + 2 = 7"</summary>

✅ (T) · ❌ question · ❌ depends on y
</details>

## 2. The 6 connectives

> 🔴 **TOP PRIORITY** · 🧩 **Standalone**: needs nothing before it · *every other section uses this table*

Example: p = "I passed", q = "I'm happy".

| Symbol | Name | Say it | TRUE when… | Example |
|---|---|---|---|---|
| ¬p | negation | not p | p is F | "I did **not** pass" |
| p ∧ q | conjunction | p and q | **both** T | "I passed **and** I'm happy" |
| p ∨ q | disjunction | p or q | **at least one** T | "I passed **or** I'm happy (or both)" |
| p ⊕ q | exclusive or | p xor q | **exactly one** T | "Soup **or** salad, not both" |
| p → q | conditional | if p then q | **F only when T → F** | "If I passed, then I'm happy" |
| p ↔ q | biconditional | p if and only if q | **both the same** | "I'm happy if and only if I passed" |

**The master truth table (memorise this one):**
| p | q | ¬p | p∧q | p∨q | p⊕q | p→q | p↔q |
|---|---|---|---|---|---|---|---|
| T | T | F | **T** | T | F | **T** | **T** |
| T | F | F | F | T | **T** | **F** | F |
| F | T | T | F | T | **T** | **T** | F |
| F | F | T | F | **F** | F | **T** | **T** |

- ∧ is T **only in row 1**. ∨ is F **only in row 4**. → is F **only in row 2** (T → F).
- ↔ is the **opposite of ⊕**. (Slide question: "which operator is the opposite of ↔?" → **XOR**.)
- "or" means ∨ (inclusive) unless it says "but not both".
- ¬ takes one input (**unary**). The others take two (**binary**).
- Java: `!p` · `p && q` · `p || q` · `p != q` (⊕) · `!p || q` (→) · `p == q` (↔)
- Parity remark (slide): using only ¬ and ⊕ you can never get a column with 3 T's and 1 F.

**Working out a formula's value:** put T/F under each letter, then work **brackets first → ¬ → ∧ → ∨ → → → ↔**.
Example: p = T, q = F, r = T. Find (p ∨ q) → ¬r.
```
p ∨ q = T ∨ F = T
¬r    = ¬T    = F
T → F         = F      ← answer: FALSE
```

<details><summary>🧪 Try: p = T, q = F, r = F. Find (p → q) ∨ (q ↔ r).</summary>

p → q = T → F = F · q ↔ r = F ↔ F = T · F ∨ T = **T**
</details>

## 3. Truth tables: tautology, contradiction, contingency

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §2 · *theory staple*

| Word | Meaning | Example |
|---|---|---|
| **Tautology** | last column ALL **T** | p ∨ ¬p ("raining or not raining") |
| **Contradiction** | last column ALL **F** | p ∧ ¬p ("raining and not raining") |
| **Contingency** | a mix of T and F | p → q |

**How to build a truth table:**
1. Count the letters n → **2ⁿ rows** (2 letters → 4, 3 → 8, 4 → 16, 5 → 32).
2. Fill the letter columns in this pattern: 2 letters: p = T T F F, q = T F T F · 3 letters: p = TTTT FFFF, q = TT FF TT FF, r = T F T F T F T F
3. Add one column per piece, from the inside out.
4. Fill each column row by row using the master table.
5. Look at the last column and **write a conclusion sentence**.

**Example:** [¬p ∧ (p ∨ q)] → q
| p | q | ¬p | p∨q | ¬p∧(p∨q) | [¬p∧(p∨q)] → q |
|---|---|---|---|---|---|
| T | T | F | T | F | **T** |
| T | F | F | T | F | **T** |
| F | T | T | T | T | **T** |
| F | F | T | F | F | **T** |
**The last column is all T, so it is a tautology.**

💡 In code, a tautology or contradiction is usually a bug: `while (x <= 3 || x > 3)` is always true, and `if (x > y) if (x == y)` can never run.

<details><summary>🧪 Try: truth table for p → (p ∨ q). Tautology?</summary>

| p | q | p∨q | p→(p∨q) |
|---|---|---|---|
| T | T | T | T |
| T | F | T | T |
| F | T | T | T |
| F | F | F | T |
All T → **tautology**.
</details>

## 4. The conditional → (the tricky one)

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §2 · *used in almost every question*

**p → q is FALSE in only one case: p is T and q is F.** p = hypothesis, q = conclusion.

Think of it as a **promise**: "If you score 100% (p), you'll get an A (q)."
| Scored 100%? | Got an A? | Promise broken? | p → q |
|---|---|---|---|
| yes | yes | no | T |
| yes | **no** | **yes** | **F** |
| no | yes | no (the promise says nothing) | T |
| no | no | no | T |

- "If 0 = 1 then 3 = 9" is **TRUE** (F → F). A false start "proves" anything.
- "If you study then 5 × 5 = 25" is **TRUE**. No cause and effect is needed.
- A programming `if p then S` just runs S. It isn't a T/F statement.

**All of these mean p → q** (very examinable). p = "you pass", q = "you study":
| Phrase | Example |
|---|---|
| if p then q · if p, q · p implies q | "If you pass, then you studied" |
| q if p · q whenever p | "You studied if you passed" |
| **p only if q** | "You pass **only if** you study" |
| **p is sufficient for q** | "Passing is enough to know you studied" |
| **q is necessary for p** | "Studying is needed to pass" |
| **p unless q** = ¬q → p | "I'll go out unless it rains" = ¬rain → out |

⚠ **"p only if q" is p → q, NOT q → p.** "You can vote only if you're 18" is vote → 18. Being 18 doesn't force you to vote.

<details><summary>🧪 Try: "You get a bonus if you finish early" (b, f)</summary>

f → b ("q if p" means p → q)
</details>

## 5. Translating English → logic

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §2, §4 · *objectives + leads into Predicates §8*

**How:**
1. Give a letter to each simple statement. Always make the letter the **positive** version ("I am a freshman", not "not a freshman").
2. Swap the joining words for symbols: and/but → ∧ · or → ∨ · not → ¬ · if / only if / sufficient / necessary / unless / when → → (see §4) · if and only if → ↔
3. Write the formula with brackets.

**Example (slide):** "You can access the Internet from campus **only if** you are a CS major **or** you are **not** a freshman."
a = access the Internet, c = CS major, f = freshman → **a → (c ∨ ¬f)**

**Example (slide):** "The automated reply cannot be sent **when** the file system is full."
p = reply can be sent, q = file system is full → **q → ¬p** ("when" = "if")

**Example (slide):** p = cruise ships only go on big rivers, q = cruise ships go on the Hudson, r = the Hudson is a big river.
"If cruise ships only go on big rivers and go on the Hudson, then the Hudson is a big river" → **(p ∧ q) → r**

(Uses of logic, from the slides: translating English, logic puzzles, Boolean searches, logic circuits (Shannon, 1938), system specifications.)

<details><summary>🧪 Try: "I'll go to the party unless I'm tired" (g, t)</summary>

¬t → g
</details>

<details><summary>🧪 Try: "You cannot ride the roller coaster if you are under 4 feet tall unless you are older than 16" (r, u, s)</summary>

(u ∧ ¬s) → ¬r
</details>

## 6. Converse, contrapositive, inverse

> 🟡 **MEDIUM** · 🔗 **Needs first:** §4 · *one objective, quick to learn*

Start from **p → q**:
| Name | Recipe | Form | Same as p → q? |
|---|---|---|---|
| **Converse** | swap | q → p | ❌ |
| **Inverse** | negate both | ¬p → ¬q | ❌ |
| **Contrapositive** | swap AND negate | ¬q → ¬p | ✅ **always** |

(Converse ≡ Inverse, because they're contrapositives of each other.)

**Example (slide):** "If Donald is a duck, then Donald is a bird."
- Converse: If Donald is a bird, then Donald is a duck. ❌
- Inverse: If Donald is not a duck, then Donald is not a bird. ❌
- Contrapositive: If Donald is not a bird, then Donald is not a duck. ✅

<details><summary>🧪 Try: "If it rains, the match is cancelled."</summary>

Converse: If the match is cancelled, it rains. · Inverse: If it doesn't rain, the match is not cancelled. · Contrapositive: If the match is not cancelled, it did not rain. (Only the contrapositive is equivalent.)
</details>

## 7. Logical equivalence (by truth table)

> 🟡 **MEDIUM** · 🔗 **Needs first:** §3 · *same skill as §3*

**p ≡ q** (logically equivalent) means they have the **same truth value in every row**. In other words, p ↔ q is a tautology.
**How:** one truth table with a column for each formula. Identical final columns → equivalent. Any row differs → not equivalent.

**Example:** p → q vs its contrapositive and its converse
| p | q | p→q | ¬q | ¬p | ¬q→¬p | q→p |
|---|---|---|---|---|---|---|
| T | T | **T** | F | F | **T** | T |
| T | F | **F** | T | F | **F** | T ← differs |
| F | T | **T** | F | T | **T** | F ← differs |
| F | F | **T** | T | T | **T** | T |
"p → q and ¬q → ¬p have identical columns, so **they are equivalent**. q → p differs in rows 2 and 3, so it is **not**."

<details><summary>🧪 Try: are ¬(p ∧ q) and ¬p ∨ ¬q equivalent?</summary>

| p | q | p∧q | ¬(p∧q) | ¬p | ¬q | ¬p∨¬q |
|---|---|---|---|---|---|---|
| T | T | T | F | F | F | F |
| T | F | F | T | F | T | T |
| F | T | F | T | T | F | T |
| F | F | F | T | T | T | T |
Identical → **equivalent** (De Morgan's law).
</details>

## 8. The laws

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §2, §4 · *you need the 6 key laws for §9*

> 😮‍💨 **Feels like a lot? You really only need these 6 for almost every proof:**
> 1. **Implication:** p → q ≡ ¬p ∨ q (kills the arrow, always step 1)
> 2. **De Morgan:** ¬(p ∧ q) ≡ ¬p ∨ ¬q · ¬(p ∨ q) ≡ ¬p ∧ ¬q (push ¬ in, flip ∧/∨)
> 3. **Double negation:** ¬¬p ≡ p
> 4. **Negation:** p ∨ ¬p ≡ T · p ∧ ¬p ≡ F (spot a letter with its opposite)
> 5. **Domination / Identity:** T ∨ x ≡ T · F ∨ x ≡ x (finish off)
> 6. **Commutative / Associative / Distributive:** shuffle things so a letter sits next to its opposite
>
> The rest of the table is there for objectives ("which law is this?").

| Law | Formulas | In plain words |
|---|---|---|
| Identity | p ∧ T ≡ p · p ∨ F ≡ p | "and true" / "or false" changes nothing |
| Domination | p ∨ T ≡ T · p ∧ F ≡ F | one T in an OR wins · one F in an AND wins |
| Idempotent | p ∨ p ≡ p · p ∧ p ≡ p | saying it twice = once |
| Double negation | ¬(¬p) ≡ p | two nots cancel |
| Commutative | p ∨ q ≡ q ∨ p · p ∧ q ≡ q ∧ p | swap the order |
| Associative | (p ∨ q) ∨ r ≡ p ∨ (q ∨ r) · same for ∧ | move the brackets |
| Distributive | p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) · p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) | like a(b + c) = ab + ac |
| **De Morgan** | **¬(p ∧ q) ≡ ¬p ∨ ¬q · ¬(p ∨ q) ≡ ¬p ∧ ¬q** | push ¬ inside and **flip ∧ ↔ ∨** |
| Absorption | p ∨ (p ∧ q) ≡ p · p ∧ (p ∨ q) ≡ p | the bigger part gets swallowed |
| Negation | p ∨ ¬p ≡ T · p ∧ ¬p ≡ F | "raining or not" is always T |

**Arrow laws (⭐ = used constantly):**
| | |
|---|---|
| ⭐ **p → q ≡ ¬p ∨ q** (implication) | ⭐ **p ↔ q ≡ (p → q) ∧ (q → p)** |
| ⭐ **¬(p → q) ≡ p ∧ ¬q** | p ↔ q ≡ (p ∧ q) ∨ (¬p ∧ ¬q) |
| p → q ≡ ¬q → ¬p (contrapositive) | p ↔ q ≡ ¬p ↔ ¬q |
| p ∨ q ≡ ¬p → q | ¬(p ↔ q) ≡ p ↔ ¬q |
| p ∧ q ≡ ¬(p → ¬q) | |
| (p → q) ∧ (p → r) ≡ p → (q ∧ r) | (p → r) ∧ (q → r) ≡ (p ∨ q) → r |
| (p → q) ∨ (p → r) ≡ p → (q ∨ r) | (p → r) ∨ (q → r) ≡ (p ∧ q) → r |

In words: "If it rains, the ground is wet" = "**Either** it doesn't rain **or** the ground is wet" (p → q ≡ ¬p ∨ q).
(Only ¬ and ∨ are truly needed, since every other symbol can be rewritten with them.)

<details><summary>🧪 Try: use De Morgan on ¬(p ∨ ¬q)</summary>

¬p ∧ ¬¬q ≡ ¬p ∧ q
</details>

## 9. Proving with the laws (no truth table)

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §8 · *📜 asked 2019/20 (4 marks)*

**How:**
1. Get rid of every → using **p → q ≡ ¬p ∨ q**.
2. Push every ¬ inside with **De Morgan**, and cancel ¬¬ (double negation).
3. Rearrange (commutative / associative / distributive) until you see **p ∨ ¬p (= T)** or **p ∧ ¬p (= F)**.
4. Finish with **Domination / Identity**.
5. Write **one step per line with the law's name beside it**. That's where the marks are.

**Example (slide):** show [¬p ∧ (p ∨ q)] → q is a tautology
```
[¬p ∧ (p ∨ q)] → q
≡ [(¬p ∧ p) ∨ (¬p ∧ q)] → q     Distributive
≡ [F ∨ (¬p ∧ q)] → q            Negation   (¬p ∧ p ≡ F)
≡ (¬p ∧ q) → q                  Identity   (F ∨ x ≡ x)
≡ ¬(¬p ∧ q) ∨ q                 Implication
≡ (¬¬p ∨ ¬q) ∨ q                De Morgan
≡ (p ∨ ¬q) ∨ q                  Double negation
≡ p ∨ (¬q ∨ q)                  Associative
≡ p ∨ T                         Negation
≡ T                             Domination   ∎ tautology
```

**Example:** show ¬(p → q) ≡ p ∧ ¬q
```
¬(p → q)
≡ ¬(¬p ∨ q)        Implication
≡ ¬¬p ∧ ¬q         De Morgan
≡ p ∧ ¬q           Double negation  ∎
```

**In-class exercise:** "I don't drink and drive" ≡ "If I drink, then I don't drive" (d, v)
```
¬(d ∧ v) ≡ ¬d ∨ ¬v     De Morgan
         ≡ d → ¬v      Implication  ∎
```

💡 **Shortcut:** (p → p) ∨ (¬(s ∧ r) ∨ ¬t) ∨ (¬q → r) is a tautology because p → p is always T, and **T ∨ anything = T** (Domination). There's no need for a 32-row table.
(In-class Java exercise: (p → q) ↔ r is `return (!p || q) == r;`)

<details><summary>🧪 Try: show p → q ≡ ¬q → ¬p using laws</summary>

```
p → q
≡ ¬p ∨ q           Implication
≡ q ∨ ¬p           Commutative
≡ ¬(¬q) ∨ ¬p       Double negation
≡ ¬q → ¬p          Implication  ∎
```
</details>

<details><summary>🧪 Try: show (p ∧ q) → p is a tautology</summary>

```
(p ∧ q) → p
≡ ¬(p ∧ q) ∨ p       Implication
≡ (¬p ∨ ¬q) ∨ p      De Morgan
≡ (¬p ∨ p) ∨ ¬q      Commutative + Associative
≡ T ∨ ¬q             Negation
≡ T                  Domination  ∎
```
</details>

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2019/20 Q1c-ii] Using the table of logical equivalences, demonstrate that [¬p ∧ (p ∨ q)] → q is a tautology. (4 marks)
<details><summary>✅ Answer</summary>

```
[¬p ∧ (p ∨ q)] → q
≡ [(¬p ∧ p) ∨ (¬p ∧ q)] → q     Distributive law
≡ [F ∨ (¬p ∧ q)] → q            Negation law
≡ (¬p ∧ q) → q                  Identity law
≡ ¬(¬p ∧ q) ∨ q                 Implication (p → q ≡ ¬p ∨ q)
≡ (¬¬p ∨ ¬q) ∨ q                De Morgan's law
≡ (p ∨ ¬q) ∨ q                  Double negation
≡ p ∨ (¬q ∨ q)                  Associative law
≡ p ∨ T                         Negation law
≡ T                             Domination law
```
It's equivalent to T, so it's a **tautology**. ∎
</details>

## 10. Satisfiability

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §2 · *📜 asked 2021/22 (4 marks)*

- **Satisfiable** = at least ONE choice of T/F makes it **T** (that choice is a **solution**).
- **Unsatisfiable** = F for **every** choice (a contradiction).

**How:** try to find one assignment that makes it T. If you find one, write "**satisfiable**, e.g. p = T, q = F". If you can't, show every case fails (a truth table, or "part 1 needs X but part 2 needs not-X") and write "**unsatisfiable**".

| Formula | Answer |
|---|---|
| p ∧ q | satisfiable (p = T, q = T) |
| p ∧ ¬p | unsatisfiable |
| (p ∨ q) ∧ ¬p ∧ ¬q | unsatisfiable (¬p, ¬q force both F, then p ∨ q = F) |

**In-class exercise:**
1. (p ∨ ¬q) ∧ (q ∨ ¬r) ∧ (r ∨ ¬p) → **satisfiable**: true when p, q, r are **all the same** (e.g. all T).
2. (p ∨ q ∨ r) ∧ (¬p ∨ ¬q ∨ ¬r) → **satisfiable**: needs at least one T **and** one F.
3. Both joined with ∧ → **unsatisfiable**: part 1 needs all the same, part 2 needs them NOT all the same.

<details><summary>🧪 Try: (p ∨ q) ∧ ¬p</summary>

Satisfiable: p = F, q = T.
</details>

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2021/22 Q3b] Determine whether each compound proposition is satisfiable. (4 marks)
**i.** (p → q) ∧ (p → ¬q) ∧ (¬p → q) ∧ (¬p → ¬q) **ii.** (p ↔ q) ∧ (¬p ↔ q)
<details><summary>✅ Answer</summary>

**i. Unsatisfiable.**
- (p → q) ∧ (p → ¬q) both true ⇒ p must be **F** (if p were T we'd need q and ¬q).
- (¬p → q) ∧ (¬p → ¬q) both true ⇒ ¬p must be **F**, i.e. p is **T**.
- p can't be both F and T, so no assignment works. *(Or: show all 4 truth-table rows are F.)*

**ii. Unsatisfiable.** p ↔ q needs q **the same** as p. ¬p ↔ q needs q **opposite** to p. Both can't hold.
| p | q | p↔q | ¬p↔q | (p↔q)∧(¬p↔q) |
|---|---|---|---|---|
| T | T | T | F | F |
| T | F | F | T | F |
| F | T | F | T | F |
| F | F | T | F | F |
</details>

## 11. Bit strings

> ⚪ **LOW: skip if short on time** · 🧩 **Standalone**: needs nothing before it · *rarely asked for logic (the same idea is asked in Sets §11)*

1 = T, 0 = F. Line the strings up and do **one column at a time**:
| Bits | OR (any 1) | AND (both 1) | XOR (exactly one 1) |
|---|---|---|---|
| 1, 1 | 1 | 1 | 0 |
| 1, 0 / 0, 1 | 1 | 0 | 1 |
| 0, 0 | 0 | 0 | 0 |

**Example (slide):**
```
      01 1011 0010 1001
      10 0010 1111 1001
XOR → 11 1001 1101 0000
OR  → 11 1011 1111 1001
AND → 00 0010 0010 1001
```

<details><summary>🧪 Try: 10110 and 11100</summary>

OR = 11110 · AND = 10100 · XOR = 01010
</details>

## 12. Evaluating propositions from data

> 🟡 **MEDIUM** · 🔗 **Needs first:** §2 · *📜 asked 2021/22, easy marks*

**How:** split the sentence into simple parts → look up each part in the data (T or F) → join them with the connective (§2).

**Example:** Ada is 20, Bola is 18, Chi is 25.
- "Ada is older than Bola **and** older than Chi": 20 > 18 **T**, 20 > 25 **F** → T ∧ F = **F**
- "**If** Chi is older than Ada, **then** Bola is the youngest": T → T = **T**

<details><summary>🧪 Try: "Bola is older than Ada if and only if Chi is younger than Ada"</summary>

18 > 20 **F**, 25 < 20 **F** → F ↔ F = **T**
</details>

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2021/22 Q1c] Find the truth value of each statement. (1 mark each)
Phones: **A** (256 MB RAM, 32 GB ROM, 8 MP camera) · **B** (288 MB, 64 GB, 4 MP) · **C** (128 MB, 32 GB, 5 MP).
i. C has more ROM or a higher resolution camera than B.
ii. B has more RAM, more ROM, and a higher resolution camera than A.
iii. If B has more RAM and more ROM than C, then it also has a higher resolution camera.
iv. A has more RAM than B if and only if B has more RAM than A.
<details><summary>✅ Answer</summary>

| | Working | Value |
|---|---|---|
| i | C ROM > B ROM: 32 > 64 **F**; C camera > B camera: 5 > 4 **T** → F ∨ T | **True** |
| ii | RAM 288 > 256 **T**; ROM 64 > 32 **T**; camera 4 > 8 **F** → T ∧ T ∧ F | **False** |
| iii | RAM 288 > 128 **T** ∧ ROM 64 > 32 **T** = T. Camera 4 > 5 **F** → T → F | **False** |
| iv | A > B RAM: 256 > 288 **F**; B > A RAM: **T** → F ↔ T | **False** |
</details>

## 13. Logic puzzles

> 🟡 **MEDIUM** · 🧩 **Standalone**: needs nothing before it · *📜 asked 2021/22 (2 marks)*

**How:** for each statement ask **"what must be true for them to say this?"** Try each possibility and throw out the ones that lead to a contradiction.

**Example (knights always tell the truth, knaves always lie):** A says "B is a knight." B says "We are opposite types."
- Try **A = knight** → B is a knight → B's claim "opposite types" would be true, but they're both knights. ✗ Contradiction.
- So **A = knave** → A's claim is false → B is a knave. Check: B's claim "opposite types" is false (both knaves), which fits a knave ✓.
- **Both are knaves.**

<details><summary>🧪 Try: A says "We are both knaves." What are A and B?</summary>

If A were a knight, A would be telling the truth, so A would be a knave. ✗ Contradiction.
So **A is a knave**, and the statement is false: they are NOT both knaves. A is a knave, so **B must be a knight**.
</details>

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2021/22 Q1d] Three professors are asked "Does everyone want coffee?" P1: "I do not know." P2: "I do not know." P3: "No, not everyone wants coffee." The hostess then gives coffee to the right professors. How did she figure it out? (2 marks)
<details><summary>✅ Answer</summary>

- If P1 did **not** want coffee, P1 would already know the answer is "No". P1 said "I don't know", so **P1 wants coffee**.
- Same reasoning: **P2 wants coffee**.
- P3 now knows P1 and P2 want coffee. If P3 also wanted it, P3 would answer "Yes". P3 said "No", so **P3 doesn't want coffee**.
- **She serves P1 and P2 only.**
</details>

---

## ✅ Check yourself
Tap each one to see the answer.

<details><summary>1. Is "x + 2 = 5" a proposition?</summary>

No. Its truth depends on x. Once x is given (e.g. x = 3) it becomes one.
</details>

<details><summary>2. When is p → q false?</summary>

Only when p is T and q is F.
</details>

<details><summary>3. Write "p only if q" in symbols.</summary>

p → q
</details>

<details><summary>4. Which is equivalent to p → q: converse, inverse or contrapositive?</summary>

The contrapositive, ¬q → ¬p. (The converse and inverse are equivalent to each other.)
</details>

<details><summary>5. How many rows does a truth table with variables p, q, r, s, t need?</summary>

2⁵ = 32
</details>

<details><summary>6. Negate p → q.</summary>

¬(p → q) ≡ p ∧ ¬q
</details>

<details><summary>7. Is p → q a tautology, contradiction or contingency?</summary>

A contingency: it's F in one row and T in the others.
</details>

<details><summary>8. Use De Morgan on ¬(p ∨ ¬q).</summary>

¬p ∧ q
</details>

<details><summary>9. Translate: "You get a bonus if you finish early" (b = bonus, f = finish early).</summary>

f → b ("q if p" means p → q)
</details>

<details><summary>10. Is (p ∧ q) → p a tautology?</summary>

Yes. If p ∧ q is T, then p is T, so it can never be T → F.
</details>
