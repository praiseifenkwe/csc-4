# 3 · Predicates & Quantifiers (Predicate Logic)

[← back to the guide](README.md) · Slides: Compilation pp. 104–157 (the screenshot slides)

**Contents:** [Why](#1-why-propositions-arent-enough) · [Universe & predicates](#2-universe-of-discourse-predicates-propositional-functions) · [Quantifiers](#3-the-two-quantifiers) · [Leo-Jan-Bill example](#4-the-leo--jan--bill-example) · [Multiple quantifiers](#5-multiple-quantifiers-order-matters) · [Negation](#6-negating-quantifiers-de-morgan) · [Equivalence](#7-logical-equivalence-with-quantifiers) · [English → logic](#8-translating-english--logic-expressions) · [Pre/postconditions](#9-preconditions-and-postconditions) · [Prolog](#10-logic-programming-prolog) · [✅ Check yourself](#-check-yourself)

---

> **Priority key:** 🔴 top priority, do first · 🟡 medium · ⚪ low, skip if short on time · 🧩 standalone (start anywhere) · 🔗 needs another section first
> **Fast path:** read only the 🔴 sections, in order. Then 🟡 if you have time.

## 🎯 What you must be able to DO (read this first)
| # | Skill: "I can…" | Mini exam question | Answer | Learn it in |
|---|---|---|---|---|
| 1 | plug a value into a predicate | P(x): x > 3. P(2)? | F | [§2](#2-universe-of-discourse-predicates-propositional-functions) |
| 2 | 📝 find a **truth set** (asked 2019/20, 2024/25) | Domain Z, x² < 3 | {−1, 0, 1} | [§2](#truth-set-asked-in-201920-and-202425) |
| 3 | say if ∀x / ∃x statements are T or F | Domain {1,2,3}: ∀x (x < 3)? | F (x = 3) | [§3](#3-the-two-quantifiers) |
| 4 | handle two quantifiers (order matters) | Domain Z: ∀x ∃y (x + y = 0)? | T (y = −x) | [§5](#5-multiple-quantifiers-order-matters) |
| 5 | negate a quantified statement | ¬∀x P(x) = ? | ∃x ¬P(x) | [§6](#6-negating-quantifiers-de-morgan) |
| 6 | 📝 **translate English into predicates** (asked almost every year) | "Every lecturer is strict" (L, S) | ∀x (L(x) → S(x)) | [§8](#8-translating-english--logic-expressions) |
| 7 | 📝 translate "some / no / not all" | "Some students are lazy" (S, L) | ∃x (S(x) ∧ L(x)) | [§8](#8-translating-english--logic-expressions) |
| 8 | know what pre/postconditions and Prolog facts/rules are | What is checked before a program runs? | the precondition | [§9](#9-preconditions-and-postconditions), [§10](#10-logic-programming-prolog) |

📝 = theory (written/solving). The rest usually come as objectives.

---

## 1. Why propositions aren't enough

> ⚪ **LOW: skip if short on time** · 🧩 **Standalone**: needs nothing before it · *motivation only*

"If Zeph is an octopus then Zeph has 8 limbs": p → q. If Zeph isn't an octopus, it's **True** just because F → anything is T. That's unsatisfying, because propositional logic ignores **meaning**.

The fix: **"For all x, if x is an octopus then x has 8 limbs"**, i.e. **∀x (P(x) → Q(x))**, with P(x) = "x is an octopus" and Q(x) = "x has 8 limbs".

## 2. Universe of discourse, predicates, propositional functions

> 🔴 **TOP PRIORITY** · 🧩 **Standalone**: needs nothing before it · *📜 truth sets asked 2019/20, 2024/25*

| Term | Meaning | Example |
|---|---|---|
| **Universe of discourse (domain)** | the collection of things the variables can be | people; integers Z; Johnny, Debbie & Andre |
| **Predicate** | a property / description of a subject | "*is tall*", "*is a prime number*" |
| **Propositional function** | a predicate with a **variable**: P(x) | P(x) = "x is tall" |
| **Multivariable predicate** | a **relationship** between subjects | "x *is taller than* y", "x is at least n inches taller than y" |

- **P(x) is NOT a proposition** until x is given a value or x is **quantified**. P(Johnny) has a truth value.
- **Example:** P(x) = "x > 3". P(5) = "5 > 3" = **T**. P(2) = "2 > 3" = **F**. P(x) on its own = no value yet.
- **Two variables:** Q(x, y) = "x = y + 3". Q(1, 2) = "1 = 5" = **F**. Q(3, 0) = "3 = 3" = **T**.
- In Java: a predicate is a **boolean method**. `isPrime(17)` is a call (a proposition), and `boolean isPrime(int n){…}` is the propositional function.
- Different variables can have **different universes**: in "x is at least n inches taller than y", x and y are people and n ∈ R.

### Truth set (asked in 2019/20 and 2024/25)
**The truth set of P(x) = all values in the domain that make P(x) TRUE.**
Domain Z: P(x): x² < 3 → truth set **{−1, 0, 1}** · Q(x): x² = 2 → **∅** (√2 isn't an integer)

- If a sentence still has a **free** (unquantified) variable, it's a **propositional function**: give its **truth set**.
- If **every** variable is quantified, it's a **statement**: give **True/False**.
- **Restricted domain:** (∀x ∈ A) P(x) means "for every x in A". (∃x ∈ A) P(x) means "for some x in A".

**More truth-set examples.** Domain = {1, 2, 3, 4, 5, 6}
| Predicate | Test each value | Truth set |
|---|---|---|
| x is even | 2, 4, 6 pass | {2, 4, 6} |
| x + 1 > 4 | 4, 5, 6 pass | {4, 5, 6} |
| x² = 9 | only 3 (−3 isn't in the domain) | {3} |
| x > 10 | none pass | ∅ |

**Free vs bound:** in ∃y (x + y = 5), y is bound (it has ∃) but **x is free**, so this is a propositional function of x. In ∀x ∃y (x + y = 5), both are bound, so it's a statement with a T/F value.

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2019/20 Q3b] Domain Z. Find the truth set: i. x³ ≥ 1 ii. x² = 2 iii. x < x² iv. x² < 3 v. x² > x vi. 2x + 1 = 0 (6 marks)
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

#### 📜 Past question: 📝 [2024/25 Q5c] A = {1, …, 10}. If it's a statement give its truth value; if it's a propositional function give its truth set.
i. (∀x∈A)(∃y∈A)(x + y < 14) ii. (∀y∈A)(x + y < 14) iii. (∀x∈A)(∀y∈A)(x + y < 14) iv. (∃y∈A)(x + y < 14)
<details><summary>✅ Answer</summary>

| | Type | Answer | Working |
|---|---|---|---|
| i | statement | **True** | for any x, pick y = 1: x + 1 ≤ 11 < 14 |
| ii | propositional function of x (x is free) | truth set **{1, 2, 3}** | need x + y < 14 for ALL y, including y = 10 → x + 10 < 14 → x < 4 |
| iii | statement | **False** | counterexample x = y = 10: 20 < 14 is false |
| iv | propositional function of x | truth set **{1, …, 10} = A** | need SOME y: take y = 1 → x + 1 < 14 → x < 13, true for every x in A |
</details>


## 3. The two quantifiers

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §2 · *📜 T/F objectives asked*

| Quantifier | Symbol | Read | ∀/∃x P(x) is TRUE when… | Is like… | To show FALSE |
|---|---|---|---|---|---|
| **Universal** | ∀ | "for all" | P(x) is true for **EVERY** x | a big AND: P(x₁) ∧ P(x₂) ∧ … | find **ONE counterexample** |
| **Existential** | ∃ | "there exists" | P(x) is true for **AT LEAST ONE** x | a big OR: P(x₁) ∨ P(x₂) ∨ … | show **every** x fails |

- To prove ∃: find **one positive example**. To disprove ∀: find **one counterexample**.

**Worked examples.** Domain = {1, 2, 3, 4}
| Statement | Check each x | Result |
|---|---|---|
| ∀x (x > 0) | 1>0 T, 2>0 T, 3>0 T, 4>0 T | **T** (all pass) |
| ∀x (x < 4) | 1 T, 2 T, 3 T, **4<4 F** | **F** (x = 4 is the counterexample) |
| ∃x (x > 3) | 1 F, 2 F, 3 F, **4 T** | **T** (x = 4 is the example) |
| ∃x (x > 10) | all F | **F** (no example exists) |
| ∀x (x is even) | 1 is odd | **F** |
| ∃x (x is even) | 2 is even | **T** |

**With English:** domain = students in this class, P(x) = "x has a laptop".
- ∀x P(x) = "**every** student has a laptop". One student without a laptop makes it F.
- ∃x P(x) = "**at least one** student has a laptop". One student with a laptop makes it T.
- A quantifier placed in front **binds** the variable and turns P(x) into a proposition.
- **Illegal:** binding a variable twice, e.g. ∀x(∀x P(x)), is nonsense ("everybody is an everybody is an octopus").

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 🅾 [2016/17 Q18–21] Domain = all integers. True or False? 18. ∀n (n + 1 > n) 19. ∃n (2n = 3n) 20. ∃n (n = −n) 21. ∀n (3n ≤ 4n)
<details><summary>✅ Answer</summary>

| # | Answer | Why |
|---|---|---|
| 18 | **T** | adding 1 always makes it bigger |
| 19 | **T** | n = 0 works (one example is enough for ∃) |
| 20 | **T** | n = 0 works |
| 21 | **F** | counterexample n = −1: −3 ≤ −4 is false |
</details>


## 4. The Leo / Jan / Bill example

> ⚪ **LOW: skip if short on time** · 🔗 **Needs first:** §3 · *just an example of §3*

Universe: **Leo** (a lion), **Jan** (an octopus with 8 tentacles), **Bill** (an octopus with only 7).
P(x) = "x is an octopus", Q(x) = "x has 8 limbs".

| x | P(x) | Q(x) | P(x) → Q(x) |
|---|---|---|---|
| Leo | F | F | **T** (F → F) |
| Jan | T | T | **T** |
| Bill | T | F | **F** (T → F) |

- **∃x (P(x) → Q(x)) = TRUE.** It's an OR, and at least one row is T (Leo is a **positive example**).
- **∀x (P(x) → Q(x)) = FALSE.** It's an AND, and Bill's row is F (Bill is the **counterexample**).

## 5. Multiple quantifiers (order matters!)

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §3 · *📜 2024/25 Q5c uses it*

Read **left to right**: ∃x ∀y ∃z P(x,y,z) = "there is an x such that for all y there is a z such that P(x,y,z)".

**Example:** universe N = {0,1,2,…}, R(x, y) = "x < y"
| Statement | English | Truth |
|---|---|---|
| ∀x ∃y (x < y) | every number has a bigger number | **TRUE** (take y = x + 1) |
| ∃y ∀x (x < y) | some number is bigger than ALL numbers | **FALSE** (x = y is a counterexample: y < y fails) |

**Example:** P(x,y,z) = "y − x ≥ z", universe N. **∃x ∀y ∃z (y − x ≥ z)** is **TRUE**: set x = 0, then for each y choose z = y (or z = 0).
- But you **can't** set x := y. x is chosen **before** y is known, so x can't depend on y.

**Order rules:**
| | Order matters? |
|---|---|
| Same kind: ∀x∀y = ∀y∀x · ∃x∃y = ∃y∃x | ❌ no |
| Mixed: ∀x∃y ≠ ∃y∀x | ✅ **yes** |

**Java view of ∃x ∀y Q(x,y):** an outer loop over x that returns true if `forAll_y(x)`; an inner loop over y that returns false at the first `!Q(x,y)`.

## 6. Negating quantifiers (De Morgan)

> 🟡 **MEDIUM** · 🔗 **Needs first:** §3 + Logic De Morgan · *objective material*

| | |
|---|---|
| **¬∀x P(x) ≡ ∃x ¬P(x)** | "not everyone" = "someone doesn't" |
| **¬∃x P(x) ≡ ∀x ¬P(x)** | "no one does" = "everyone doesn't" |

**Rule:** move ¬ inward, **flip every ∀ ↔ ∃**, and negate the inside.

**Example (slide):** ¬∀x ∃y (x² ≤ y) ≡ ∃x ∀y ¬(x² ≤ y) ≡ **∃x ∀y (x² > y)**

**Negating the inside, useful facts:** ¬(a ≤ b) is a > b · ¬(P → Q) is P ∧ ¬Q · ¬(P ∧ Q) is ¬P ∨ ¬Q

**English examples:**
| Statement | Negation (symbols) | Negation (English) |
|---|---|---|
| ∀x P(x): "Every student passed" | ∃x ¬P(x) | "**Some** student did **not** pass" |
| ∃x P(x): "Some student cheated" | ∀x ¬P(x) | "**No** student cheated" (every student didn't cheat) |
| ∀x (S(x) → H(x)): "Every student is happy" | ∃x (S(x) ∧ ¬H(x)) | "Some student is **not** happy" |
| ∃x (x > 5) | ∀x (x ≤ 5) | "Every x is at most 5" |

⚠ The negation of "every student passed" is **not** "every student failed". One failure is enough.

## 7. Logical equivalence with quantifiers

> ⚪ **LOW: skip if short on time** · 🔗 **Needs first:** §3, §6 · *not asked in past papers*

Two expressions are **logically equivalent** if they have the same truth value **for every universe and every predicate**.
- ∀x ∃y Q(x,y) ≡ ∀y ∃x Q(y,x) ✅ (just renamed variables)
- ∀x ∃y Q(x,y) and ∃y ∀x Q(x,y) ❌ not equivalent (order)

**In-class exercise:** show **∀x A(x) ∨ ∀x B(x) ≡ ∀x,y (A(x) ∨ B(y))**
- **Case I (LHS true → RHS true):** if ∀x A(x), then A(x) ∨ anything is T for all x, y. Same if ∀x B(x).
- **Case II (LHS false → RHS false):** both ∀x A(x) and ∀x B(x) are false, so there's an x₁ with A(x₁) F and an x₂ with B(x₂) F. Then A(x₁) ∨ B(x₂) = F ∨ F = F, a counterexample to the RHS. ∎

## 8. Translating English → logic expressions

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §3 + Logic A3 (→) + Logic Task 4 · *📜 Q1 is COMPULSORY and asks this every year*

**Steps:** ① rewrite with "for every…" / "there is…" ② introduce a variable ③ name the predicates ④ apply the quantifier.

> ⭐ **The rule that catches most people:**
> **∀ goes with →** : "every S is Q" = **∀x (S(x) → Q(x))**
> **∃ goes with ∧** : "some S is Q" = **∃x (S(x) ∧ Q(x))**
> (∃x (S(x) → Q(x)) is wrong: it's true just because someone isn't an S.)

| Statement | Domain | Answer |
|---|---|---|
| Every student in this class has studied calculus | students in the class | ∀x C(x) |
| same | **all people** | ∀x (S(x) → C(x)), S(x) = "x is in this class" |
| same, any subject y | all people | ∀x (S(x) → Q(x, calculus)), Q(x,y) = "x has studied y" |
| **Some** students in this class have visited Mexico | all people | **∃x (S(x) ∧ M(x))** |
| Every student in this class has visited Canada **or** Mexico | all people | **∀x (S(x) → (C(x) ∨ M(x)))** |
| Every mail message larger than one megabyte will be compressed | messages; y ∈ Z⁺ | **∀x (P(x, 1) → Q(x))**, P(x,y) = "x is larger than y MB", Q(x) = "x will be compressed" |
| If a user is active, at least one network link will be available | users; links | **∃x A(x) → ∃y L(y)**, A(x) = "user x is active", L(y) = "link y is available" |

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

> **⭐ Method for every "express using predicates and quantifiers" question:**
> ① State the **domain** ② **Define each predicate** in words ③ "every/all/each" → **∀ with →** · "some/at least one/there is" → **∃ with ∧** ④ Write the formula.
> Even if your formula is slightly off, the definitions earn marks.

#### 📜 Past question: 📝 [2017/18 Q1a] Express using predicates, quantifiers and logical connectives: (2 marks each)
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

#### 📜 Past question: 📝 [2019/20 Q1b] Express using predicates and quantifiers: (2 marks each)
i. A passenger on an airline qualifies as an elite flyer if the passenger flies more than 25,000 miles in a year or takes more than 25 flights during that year.
ii. If a user is active, at least one network link will be available.
<details><summary>✅ Answer</summary>

**i.** Domain: passengers. M(x, y): "x flies more than y miles in a year"; F(x, y): "x takes more than y flights in a year"; E(x): "x qualifies as an elite flyer".
**∀x ((M(x, 25000) ∨ F(x, 25)) → E(x))**

**ii.** A(u): "user u is active"; L(n): "network link n is available".
**∃u A(u) → ∃n L(n)**
</details>

#### 📜 Past question: 📝 [2021/22 Q1b] Express using predicates, quantifiers and logical connectives: (2 marks each)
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

#### 📜 Past question: 📝 [2021/22 Q3a] P(x): "x is a baby", Q(x): "x is logical", R(x): "x is able to manage a crocodile", S(x): "x is despised". Domain: all people. Express: (2 marks each)
i. Nobody is despised who can manage a crocodile. ii. Illogical persons are despised. iii. Babies cannot manage crocodiles.
<details><summary>✅ Answer</summary>

- **i.** ∀x (R(x) → ¬S(x)) *(equivalently ¬∃x (R(x) ∧ S(x)))*
- **ii.** ∀x (¬Q(x) → S(x))
- **iii.** ∀x (P(x) → ¬R(x))
</details>


## 9. Preconditions and postconditions

> ⚪ **LOW: skip if short on time** · 🧩 **Standalone**: needs nothing before it · *definition only*

Predicates are used to prove programs **correct**:
- **Precondition:** what valid **input** must satisfy (checked before running).
- **Postcondition:** what the **output** must satisfy (checked after running).
- E.g. `Find(int[] a, int val)`: *requires* nothing; *effects*: returns index i such that a[i] = val, or −1 if there is none.

## 10. Logic programming (Prolog)

> ⚪ **LOW: skip if short on time** · 🧩 **Standalone**: needs nothing before it · *definition only*

- **Prolog** reasons using predicate logic, with **facts** and **rules**.
- **Facts** define predicates: `instructor(chan, math273).` `enrolled(kevin, math273).`
- **Rules** define new predicates from existing ones: `teaches(P, S) :- instructor(P, C), enrolled(S, C).` ("P teaches S if P instructs course C and S is enrolled in C")

---

## ✅ Check yourself
Tap each one to see the answer.

<details><summary>1. Universe = {1, 2, 3}. Is ∀x (x² ≥ x) true?</summary>

Yes: 1 ≥ 1, 4 ≥ 2, 9 ≥ 3.
</details>

<details><summary>2. Universe = Z. Is ∃x (x² = 2) true?</summary>

No. √2 is not an integer.
</details>

<details><summary>3. Negate ∀x (P(x) → Q(x)).</summary>

∃x (P(x) ∧ ¬Q(x))
</details>

<details><summary>4. Negate ∃x ∀y (x + y = 0).</summary>

∀x ∃y (x + y ≠ 0)
</details>

<details><summary>5. Translate "No student is perfect" (S(x) = x is a student, P(x) = x is perfect).</summary>

¬∃x (S(x) ∧ P(x)) ≡ ∀x (S(x) → ¬P(x))
</details>

<details><summary>6. Translate "Some lecturers are strict" (L, S).</summary>

∃x (L(x) ∧ S(x)) (∃ goes with ∧)
</details>

<details><summary>7. Universe = Z. ∀x ∃y (x + y = 0): true or false? And ∃y ∀x (x + y = 0)?</summary>

1st TRUE (y = −x). 2nd FALSE: one y can't work for every x.
</details>

<details><summary>8. Is P(x) = "x > 5" a proposition?</summary>

No. It's a propositional function. P(7) is a proposition (T).
</details>

<details><summary>9. How do you prove ∀x P(x) is false?</summary>

Find one counterexample.
</details>

<details><summary>10. Does ∀x ∀y P(x,y) mean the same as ∀y ∀x P(x,y)?</summary>

Yes. Same-kind quantifiers can be swapped.
</details>
