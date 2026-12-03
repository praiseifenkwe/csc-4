# 1 · Logic (Propositional Logic)

[← back to the guide](README.md) · Slides: Compilation pp. 1–50 + `LOGIC.pdf` (part 2)
> **What this topic is, in one line:** you take statements that are True or False, join them with symbols (and, or, not, if…then), and work out whether the result is True or False.
>
> **How this page works:**
> **Part A** = the 4 things you must KNOW (the toolkit). Learn them once, because every question uses them.
> **Part B** = the 11 things they can ask you to DO. Each task shows: 🗣 what the question looks like → 🪜 the steps → ✍ a worked example → 🧪 one for you (tap to check) → 📜 **the real past questions on it**, with answers.

> **Priority key:** 🔴 top priority, do first · 🟡 medium · ⚪ low, skip if short on time · 🧩 standalone (start anywhere) · 🔗 needs another section first
> **Fast path:** read only the 🔴 sections, in order. Then 🟡 if you have time.

**Part A · Toolkit:** [A1 Proposition](#a1-what-a-proposition-is) · [A2 The 6 symbols](#a2-the-6-symbols-and-their-truth-tables) · [A3 The → arrow](#a3-the-arrow--ifthen-the-tricky-one) · [A4 The laws](#a4-the-laws-reference-card)

**Part B · Tasks:**
| # | Task | Usually |
|---|---|---|
| 1 | [Is it a proposition?](#task-1-is-it-a-proposition) | 🅾 objective |
| 2 | [Work out the T/F value of a formula](#task-2-work-out-the-tf-value-of-a-formula) | 🅾 |
| 3 | [Build a truth table + say tautology / contradiction / contingency](#task-3-build-a-truth-table) | 📝 theory |
| 4 | [Translate English → symbols](#task-4-translate-english--symbols) | 🅾 + 📝 |
| 5 | [Write the converse, contrapositive, inverse](#task-5-converse-contrapositive-inverse) | 🅾 |
| 6 | [Show two formulas are equivalent with a truth table](#task-6-show-two-formulas-are-equivalent-truth-table) | 📝 |
| 7 | [⭐ Prove with the laws (no truth table)](#task-7-prove-with-the-laws-no-truth-table) | 📝 📜 asked 2019/20 |
| 8 | [Is it satisfiable?](#task-8-is-it-satisfiable) | 📝 📜 asked 2021/22 |
| 9 | [Bit strings (OR / AND / XOR)](#task-9-bit-string-operations) | 🅾 |
| 10 | [Evaluate a sentence from a data table](#task-10-evaluate-a-sentence-from-data) | 📝 📜 asked 2021/22 |
| 11 | [Solve a logic puzzle](#task-11-logic-puzzles) | 📝 📜 asked 2021/22 |

---

# PART A · The toolkit (know these)

## A1. What a proposition is

> 🟡 **MEDIUM** · 🧩 **Standalone**: needs nothing before it · *quick, used in objectives*

**A proposition = a sentence that is either TRUE or FALSE (not both).** We name them with letters: p, q, r…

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
- **Compound** = statements joined with symbols: p ∧ q = "It is raining **and** I carry an umbrella".
- Logic only cares about **T/F, not meaning**. "Clinton was president (T) and lions like to sleep (T)" = T ∧ T = **T**, even though they're unrelated. Same for "4 + 5 = 9 **or** Nigeria is in Europe" = T ∨ F = **T**. It sounds silly in English but is fine in logic.

## A2. The 6 symbols and their truth tables

> 🔴 **TOP PRIORITY** · 🧩 **Standalone**: needs nothing before it · *every other part uses this table*

Example: p = "I passed", q = "I'm happy".

| Symbol | Name | Say it | TRUE when… | Example |
|---|---|---|---|---|
| ¬p | negation | not p | p is F | "I did **not** pass" |
| p ∧ q | conjunction | p and q | **both** T | "I passed **and** I'm happy" |
| p ∨ q | disjunction | p or q | **at least one** T | "I passed **or** I'm happy (or both)" |
| p ⊕ q | exclusive or | p xor q | **exactly one** T | "Soup **or** salad, not both" |
| p → q | conditional | if p then q | **F only when T → F** | "If I passed, then I'm happy" |
| p ↔ q | biconditional | p if and only if q | **both the same** | "I'm happy if and only if I passed" |

**The master truth table (memorise this one table):**
| p | q | ¬p | p∧q | p∨q | p⊕q | p→q | p↔q |
|---|---|---|---|---|---|---|---|
| T | T | F | **T** | T | F | **T** | **T** |
| T | F | F | F | T | **T** | **F** | F |
| F | T | T | F | T | **T** | **T** | F |
| F | F | T | F | **F** | F | **T** | **T** |

**How to remember it:**
- ∧ is T **only in row 1**. ∨ is F **only in row 4**. → is F **only in row 2** (T → F).
- ↔ is the **opposite of ⊕**. (Slide question: "which operator is the opposite of ↔?" → **XOR**.)
- "or" in this course means ∨ (inclusive) unless it says "but not both".
- ¬ takes one input (**unary**). The others take two (**binary**).
- Java: ¬ `!p` · ∧ `p && q` · ∨ `p || q` · ⊕ `p != q` · → `!p || q` · ↔ `p == q`
- **Order (like BODMAS):** brackets → ¬ → ∧ → ∨ → → → ↔
- Parity remark (slide): using only ¬ and ⊕ you can never get a column with 3 T's and 1 F.

## A3. The arrow → (if…then): the tricky one

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** A2 · *the trickiest symbol, used everywhere*

**p → q is FALSE in only one case: p is T and q is F.** Everything else is T.

Think of it as a **promise**: "If you score 100% (p), you'll get an A (q)."
| You scored 100%? | Got an A? | Was the promise broken? | p → q |
|---|---|---|---|
| yes | yes | no | T |
| yes | **no** | **yes, broken** | **F** |
| no | yes | no (the promise says nothing about this case) | T |
| no | no | no | T |

- "If 0 = 1 then 3 = 9" is **TRUE** (F → F). A false start "proves" anything.
- "If you study then 5 × 5 = 25" is **TRUE** (the conclusion is T). No cause and effect is needed.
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

⚠ **"p only if q" is p → q, NOT q → p.** Trick: "You can vote only if you're 18" is vote → 18. Being 18 doesn't force you to vote.

## A4. The laws (reference card)

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** A2, A3 · *you need the 6 key laws for Task 7*

You **use** these in Task 7. You don't need to understand proofs of them, just recognise each one.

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

**Arrow laws (the ⭐ ones are used constantly):**
| | |
|---|---|
| ⭐ **p → q ≡ ¬p ∨ q** (call it "implication law") | ⭐ **p ↔ q ≡ (p → q) ∧ (q → p)** |
| ⭐ **¬(p → q) ≡ p ∧ ¬q** | p ↔ q ≡ (p ∧ q) ∨ (¬p ∧ ¬q) |
| p → q ≡ ¬q → ¬p (contrapositive) | p ↔ q ≡ ¬p ↔ ¬q |
| p ∨ q ≡ ¬p → q | ¬(p ↔ q) ≡ p ↔ ¬q |
| p ∧ q ≡ ¬(p → ¬q) | |
| (p → q) ∧ (p → r) ≡ p → (q ∧ r) | (p → r) ∧ (q → r) ≡ (p ∨ q) → r |
| (p → q) ∨ (p → r) ≡ p → (q ∨ r) | (p → r) ∨ (q → r) ≡ (p ∧ q) → r |

In words: "If it rains, the ground is wet" = "**Either** it doesn't rain **or** the ground is wet" (p → q ≡ ¬p ∨ q).
(Fact: only ¬ and ∨ are truly needed, since every other symbol can be rewritten with them.)

---

# PART B · The tasks (what they ask you to DO)

## Task 1: Is it a proposition?

> 🟡 **MEDIUM** · 🔗 **Needs first:** A1 · *easy objective marks*

🗣 **They ask:** "Which of these is a proposition?" or "Which are propositions? Give the truth value of those that are."

🪜 **Steps:** ask "Can I answer this with True or False?"
- Question, command, or has an unknown x → ❌ not a proposition.
- Otherwise → ✅, and give its T/F.

✍ **Example:** "Lagos is in Ghana." ✅, **F**. · "Open the window." ❌ (command). · "x > 5" ❌ (depends on x).

<details><summary>🧪 Your turn: "5 is a prime number" · "Is 5 prime?" · "y + 2 = 7"</summary>

✅ (T) · ❌ question · ❌ depends on y
</details>

---

## Task 2: Work out the T/F value of a formula

> 🟡 **MEDIUM** · 🔗 **Needs first:** A2 · *the basic skill under Tasks 3, 8, 10*

🗣 **They ask:** "If p is true, q is false and r is true, find the truth value of (p ∨ q) → ¬r."

🪜 **Steps:**
1. Write the T/F under each letter.
2. Work **inside brackets first**, then ¬, then ∧ / ∨, then →, then ↔.
3. Use the master table (A2) for each symbol.

✍ **Example:** p = T, q = F, r = T. Find (p ∨ q) → ¬r.
```
p ∨ q = T ∨ F = T
¬r    = ¬T    = F
T → F         = F      ← answer: FALSE
```

<details><summary>🧪 Your turn: p = T, q = F, r = F. Find (p → q) ∨ (q ↔ r).</summary>

p → q = T → F = F · q ↔ r = F ↔ F = T · F ∨ T = **T**
</details>

---

## Task 3: Build a truth table

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** A2, Task 2 · *theory staple*

🗣 **They ask:** "Construct the truth table for [¬p ∧ (p ∨ q)] → q" and often "Is it a tautology?"

**The three words:**
| Word | Meaning | Example |
|---|---|---|
| **Tautology** | last column ALL **T** | p ∨ ¬p ("raining or not raining") |
| **Contradiction** | last column ALL **F** | p ∧ ¬p ("raining and not raining") |
| **Contingency** | a mix of T and F | p → q |

🪜 **Steps:**
1. **Count the letters** n → you need **2ⁿ rows** (2 letters → 4, 3 → 8, 4 → 16, 5 → 32).
2. **Fill the letter columns** in this pattern so you never miss a row:
   - 2 letters: p = T T F F, q = T F T F
   - 3 letters: p = TTTT FFFF, q = TT FF TT FF, r = T F T F T F T F
3. **Add one column per piece**, from the inside out (e.g. ¬p, then p ∨ q, then ¬p ∧ (p ∨ q), then the whole thing).
4. Fill each column using the master table, **row by row**.
5. **Look at the last column and write a conclusion sentence:** "All T, so it is a tautology."

✍ **Example:** [¬p ∧ (p ∨ q)] → q
| p | q | ¬p | p∨q | ¬p∧(p∨q) | [¬p∧(p∨q)] → q |
|---|---|---|---|---|---|
| T | T | F | T | F | **T** |
| T | F | F | T | F | **T** |
| F | T | T | T | T | **T** |
| F | F | T | F | F | **T** |
**The last column is all T, so it is a tautology.**

<details><summary>🧪 Your turn: truth table for p → (p ∨ q). Tautology?</summary>

| p | q | p∨q | p→(p∨q) |
|---|---|---|---|
| T | T | T | T |
| T | F | T | T |
| F | T | T | T |
| F | F | F | T (F → F) |
All T → **tautology**.
</details>

<details><summary>🧪 Your turn: classify p ∧ ¬p and p → q.</summary>

p ∧ ¬p: contradiction (always F). p → q: contingency (F only in row T, F).
</details>

💡 In code, a tautology or contradiction usually means a bug: `while (x <= 3 || x > 3)` is always true, and `if (x > y) if (x == y)` can never run.

---

## Task 4: Translate English → symbols

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** A2, A3 · *objectives + leads into Predicates §8*

🗣 **They ask:** "Let p = …, q = …. Write the following in symbols: …" (or the reverse: symbols → English).

🪜 **Steps:**
1. **Give a letter to each simple statement.** Always make the letter the **positive** version ("I am a freshman", not "not a freshman").
2. **Circle the joining words** and swap them for symbols: and/but → ∧ · or → ∨ · not → ¬ · if…then / only if / sufficient / necessary / unless → → (use the A3 table) · if and only if → ↔
3. **Write the formula, with brackets** around each side of the main →.

✍ **Example (slide):** "You can access the Internet from campus **only if** you are a CS major **or** you are **not** a freshman."
- a = you can access the Internet, c = you are a CS major, f = you are a freshman
- "a only if (c or not f)" → **a → (c ∨ ¬f)**

✍ **Example (slide):** "The automated reply cannot be sent **when** the file system is full." p = reply can be sent, q = file system is full → **q → ¬p** ("when" = "if").

✍ **Example (slide):** p = cruise ships only go on big rivers, q = cruise ships go on the Hudson, r = the Hudson is a big river. "If cruise ships only go on big rivers and go on the Hudson, then the Hudson is a big river" → **(p ∧ q) → r**

<details><summary>🧪 Your turn: "I'll go to the party unless I'm tired" (g, t)</summary>

¬t → g
</details>

<details><summary>🧪 Your turn: "You cannot ride the roller coaster if you are under 4 feet tall unless you are older than 16" (r = ride, u = under 4 ft, s = older than 16)</summary>

(u ∧ ¬s) → ¬r
</details>

(Uses of logic, from the slides: translating English, logic puzzles, Boolean searches, logic circuits (Shannon, 1938), system specifications.)

---

## Task 5: Converse, contrapositive, inverse

> 🟡 **MEDIUM** · 🔗 **Needs first:** A3 · *one objective, quick to learn*

🗣 **They ask:** "Write the converse / contrapositive / inverse of: If it rains, the match is cancelled." or "Which is equivalent to p → q?"

🪜 **Steps:** start from p → q and apply the recipe:
| Name | Recipe | Form | Same as p → q? |
|---|---|---|---|
| **Converse** | **swap** | q → p | ❌ |
| **Inverse** | **negate both** | ¬p → ¬q | ❌ |
| **Contrapositive** | **swap AND negate** | ¬q → ¬p | ✅ **always** |

(Converse ≡ Inverse, because they're contrapositives of each other.)

✍ **Example (slide):** "If Donald is a duck, then Donald is a bird."
- Converse: If Donald is a bird, then Donald is a duck. ❌ (not the same)
- Inverse: If Donald is not a duck, then Donald is not a bird. ❌
- Contrapositive: If Donald is not a bird, then Donald is not a duck. ✅ (same meaning)

<details><summary>🧪 Your turn: "If it rains, the match is cancelled."</summary>

Converse: If the match is cancelled, it rains. · Inverse: If it doesn't rain, the match is not cancelled. · Contrapositive: If the match is not cancelled, it did not rain. (Only the contrapositive is equivalent.)
</details>

---

## Task 6: Show two formulas are equivalent (truth table)

> 🟡 **MEDIUM** · 🔗 **Needs first:** Task 3 · *same skill as Task 3*

🗣 **They ask:** "Show that p → q and ¬q → ¬p are logically equivalent." (≡ means "same truth value in every row")

🪜 **Steps:**
1. Build ONE truth table with a column for each formula (as in Task 3).
2. Compare the two final columns.
3. Conclude: **identical → equivalent**. If any row differs → **not equivalent** (point to that row).

✍ **Example:**
| p | q | p→q | ¬q | ¬p | ¬q→¬p | q→p |
|---|---|---|---|---|---|---|
| T | T | **T** | F | F | **T** | T |
| T | F | **F** | T | F | **F** | T ← differs |
| F | T | **T** | F | T | **T** | F ← differs |
| F | F | **T** | T | T | **T** | T |
"The columns for p → q and ¬q → ¬p are identical, so **p → q ≡ ¬q → ¬p**. The q → p column differs in rows 2 and 3, so the converse is **not** equivalent."

<details><summary>🧪 Your turn: are ¬(p ∧ q) and ¬p ∨ ¬q equivalent?</summary>

| p | q | p∧q | ¬(p∧q) | ¬p | ¬q | ¬p∨¬q |
|---|---|---|---|---|---|---|
| T | T | T | F | F | F | F |
| T | F | F | T | F | T | T |
| F | T | F | T | T | F | T |
| F | F | F | T | T | T | T |
Identical columns → **equivalent** (this is De Morgan's law).
</details>

---

## Task 7: Prove with the laws (no truth table)

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** A4 · *📜 asked 2019/20 (4 marks)*

🗣 **They ask:** "**Without using a truth table**, show that [¬p ∧ (p ∨ q)] → q is a tautology" or "…show that A ≡ B."

🪜 **Steps:**
1. **Get rid of every →** first, using **p → q ≡ ¬p ∨ q**.
2. **Push every ¬ inside** using **De Morgan** (and cancel ¬¬ with double negation).
3. **Tidy up** with distributive / commutative / associative until you see **p ∨ ¬p (= T)** or **p ∧ ¬p (= F)**.
4. Finish with **Domination / Identity**.
5. ✍ Write **one step per line** with the **law's name** beside it. That's where the marks are.
- Tautology → end at **T**. Equivalence → start from the left side and end at the right side.

✍ **Example (the slide one):**
```
[¬p ∧ (p ∨ q)] → q
≡ [(¬p ∧ p) ∨ (¬p ∧ q)] → q     Distributive
≡ [F ∨ (¬p ∧ q)] → q            Negation   (¬p ∧ p ≡ F)
≡ (¬p ∧ q) → q                  Identity   (F ∨ x ≡ x)
≡ ¬(¬p ∧ q) ∨ q                 Implication (p → q ≡ ¬p ∨ q)
≡ (¬¬p ∨ ¬q) ∨ q                De Morgan
≡ (p ∨ ¬q) ∨ q                  Double negation
≡ p ∨ (¬q ∨ q)                  Associative
≡ p ∨ T                         Negation   (¬q ∨ q ≡ T)
≡ T                             Domination   ∎ tautology
```

✍ **Short example:** show ¬(p → q) ≡ p ∧ ¬q
```
¬(p → q)
≡ ¬(¬p ∨ q)        Implication
≡ ¬¬p ∧ ¬q         De Morgan
≡ p ∧ ¬q           Double negation  ∎
```

✍ **In-class exercise:** "I don't drink and drive" ≡ "If I drink, then I don't drive" (d = drink, v = drive)
```
¬(d ∧ v) ≡ ¬d ∨ ¬v     De Morgan
         ≡ d → ¬v      Implication (read backwards: ¬p ∨ q is p → q)  ∎
```

💡 **Shortcut:** spot a part that's always T. (p → p) ∨ (¬(s ∧ r) ∨ ¬t) ∨ (¬q → r) is a tautology because p → p is always T, and **T ∨ anything = T** (Domination). There's no need for a 32-row table.

<details><summary>🧪 Your turn: show p → q ≡ ¬q → ¬p using laws</summary>

```
p → q
≡ ¬p ∨ q           Implication
≡ q ∨ ¬p           Commutative
≡ ¬(¬q) ∨ ¬p       Double negation
≡ ¬q → ¬p          Implication  ∎
```
</details>

<details><summary>🧪 Your turn: show (p ∧ q) → p is a tautology</summary>

```
(p ∧ q) → p
≡ ¬(p ∧ q) ∨ p       Implication
≡ (¬p ∨ ¬q) ∨ p      De Morgan
≡ (¬p ∨ p) ∨ ¬q      Commutative + Associative
≡ T ∨ ¬q             Negation
≡ T                  Domination  ∎
```
</details>

(In-class Java exercise: (p → q) ↔ r is `return (!p || q) == r;`)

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
It's equivalent to T, so it's a **tautology**. ∎ (Write the law name on every line. That's where the marks are.)
</details>

---

## Task 8: Is it satisfiable?

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** Task 2 · *📜 asked 2021/22 (4 marks)*

🗣 **They ask:** "Determine whether each compound proposition is satisfiable." / "…is unsatisfiable."

**Words:**
- **Satisfiable** = at least ONE choice of T/F makes it **T** (that choice is called a **solution**).
- **Unsatisfiable** = it's F for **every** choice (it's a contradiction).

🪜 **Steps:**
1. Try to **find one assignment** that makes it T. If you find one, write it down: "**satisfiable**, e.g. p = T, q = F."
2. If you can't, **show every case fails** (a truth table, or an argument like "part 1 needs X but part 2 needs not-X"): "**unsatisfiable**."

✍ **Simple examples:**
| Formula | Answer |
|---|---|
| p ∧ q | satisfiable (p = T, q = T) |
| p ∧ ¬p | unsatisfiable |
| (p ∨ q) ∧ ¬p ∧ ¬q | unsatisfiable (¬p, ¬q force both F, then p ∨ q = F) |

✍ **In-class exercise:**
1. (p ∨ ¬q) ∧ (q ∨ ¬r) ∧ (r ∨ ¬p) → **satisfiable**: true when p, q, r are **all the same** (e.g. all T).
2. (p ∨ q ∨ r) ∧ (¬p ∨ ¬q ∨ ¬r) → **satisfiable**: needs at least one T **and** at least one F (e.g. p = T, q = F).
3. Both joined with ∧ → **unsatisfiable**: part 1 needs all the same, part 2 needs them NOT all the same.

<details><summary>🧪 Your turn: (p ∨ q) ∧ ¬p</summary>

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

---

## Task 9: Bit-string operations

> ⚪ **LOW: skip if short on time** · 🧩 **Standalone**: needs nothing before it · *rarely asked for logic (but the same idea is asked in Sets §11)*

🗣 **They ask:** "Find the bitwise OR, AND and XOR of 01 1011 0110 and 11 0001 1101."

🪜 **Steps:** 1 = T, 0 = F. Line the strings up and do **one column at a time**:
| Bits | OR (any 1) | AND (both 1) | XOR (exactly one 1) |
|---|---|---|---|
| 1, 1 | 1 | 1 | 0 |
| 1, 0 / 0, 1 | 1 | 0 | 1 |
| 0, 0 | 0 | 0 | 0 |

✍ **Example (slide):**
```
      01 1011 0010 1001
      10 0010 1111 1001
XOR → 11 1001 1101 0000
OR  → 11 1011 1111 1001
AND → 00 0010 0010 1001
```

<details><summary>🧪 Your turn: 10110 and 11100</summary>

OR = 11110 · AND = 10100 · XOR = 01010
</details>

---

## Task 10: Evaluate a sentence from data

> 🟡 **MEDIUM** · 🔗 **Needs first:** Task 2 · *📜 asked 2021/22, easy marks*

🗣 **They ask (2021/22):** a table of data, then "Determine whether each statement is true or false."

🪜 **Steps:**
1. Split the sentence into its simple parts.
2. Look up each part in the data → T or F.
3. Join them with the symbol (A2) → the final answer.

✍ **Example:** Ada is 20 years old, Bola is 18, and Chi is 25.
- "Ada is older than Bola **and** older than Chi": 20 > 18 **T**, 20 > 25 **F** → T ∧ F = **F**
- "**If** Chi is older than Ada, **then** Bola is the youngest": 25 > 20 **T**, 18 is the smallest **T** → T → T = **T**

<details><summary>🧪 Your turn: "Bola is older than Ada if and only if Chi is younger than Ada"</summary>

18 > 20 **F**, 25 < 20 **F** → F ↔ F = **T**
</details>

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2021/22 Q1c] Find the truth value of each statement. (1 mark each)
Phones: **A** (256 MB RAM, 32 GB ROM, 8 MP camera) · **B** (288 MB, 64 GB, 4 MP) · **C** (128 MB, 32 GB, 5 MP). Find the truth value of:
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

---

## Task 11: Logic puzzles

> 🟡 **MEDIUM** · 🧩 **Standalone**: needs nothing before it · *📜 asked 2021/22 (2 marks)*

🗣 **They ask (2021/22):** a story where people say things, then "who…?"

🪜 **Steps:** for each person's statement, ask **"what must be true for them to say this?"** Then try each possibility and throw out the ones that lead to a contradiction.

✍ **Example (knights always tell the truth, knaves always lie):** A says "B is a knight." B says "We are opposite types." What are A and B?
- Try **A = knight** → A tells the truth → B is a knight → B's claim "opposite types" would be true, but they're both knights. ✗ Contradiction.
- So **A = knave** → A's claim is false → B is a knave. Check: B says "opposite types", but both are knaves, so the claim is false, which fits a knave ✓.
- **Both are knaves.**

<details><summary>🧪 Your turn: A says "We are both knaves." What are A and B?</summary>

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
