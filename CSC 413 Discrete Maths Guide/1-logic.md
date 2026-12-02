# 1 · Logic (Propositional Logic)

[← back to the guide](README.md) · Slides: Compilation pp. 1–50 + `LOGIC.pdf` (part 2) · 🎥 [Prefer videos? Watch list here](1-logic-videos.md)

**Contents:** [Propositions](#1-propositions) · [Connectives](#2-the-6-connectives--truth-tables) · [Conditional →](#3-the-conditional--the-tricky-one) · [Translating English](#4-translating-english--logic) · [Converse / Contrapositive / Inverse](#5-converse-contrapositive-inverse) · [Tautology etc.](#6-tautology-contradiction-contingency) · [Equivalence laws](#7-logical-equivalences-the-laws) · [Proof by laws](#8-proving-with-the-laws) · [Satisfiability](#9-satisfiability) · [Bit strings](#10-bit-strings) · [Propositions from data](#11-evaluating-propositions-from-data-asked-202122) · [Logic puzzles](#12-logic-puzzles-asked-202122) · [✅ Check yourself](#-check-yourself)

---

## 🎯 What you must be able to DO (read this first)
This whole page boils down to these skills. Each one has a mini exam question. If you can answer it, move on. If not, open the section.

| # | Skill: "I can…" | Mini exam question | Answer | Learn it in |
|---|---|---|---|---|
| 1 | say whether a sentence is a proposition | Is "Close the door!" a proposition? | No (a command) | [§1](#1-propositions) |
| 2 | fill in a truth table for any connective | p = T, q = F: find p → q and p ↔ q | F, F | [§2](#2-the-6-connectives--truth-tables) |
| 3 | work out a bigger formula's value | p = F, q = T, r = F: (p ∨ q) ∧ ¬r | T ∧ T = **T** | [§2](#2-the-6-connectives--truth-tables) |
| 4 | turn "only if / sufficient / necessary / unless" into → | "You pass only if you study" (p, s) | p → s | [§3](#3-the-conditional--the-tricky-one) |
| 5 | translate an English sentence into symbols | "It's hot and not sunny" (h, s) | h ∧ ¬s | [§4](#4-translating-english--logic) |
| 6 | write the converse, contrapositive, inverse and say which is equivalent | Contrapositive of p → q? | ¬q → ¬p (the equivalent one) | [§5](#5-converse-contrapositive-inverse) |
| 7 | 📝 draw a full truth table and say tautology / contradiction / contingency | Classify p ∨ ¬p | tautology | [§6](#6-tautology-contradiction-contingency) |
| 8 | negate using De Morgan | ¬(p ∧ q) = ? | ¬p ∨ ¬q | [§7](#7-logical-equivalences-the-laws) |
| 9 | 📝 **prove an equivalence/tautology with the laws, naming each law** (asked most) | Show ¬(p → q) ≡ p ∧ ¬q | ¬(¬p ∨ q) → ¬¬p ∧ ¬q (De Morgan) → p ∧ ¬q (double negation) | [§8](#8-proving-with-the-laws) |
| 10 | say if a formula is satisfiable | Is p ∧ ¬p satisfiable? | No | [§9](#9-satisfiability) |
| 11 | do OR / AND / XOR on bit strings | 1100 XOR 1010 | 0110 | [§10](#10-bit-strings) |
| 12 | 📝 evaluate a sentence from a data table | (see the phones example) | | [§11](#11-evaluating-propositions-from-data-asked-202122) |
| 13 | 📝 solve a "who says what" logic puzzle | (see the professors example) | | [§12](#12-logic-puzzles-asked-202122) |

📝 = shows up as **theory** (written/solving). The rest usually come as **objectives**.

---

## 1. Propositions
**A proposition is a declarative sentence that is either TRUE or FALSE, but not both.**

| Sentence | Proposition? | Why |
|---|---|---|
| 2 + 3 = 7 | ✅ yes, **F** | it states a fact (a wrong one is still a proposition) |
| Julius Caesar was president of the US | ✅ yes, **F** | |
| 2 + 2 = 4 | ✅ yes, **T** | |
| What time is it? | ❌ | a question has no truth value |
| Be quiet! | ❌ | a command |
| How are you? | ❌ | a question |
| The difference of two primes. | ❌ | not a sentence that claims anything |
| x + 1 = 2 | ❌ | depends on x (becomes one once x is given) |

> These are **Questions 1 & 2 from the class quiz** (Questions.pdf). The answers above are the lecturer's.

### Atomic vs compound propositions
**Atomic proposition** = one simple statement that can't be broken into smaller statements. We give each one a letter (p, q, r, s…).

| Letter | Atomic proposition | Truth value |
|---|---|---|
| p | "It is raining." | (say) T |
| q | "I carry an umbrella." | (say) F |
| r | "Lagos is in Nigeria." | T |

**Compound proposition** = two or more atomic ones joined with **connectives** (¬ ∧ ∨ ⊕ → ↔, explained in §2).

| English | In symbols | How to get its truth value (p = T, q = F) |
|---|---|---|
| "It is **not** raining." | ¬p | ¬T = **F** |
| "It is raining **and** I carry an umbrella." | p ∧ q | T ∧ F = **F** |
| "It is raining **or** I carry an umbrella." | p ∨ q | T ∨ F = **T** |
| "**If** it is raining **then** I carry an umbrella." | p → q | T → F = **F** |

👉 **How to spot them:** if the sentence has "and / or / not / if…then / if and only if" joining two claims, it's **compound**. If it's just one claim, it's **atomic**.

### Logic only looks at T/F, not meaning
Propositional logic doesn't care what the sentences are *about*. Only whether each part is T or F.
- p = "Clinton was president" (T), q = "Lions like to sleep" (T).
- p ∧ q = T ∧ T = **T**. Logic happily joins them even though they have nothing to do with each other.
- Same with "2 + 2 = 4 and the sky is blue": T ∧ T = **T**.

---

## 2. The 6 connectives + truth tables

| Name | Symbol | Read as | Java | True when… |
|---|---|---|---|---|
| Negation | ¬p | not p | `!p` | p is false |
| Conjunction | p ∧ q | p and q | `p && q` | **both** true |
| Disjunction | p ∨ q | p or q | `p \|\| q` | **at least one** true |
| Exclusive or | p ⊕ q | p xor q | `p != q` | **exactly one** true |
| Conditional | p → q | if p then q | `!p \|\| q` | **false only when T → F** |
| Biconditional | p ↔ q | p if and only if q | `p == q` | **same** truth value |

**Each connective with a real example.** Let p = "I passed" and q = "I'm happy".

| Connective | English | When is it TRUE? | Example values → result |
|---|---|---|---|
| ¬p | "I did **not** pass" | when p is F | p = T → ¬p = **F** |
| p ∧ q | "I passed **and** I'm happy" | both happened | p = T, q = F → **F** (I'm not happy) |
| p ∨ q | "I passed **or** I'm happy" | at least one happened | p = F, q = T → **T** |
| p ⊕ q | "**Either** I passed **or** I'm happy, **not both**" | exactly one happened | p = T, q = T → **F** (both happened) |
| p → q | "**If** I passed **then** I'm happy" | only fails when I passed but I'm NOT happy | p = T, q = F → **F** · p = F, q = F → **T** |
| p ↔ q | "I'm happy **if and only if** I passed" | both same (both T or both F) | p = F, q = F → **T** |

**All in one table (learn this):**

| p | q | ¬p | p∧q | p∨q | p⊕q | p→q | p↔q |
|---|---|---|---|---|---|---|---|
| T | T | F | **T** | T | F | **T** | **T** |
| T | F | F | F | T | **T** | **F** | F |
| F | T | T | F | T | **T** | **T** | F |
| F | F | T | F | **F** | F | **T** | **T** |

**Memory tricks:**
- ∧ is T only in row 1. ∨ is F only in row 4. **→ is F only in row 2 (T→F).**
- ↔ is the **opposite** of ⊕ (that's the slide's question "which operator is the opposite of ↔?" → **XOR**).
- ¬ is **unary** (one input), the rest are **binary** (two inputs). Example: ¬p needs only p, while p ∧ q needs both p and q.
- **Evaluating a bigger one, step by step.** p = T, q = F, r = T. Find (p ∨ q) → ¬r:
  1. p ∨ q = T ∨ F = **T**
  2. ¬r = ¬T = **F**
  3. T → F = **F**. So the whole thing is **F**.
  (Order: brackets first, then ¬, then ∧, then ∨, then →, then ↔.)
- In this course, "or" means the **inclusive** ∨, not ⊕.
- **English "or" ≠ logical ∨ (slide caveat):** "4 + 5 = 9 or Nigeria is in Europe" is **T** in logic (one part is T), but it sounds nonsensical in English. Logic only looks at truth values, not meaning.
- **Exclusive or** example: "The entrée is served with soup or salad" (you can't have both) → ⊕.
- **Parity remark (slide):** combining only ¬ and ⊕ can never give a column with **3 T's and 1 F** (like ∨ or →). You need other operators for that.
- **Rows in a truth table = 2ⁿ** for n variables (2 vars → 4, 3 → 8, 4 → 16, 5 → 32).

---

## 3. The conditional → (the tricky one)
**p → q is false ONLY when p is true and q is false.** p = hypothesis / antecedent / premise, q = conclusion / consequence.

Think of it as a **promise**: "If you get 100% in the exam (p), you'll get an A (q)."
| p | q | Promise broken? | p → q |
|---|---|---|---|
| got 100% | got A | no | T |
| got 100% | no A | **yes, cheated!** | **F** |
| not 100% | got A | no (promise says nothing) | T |
| not 100% | no A | no | T |

- **Why F → F is True:** "If 0 = 1 then 3 = 9" is TRUE: from 0 = 1 you can derive 1 = 2, then 3 = 6, then 0 = 3, add them: 3 = 9. A false premise can "prove" anything.
- **No cause and effect needed:** "If you study well then 5 × 5 = 25" is always T (the conclusion is true).
- **Programming `if` is different:** `if p then S` just runs S when p is true. It isn't a true/false statement.

**Ways to say p → q** (very examinable):
| Same order | Reversed order (still p → q!) |
|---|---|
| if p then q | q if p |
| p implies q | q whenever p |
| if p, q | **q is necessary for p** |
| **p only if q** | |
| **p is sufficient for q** | |

> ⚠ **"p only if q" = p → q**, NOT q → p. Trick: add "is true": "p is true only if q is true."

**Every phrase with an example.** p = "you pass", q = "you study". All of these mean **p → q** (pass → study):
| Phrase | Example sentence |
|---|---|
| if p then q | "If you pass, then you studied." |
| q if p | "You studied if you passed." |
| p implies q | "Passing implies you studied." |
| q whenever p | "You studied whenever you passed." |
| **p only if q** | "You pass **only if** you study." (no study → no pass) |
| **p is sufficient for q** | "Passing is **enough** to know you studied." |
| **q is necessary for p** | "Studying is **needed** to pass." |

**Quick test:** "You can vote only if you are 18." Let v = vote, e = 18.
"v only if e" → **v → e**. (Being 18 doesn't force you to vote, so it is NOT e → v.)

**"unless":** "p unless q" = **¬q → p**. Example: "I'll go out unless it rains" = "if it doesn't rain, I'll go out" = ¬r → g.

---

## 4. Translating English → logic
1. Find the atomic propositions and give them letters.
2. Find the connective words (and, or, not, if…then, only if, unless).
3. Write the formula.

**Example (slide):** "You can access the Internet from campus **only if** you are a CS major **or** you are **not** a freshman."
a = access the Internet, c = CS major, f = freshman → **a → (c ∨ ¬f)**

**Example (slide):** "The automated reply cannot be sent **when** the file system is full."
p = reply can be sent, q = file system is full → **q → ¬p**

**Example (slide):** p = "Cruise ships only go on big rivers", q = "Cruise ships go on the Hudson", r = "The Hudson is a big river".
"If cruise ships only go on big rivers and go on the Hudson, then the Hudson is a big river" → **(p ∧ q) → r**

**Uses of logic:** translating English, logic puzzles, Boolean searches, **logic circuits** (Claude Shannon, 1938), **system specifications**.

---

## 5. Converse, Contrapositive, Inverse
Start from **p → q**:

| Name | Form | Same truth value as p → q? |
|---|---|---|
| **Contrapositive** | ¬q → ¬p | ✅ **YES (always equivalent)** |
| Converse | q → p | ❌ no |
| Inverse | ¬p → ¬q | ❌ no |

- **Converse ≡ Inverse** (they're contrapositives of each other).
- Example: p → q = "If Donald is a duck then Donald is a bird."
  - Converse: "If Donald is a bird then Donald is a duck." (not the same!)
  - Contrapositive: "If Donald is not a bird then Donald is not a duck." (same)
  - Inverse: "If Donald is not a duck then Donald is not a bird."

**Proof by truth table** (identical last columns = equivalent):
| p | q | p→q | ¬q | ¬p | ¬q→¬p | q→p |
|---|---|---|---|---|---|---|
| T | T | **T** | F | F | **T** | T |
| T | F | **F** | T | F | **F** | T ← differs |
| F | T | **T** | F | T | **T** | F ← differs |
| F | F | **T** | T | T | **T** | T |

p→q and ¬q→¬p have identical columns, so they're equivalent. q→p differs in rows 2 and 3, so it's NOT equivalent.

---

## 6. Tautology, Contradiction, Contingency
| Term | Meaning | Example |
|---|---|---|
| **Tautology** | always **T** (every row) | p ∨ ¬p |
| **Contradiction** | always **F** | p ∧ ¬p |
| **Contingency** | sometimes T, sometimes F | p → q |

**See it with tables:**
| p | ¬p | p ∨ ¬p (tautology) | p ∧ ¬p (contradiction) |
|---|---|---|---|
| T | F | **T** | **F** |
| F | T | **T** | **F** |

- p ∨ ¬p in words: "It's raining or it's not raining" is always true, whatever the weather.
- p ∧ ¬p in words: "It's raining and it's not raining" is always false.
- p → q is a contingency: it's F in the row p = T, q = F, and T in the other rows (see §2).

**Show [¬p ∧ (p ∨ q)] → q is a tautology (truth table):**
| p | q | ¬p | p∨q | ¬p∧(p∨q) | [¬p∧(p∨q)]→q |
|---|---|---|---|---|---|
| T | T | F | T | F | **T** |
| T | F | F | T | F | **T** |
| F | T | T | T | T | **T** |
| F | F | T | F | F | **T** |
The last column is all T, so it's a **tautology**.

- **Logical equivalence:** p ≡ q (also written p ⇔ q) when **p ↔ q is a tautology**, i.e. identical last columns.
- **In code:** tautologies and contradictions usually mean bad design. E.g. `while (x <= 3 || x > 3)` is always true, and `if (x > y) if (x == y)` can never run.

---

## 7. Logical equivalences (the laws)
| Law | Formulas |
|---|---|
| Identity | p ∧ T ≡ p · p ∨ F ≡ p |
| Domination | p ∨ T ≡ T · p ∧ F ≡ F |
| Idempotent | p ∨ p ≡ p · p ∧ p ≡ p |
| Double negation | ¬(¬p) ≡ p |
| Commutative | p ∨ q ≡ q ∨ p · p ∧ q ≡ q ∧ p |
| Associative | (p ∨ q) ∨ r ≡ p ∨ (q ∨ r) · same for ∧ |
| Distributive | p ∨ (q ∧ r) ≡ (p ∨ q) ∧ (p ∨ r) · p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) |
| **De Morgan** | **¬(p ∧ q) ≡ ¬p ∨ ¬q · ¬(p ∨ q) ≡ ¬p ∧ ¬q** |
| Absorption | p ∨ (p ∧ q) ≡ p · p ∧ (p ∨ q) ≡ p |
| Negation | p ∨ ¬p ≡ T · p ∧ ¬p ≡ F |

**The laws in plain English** (p = "I'm hungry", q = "I'm tired"):
| Law | Example | Why it makes sense |
|---|---|---|
| Identity | p ∧ T ≡ p | "I'm hungry AND (something true)" depends only on whether I'm hungry |
| Domination | p ∨ T ≡ T | "I'm hungry OR 2+2=4" is always true, because one side is already T |
| Idempotent | p ∨ p ≡ p | "I'm hungry or I'm hungry" just means "I'm hungry" |
| Double negation | ¬(¬p) ≡ p | "It's not true that I'm not hungry" = "I'm hungry" |
| Commutative | p ∧ q ≡ q ∧ p | "hungry and tired" = "tired and hungry" |
| Distributive | p ∧ (q ∨ r) ≡ (p ∧ q) ∨ (p ∧ r) | works like a(b + c) = ab + ac in algebra |
| **De Morgan** | ¬(p ∧ q) ≡ ¬p ∨ ¬q | "NOT (hungry and tired)" = "not hungry OR not tired" (at least one is missing) |
| **De Morgan** | ¬(p ∨ q) ≡ ¬p ∧ ¬q | "NOT (hungry or tired)" = "not hungry AND not tired" (neither) |
| Absorption | p ∨ (p ∧ q) ≡ p | "hungry, or hungry and tired" = just "hungry" |
| Negation | p ∧ ¬p ≡ F | "hungry and not hungry" can never be true |

**De Morgan trick:** move the ¬ inside, then **flip ∧ ↔ ∨**. Example: ¬(¬a ∨ b) ≡ ¬¬a ∧ ¬b ≡ a ∧ ¬b.

**Conditional & biconditional equivalences:**
| | |
|---|---|
| **p → q ≡ ¬p ∨ q** ⭐ | **p ↔ q ≡ (p → q) ∧ (q → p)** ⭐ |
| p → q ≡ ¬q → ¬p | p ↔ q ≡ ¬p ↔ ¬q |
| p ∨ q ≡ ¬p → q | p ↔ q ≡ (p ∧ q) ∨ (¬p ∧ ¬q) |
| p ∧ q ≡ ¬(p → ¬q) | ¬(p ↔ q) ≡ p ↔ ¬q |
| **¬(p → q) ≡ p ∧ ¬q** | |
| (p → q) ∧ (p → r) ≡ p → (q ∧ r) | (p → r) ∧ (q → r) ≡ (p ∨ q) → r |
| (p → q) ∨ (p → r) ≡ p → (q ∨ r) | (p → r) ∨ (q → r) ≡ (p ∧ q) → r |

**The two starred ones in words:**
- **p → q ≡ ¬p ∨ q:** "If it rains, the ground is wet" = "**Either** it doesn't rain **or** the ground is wet." Both rule out the same single case: rain with a dry ground.
- **¬(p → q) ≡ p ∧ ¬q:** the opposite of "if it rains, the ground is wet" is "it rains **and** the ground is **not** wet."

> Only ¬ and ∨ are really needed: everything else can be written with them. The others are for convenience.

---

## 8. Proving with the laws
Same tautology as §6, now **by proof** (each line names the law used):
```
[¬p ∧ (p ∨ q)] → q
≡ [(¬p ∧ p) ∨ (¬p ∧ q)] → q     Distributive
≡ [F ∨ (¬p ∧ q)] → q            Negation   (¬p ∧ p ≡ F)
≡ [¬p ∧ q] → q                  Identity   (F ∨ x ≡ x)
≡ ¬[¬p ∧ q] ∨ q                 p → q ≡ ¬p ∨ q
≡ [¬(¬p) ∨ ¬q] ∨ q              De Morgan
≡ [p ∨ ¬q] ∨ q                  Double negation
≡ p ∨ [¬q ∨ q]                  Associative
≡ p ∨ [q ∨ ¬q]                  Commutative
≡ p ∨ T                         Negation
≡ T                             Domination   ∎
```

**Shortcut example:** why is (p → p) ∨ (¬(s ∧ r) ∨ ¬t) ∨ (¬q → r) a tautology?
Because **p → p is always T**, and **T ∨ anything = T** (Domination). You don't need a 32-row table.

**In-class exercises (solved):**
1. *"I don't drink and drive" ≡ "If I drink, then I don't drive"*: let d = drink, v = drive.
   ¬(d ∧ v) ≡ ¬d ∨ ¬v (De Morgan) ≡ d → ¬v (since p → q ≡ ¬p ∨ q) ✅
2. *Java method for (p → q) ↔ r:*
   ```java
   static boolean f(boolean p, boolean q, boolean r) {
       return (!p || q) == r;     // p → q is (!p || q);  ↔ is ==
   }
   ```

---

## 9. Satisfiability
- **Satisfiable:** at least ONE assignment of T/F makes it true (that assignment is a **solution**).
- **Unsatisfiable:** false for EVERY assignment (= its negation is a tautology).
- To show unsatisfiable you must rule out **every** row.

**Simple examples first:**
| Formula | Satisfiable? | Why |
|---|---|---|
| p ∧ q | ✅ yes | p = T, q = T makes it T (that's a solution) |
| p ∧ ¬p | ❌ no | p can't be both T and F |
| p → q | ✅ yes | e.g. p = F, q = F gives T |
| (p ∨ q) ∧ ¬p ∧ ¬q | ❌ no | ¬p and ¬q force p = F, q = F, then p ∨ q = F |

**In-class exercise (solved):**
1. (p ∨ ¬q) ∧ (q ∨ ¬r) ∧ (r ∨ ¬p): **satisfiable**. True when p, q, r all have the **same** value (e.g. all T).
2. (p ∨ q ∨ r) ∧ (¬p ∨ ¬q ∨ ¬r): **satisfiable**. True when at least one is T **and** at least one is F.
3. Both of the above joined with ∧: **unsatisfiable**. Part 1 needs all the same, part 2 needs them NOT all the same. Impossible.

---

## 10. Bit strings
1 = True, 0 = False. Apply the operator **bit by bit**:
```
      01 1011 0010 1001
      10 0010 1111 1001
XOR → 11 1001 1101 0000
OR  → 11 1011 1111 1001
AND → 00 0010 0010 1001
```
**How to do it:** line the two strings up and look at one column at a time.
| Bits | OR (at least one 1) | AND (both 1) | XOR (exactly one 1) |
|---|---|---|---|
| 1, 1 | 1 | 1 | 0 |
| 1, 0 | 1 | 0 | 1 |
| 0, 1 | 1 | 0 | 1 |
| 0, 0 | 0 | 0 | 0 |

Small example: 1100 and 1010 → OR = **1110**, AND = **1000**, XOR = **0110**.

---

## 11. Evaluating propositions from data (asked 2021/22)
**Method:** split the sentence into atomic parts, find each part's T/F from the data, then apply the connective.
Phones: A (256 MB RAM, 32 GB ROM, 8 MP) · B (288, 64, 4) · C (128, 32, 5)
- "C has more ROM **or** a higher-resolution camera than B": 32 > 64 is F, 5 > 4 is T → F ∨ T = **T**
- "**If** B has more RAM and more ROM than C, **then** it has a higher-resolution camera": (T ∧ T) → (4 > 5 = F) → T → F = **F**

## 12. Logic puzzles (asked 2021/22)
**Method:** for each person's statement, ask "what must be true for them to say this?"
*Three professors are asked "Does everyone want coffee?" P1: "I don't know." P2: "I don't know." P3: "No, not everyone wants coffee."*
- If P1 did NOT want coffee, P1 would know the answer is "No". P1 says "I don't know", so **P1 wants coffee**.
- Same reasoning for P2: **P2 wants coffee**.
- P3 knows P1 and P2 both want it. If P3 wanted it too, P3 would say "Yes". P3 says "No", so **P3 doesn't want coffee**.
- **The hostess gives coffee to P1 and P2 only.**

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
