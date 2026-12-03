# 4 · Graphs

[← back to the guide](README.md) · Slides: Compilation pp. 158–289

**Contents:** [Basics](#1-basics) · [Types of graph](#2-types-of-graph) · [Terminology](#3-adjacent-incident-degree) · [Handshaking](#4-handshaking-theorem) · [Special graphs](#5-special-graphs-kₙ-cₙ-wₙ-qₙ-kₘₙ) · [Bipartite](#6-bipartite-graphs) · [Subgraphs & unions](#7-subgraphs-and-unions) · [Representation](#8-representing-graphs) · [Isomorphism](#9-isomorphism) · [Colouring](#10-graph-colouring) · [DFS / BFS](#11-finding-a-path-dfs-vs-bfs) · [TSP & Hamilton](#12-travelling-salesman--hamilton-circuits) · [Spanning trees](#13-spanning-trees--mst-kruskal--prim) · [✅ Check yourself](#-check-yourself)

---

> **Priority key:** 🔴 top priority, do first · 🟡 medium · ⚪ low, skip if short on time · 🧩 standalone (start anywhere) · 🔗 needs another section first
> **Fast path:** read only the 🔴 sections, in order. Then 🟡 if you have time.

## 🎯 What you must be able to DO (read this first)
| # | Skill: "I can…" | Mini exam question | Answer | Learn it in |
|---|---|---|---|---|
| 1 | define the key terms (cut vertex, bridge, regular, complete, tree…) | What is a bridge? | an edge whose removal disconnects the graph | [§1](#1-basics) |
| 2 | name the graph type (simple / multi / pseudo / directed) | Loops allowed, undirected? | pseudograph | [§2](#2-types-of-graph) |
| 3 | find degrees, in-degree, out-degree | (see the directed example) | | [§3](#3-adjacent-incident-degree) |
| 4 | use handshaking: Σdeg = 2\|E\| | Degrees 3, 3, 2, 2: how many edges? | 10/2 = 5 | [§4](#4-handshaking-theorem) |
| 5 | count vertices/edges of Kₙ, Cₙ, Wₙ, Qₙ, Kₘ,ₙ | Edges of K₆? | 15 | [§5](#5-special-graphs-kₙ-cₙ-wₙ-qₙ-kₘₙ) |
| 6 | say if a graph is bipartite | Is C₅ bipartite? | No (odd cycle) | [§6](#6-bipartite-graphs) |
| 7 | write an adjacency matrix / list | (see the example) | | [§8](#8-representing-graphs) |
| 8 | 📝 decide if two graphs are isomorphic and justify | different degree lists? | not isomorphic | [§9](#9-isomorphism) |
| 9 | 📝 **colour a graph / solve a scheduling problem with Welch-Powell and find χ** (asked a lot) | χ of a triangle? | 3 | [§10](#10-graph-colouring) |
| 10 | 📝 trace DFS (stack) and BFS (queue) | Which uses a queue? | BFS | [§11](#11-finding-a-path-dfs-vs-bfs) |
| 11 | 📝 nearest-neighbour TSP route + total | (see the cities example) | | [§12](#12-travelling-salesman--hamilton-circuits) |
| 12 | 📝 **find a minimum spanning tree with Kruskal / Prim** (asked a lot) | Edges in a spanning tree of 8 vertices? | 7 | [§13](#13-spanning-trees--mst-kruskal--prim) |

📝 = theory (written/solving). The rest usually come as objectives.

---

## 1. Basics

> 🔴 **TOP PRIORITY** · 🧩 **Standalone**: needs nothing before it · *📜 lots of 1-mark objectives come from the terms table*

- **Graph G = (V, E):** V = a non-empty set of **vertices** (nodes), E = a set of **edges** (lines joining vertices).
- Uses in CS: car navigation, databases, web crawlers, networks, computational models.
- A **tree** is a special graph (connected, no cycles). This course starts from graphs and restricts them to get trees.

### Key terms (past papers ask these as objectives!)
| Term | Meaning |
|---|---|
| **Path** | a sequence of edges joining a sequence of vertices |
| **Cycle (circuit)** | a path that starts and ends at the same vertex. **Simple cycle** = no repeated vertices (except start = end) |
| **Connected** | there's a path between **every** pair of vertices |
| **Complete graph** | **every vertex is joined to every other vertex** (Kₙ) |
| **Regular graph** | **all vertices have the same degree** (k-regular) |
| **Cut vertex (cut point)** | a vertex v whose removal makes G **disconnected** (G − v disconnected) |
| **Bridge (cut edge)** | an edge e whose removal makes G disconnected (G − e disconnected) |
| **Tree** | connected, **no cycles**. A tree with n vertices has exactly **n − 1 edges**. **All trees are graphs.** |
| **Rooted tree** | a tree with one vertex chosen as the root. A **binary tree** is a rooted tree where each vertex has ≤ 2 children |
| **DAG (directed acyclic graph)** | directed, with no directed cycles. E.g. **course prerequisites** form a DAG |
| **Planar** | can be drawn with no edges crossing |
| **Multiple (parallel) edges** | two or more edges joining the **same pair** of vertices |
| **Loop** | an edge from a vertex to itself |

**Every term on ONE example graph.** Vertices A, B, C, D, E. Edges: A–B, B–C, C–A, C–D, D–E.
```
  A
  | \
  |  C ─── D ─── E
  | /
  B
```
| Term | In this graph |
|---|---|
| Path | A → B → C → D → E (follows edges, vertices not repeated) |
| Cycle | A → B → C → A (back to the start). It's a **triangle**, i.e. length 3 |
| Connected? | **Yes**: from any vertex you can reach any other |
| Degrees | A = 2, B = 2, C = **3**, D = 2, E = 1 (sum = 10 = 2 × 5 edges ✅ handshaking) |
| Regular? | **No**, degrees differ. (The triangle A, B, C on its own is 2-regular.) |
| Complete subgraph | A, B, C are all joined to each other, so they form **K₃** |
| Cut vertex | **C** (removing it cuts D, E off from A, B) and **D** (removing it isolates E) |
| Bridge | **C–D** and **D–E** (remove either and the graph splits). A–B is NOT a bridge, since you can still go A–C–B |
| Tree? | **No**, it has a cycle. Delete A–B and it becomes a tree: 5 vertices, 4 edges (n − 1 ✅) |
| Bipartite? | **No**, the triangle is an odd cycle |
| Planar? | **Yes**, it's drawn above with no crossings |

**Loop & multiple edges example:** if we add an edge D–D, that's a **loop** (deg(D) goes up by 2). If we add a second C–D edge, those are **multiple edges**, and the graph becomes a multigraph/pseudograph (§2).

**Quick numbers:**
- A connected graph on n vertices has **at least n − 1 edges** (exactly n − 1 ⇒ it's a tree).
- A connected graph **with a cycle** needs **at least n edges** (a cycle Cₙ has n).
- A connected graph has **at least 1** spanning tree.
- There are **7** non-isomorphic simple graphs with up to 3 vertices (1 with 1 vertex + 2 with 2 + 4 with 3).

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 🅾 Objectives: definitions & types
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

#### 📜 Past question: 🅾 [2016/17 Q7] Which graph G = (V, E, φ), |V| = 5, is NOT connected?
a. {1,2},{1,2},{2,3},{3,4},{1,5},{1,5} · b. {4,5},{1,3},{1,3},{2,3},{2,5},{4,5} · c. {1,2},{2,3},{1,2},{1,3},{2,3},{4,5} · d. {4,5},{1,3},{1,3},{2,3},{2,4},{4,5}
<details><summary>✅ Answer</summary>

**c.** Its edges only join 1, 2, 3 among themselves, plus 4–5. There's no edge between {1,2,3} and {4,5}, so it's 2 pieces.
(a: 5–1–2–3–4 ✓ connected · b: 1–3–2–5–4 ✓ · d: 1–3–2–4–5 ✓)
</details>


## 2. Types of graph

> 🟡 **MEDIUM** · 🧩 **Standalone**: needs nothing before it · *objectives*

| Type | Directed? | Multiple edges between the same pair? | Loops (self-edges)? | Edge is… |
|---|---|---|---|---|
| **Simple graph** | no | ❌ | ❌ | an unordered pair {u, v} |
| **Multigraph** | no | ✅ | ❌ | labelled: f(e) = {u, v} |
| **Pseudograph** | no | ✅ | ✅ | {u, v} or {v} for a loop |
| **Directed graph (digraph)** | yes | ❌ | ✅ | an **ordered** pair (u, v) = u → v; E ⊆ V × V |
| **Directed multigraph** | yes | ✅ | ✅ | labelled: f(e) = (u, v) |

**Real-life examples:**
- **Simple:** Facebook friendships (friendship goes both ways, you can't be friends twice, or with yourself).
- **Multigraph:** cities joined by roads, where two different roads can join the same two cities.
- **Pseudograph:** the same, plus a ring road that leaves a city and comes back to it (a loop).
- **Directed:** Twitter/Instagram "follows" (A follows B doesn't mean B follows A), or one-way streets.
- **Directed multigraph:** several one-way flights from Lagos to Abuja.

- In a digraph edge (a, b): a = **source**, b = **target**.
- Max edges in a simple graph on n vertices = **n(n−1)/2** (every pair once).
- Number of possible digraphs on n vertices = **2^(n²)** (each of the n² ordered pairs is in or out).

## 3. Adjacent, incident, degree

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §1 · *degree is used in §4, §5, §9, §10*

- **Adjacent:** two vertices are adjacent (neighbours) if an edge joins them.
- **Incident:** an edge is incident with its endpoints (and the endpoints with the edge).
- **Isolated vertex:** degree 0 (adjacent to nothing).
- **Degree deg(v)** (undirected) = the number of edges at v, where **a loop counts 2**.
  Slide example: vertex 2 has 3 normal edges + 2 loops → deg(2) = 1 + 1 + 1 + 2 + 2 = **7**
- **Directed:** **in-degree deg⁻(v)** = edges coming IN, **out-degree deg⁺(v)** = edges going OUT. (A loop adds 1 to each.)

**Directed example:** edges a→b, a→c, b→c, c→a
| Vertex | in-degree (arrows pointing in) | out-degree (arrows going out) |
|---|---|---|
| a | 1 (from c) | 2 (to b, c) |
| b | 1 (from a) | 1 (to c) |
| c | 2 (from a, b) | 1 (to a) |
| **Total** | **4** | **4** = number of edges ✅ |

**Undirected example (using the graph in §1):** A is **adjacent** to B and C. Edge C–D is **incident** with C and D. If we added a vertex F with no edges, F would be **isolated** (deg 0).

## 4. Handshaking theorem

> 🟡 **MEDIUM** · 🔗 **Needs first:** §3 · *quick formula*

| Undirected | Directed |
|---|---|
| **Σ deg(v) = 2·\|E\|** (each edge has 2 ends) | **Σ deg⁻(v) = Σ deg⁺(v) = \|E\|** |

**Consequence (lemma):** the number of **odd-degree vertices is always EVEN**.

**Slide example:** degrees 3, 7, 2, 2 → |E| = (3+7+2+2)/2 = 14/2 = **7** edges.

**Slide question:** *In a party of 5 people, can each be friends with exactly 3 others?*
Sum of degrees = 5 × 3 = 15, but it must equal 2|E| (even). 15 is odd, so **impossible**.

## 5. Special graphs: Kₙ, Cₙ, Wₙ, Qₙ, Kₘ,ₙ

> 🟡 **MEDIUM** · 🔗 **Needs first:** §3 · *📜 asked once; edge formulas for objectives*

| Graph | What it is | Vertices | Edges | Degree of each vertex |
|---|---|---|---|---|
| **Kₙ** complete | every pair joined | n | **n(n−1)/2** | n−1 |
| **Cₙ** cycle | a polygon (n ≥ 3) | n | **n** | 2 |
| **Wₙ** wheel | Cₙ + a hub joined to all | **n+1** | **2n** | rim 3, hub n |
| **Qₙ** n-cube | 2 copies of Qₙ₋₁ with matching vertices joined | **2ⁿ** | **n·2ⁿ⁻¹** | n |
| **Kₘ,ₙ** complete bipartite | m vertices one side, n the other, all cross edges | m+n | **m·n** | m or n |

**Plug in numbers (these come up as objectives):**
| Graph | Edges |
|---|---|
| K₄ | 4·3/2 = **6** |
| K₅ | 5·4/2 = **10** |
| C₆ | **6** |
| W₅ | 2·5 = **10** (5 rim + 5 spokes), 6 vertices |
| Q₃ | 3·2² = **12** edges, 2³ = 8 vertices (a cube) |
| K₂,₃ | 2·3 = **6** |

- C₁ and C₂ (loop / double edge) are **pseudographs**.
- Q₀ is a single vertex. Q₃ is the 3D cube.

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2019/20 Q1a] With diagram(s), differentiate between a complete graph and a complete bipartite graph. (4 marks)
<details><summary>✅ Answer</summary>

- **Complete graph Kₙ:** a simple graph where **every pair of distinct vertices** is joined by exactly one edge. Edges = n(n−1)/2.
  Diagram: **K₄**, 4 dots with all 6 lines (a square plus both diagonals).
- **Complete bipartite graph Kₘ,ₙ:** the vertices split into two sets V₁ (m vertices) and V₂ (n vertices); **every vertex in V₁ is joined to every vertex in V₂**, and **no edges inside** V₁ or V₂. Edges = m·n.
  Diagram: **K₂,₃**, 2 dots on top, 3 below, each top dot joined to all 3 bottom dots (6 edges).
- **Key difference:** in Kₙ, ALL pairs are adjacent. In Kₘ,ₙ only pairs from **different** sides are adjacent.
</details>


## 6. Bipartite graphs

> 🟡 **MEDIUM** · 🔗 **Needs first:** §5 · *objectives*

**Bipartite:** V can be split into V₁ and V₂ so that every edge goes **between** V₁ and V₂ (none inside a part).
Same thing: **2-colourable (bichromatic)**, i.e. colour with 2 colours so no neighbours match.

**Yes example:** C₄ (square a–b–c–d–a). Put V₁ = {a, c}, V₂ = {b, d}. Every edge (a–b, b–c, c–d, d–a) goes between the two groups, so it's **bipartite**.
**No example:** C₃ (triangle a–b–c). Put a in V₁, so b goes in V₂, so c goes in V₁. But c–a is then an edge inside V₁, so it's **not bipartite**.

- **Cₙ is bipartite ⇔ n is EVEN.** Alternate red/green around the cycle. With odd n, the last vertex clashes with the first.
- **Rule of thumb:** a graph is bipartite ⇔ it has **no odd cycle** (no triangle, no 5-cycle…).
- Kₙ is not bipartite for n ≥ 3 (it contains a triangle).

**In-class exercise:** *Show that W₆ is not bipartite.*
The hub is joined to every rim vertex. Take the hub h and two neighbouring rim vertices a, b: h–a, a–b and b–h form a **triangle** (an odd cycle). Colour h red, so a and b must both be green, but a and b are adjacent. A contradiction, so **W₆ is not bipartite**. (Every wheel Wₙ is non-bipartite for the same reason.)

## 7. Subgraphs and unions

> ⚪ **LOW: skip if short on time** · 🔗 **Needs first:** §1 · *not asked*

- **Subgraph:** H = (W, F) is a subgraph of G = (V, E) if **W ⊆ V and F ⊆ E**.
- Q₂ (a square) is a subgraph of Q₃. Q₃ has **6** Q₂ subgraphs (its 6 faces).
- **Union:** G₁ ∪ G₂ = (V₁ ∪ V₂, E₁ ∪ E₂). Q₃ is the union of its 6 square faces.

## 8. Representing graphs

> 🟡 **MEDIUM** · 🔗 **Needs first:** §3 · *📜 matrix/degree objectives asked*

**Adjacency matrix:** rows and columns = vertices; entry (i, j) = **the number of edges from i to j** (0 or 1 for simple graphs).
- **Undirected → the matrix is symmetric.** A loop puts a 1 on the diagonal.
- Directed: (i, j) counts edges **from i to j**.

Example: simple graph with edges {1,2}, {1,3}, {2,3}, {3,4}
```
     1 2 3 4
 1 [ 0 1 1 0 ]
 2 [ 1 0 1 0 ]
 3 [ 1 1 0 1 ]
 4 [ 0 0 1 0 ]
```
(The row sum = the degree: deg(3) = 3.)

**Adjacency list:** for each vertex, a list of its neighbours.
```
1: 2, 3
2: 1, 3
3: 1, 2, 4
4: 3
```
- Space **O(m + n)** (m edges, n vertices). Good for **sparse** graphs. Each undirected edge appears **twice**.
- Checking whether (u, v) is an edge takes O(deg(u)). Listing all edges takes O(m + n).
- A matrix uses O(n²) space but checks an edge in O(1).

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 🅾 [2016/17 Q27–29] + 📝 [2013/14 SecB Q2a] Graph M on {a, b, c, d}, matrix (rows = from, columns = to):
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


## 9. Isomorphism

> 🟡 **MEDIUM** · 🔗 **Needs first:** §3, §8 · *📜 asked, but long; do after §10 and §13*

**G₁ ≅ G₂ (isomorphic, "same shape")** if there's a **bijection** f: V₁ → V₂ such that the number of edges between u and v in G₁ = the number between f(u) and f(v) in G₂ (for digraphs: "from u to v").
Intuition: you can bend, stretch and relabel one graph into the other.

**To PROVE isomorphic:** give the mapping f and check the edges (the slide's star → pentagon: f(1)=1, f(2)=3, f(3)=5, f(4)=2, f(5)=4).

**To prove NOT isomorphic:** find an **invariant** that differs:
- number of vertices
- number of edges
- the degree sequence (list of degrees)
- containing a certain subgraph (e.g. a triangle or a cycle of length k)
- connected or not, bipartite or not

**Applications:** chemistry, electronic circuit / chip layout verification, IP checking between chip vendors, bioinformatics, computer vision.

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2017/18 Q1c] *(figure)* Are graphs A and B isomorphic? (8 marks)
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

#### 📜 Past question: 📝 [2019/20 Q1c-i] Explain two application areas of graph isomorphism. (2 marks)
<details><summary>✅ Answer</summary>

Any two of:
- **Chemistry:** identifying whether two molecular structures are the same compound.
- **Electronic circuit / chip design:** verifying that a chip layout produced by an automated tool matches the original schematic.
- **Intellectual property:** checking whether a chip from one vendor contains another vendor's design.
- **Bioinformatics** and **computer vision** (pattern matching).
</details>

#### 📜 Past question: 📝 [2021/22 Q4c] Explain, with a diagram, the concept of graph isomorphism. (2 marks)
<details><summary>✅ Answer</summary>

Two graphs G₁ and G₂ are **isomorphic** if there's a **one-to-one and onto function f: V₁ → V₂** such that **u and v are adjacent in G₁ ⇔ f(u) and f(v) are adjacent in G₂**. They have the same structure but are drawn or labelled differently.
Diagram: G₁ = square a–b–c–d–a. G₂ = vertices 1, 2, 3, 4 with edges 1–3, 3–2, 2–4, 4–1 (a "bow-tie" drawing). f: a→1, b→3, c→2, d→4 maps every edge to an edge, so G₁ ≅ G₂.
</details>


## 10. Graph colouring

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §1, §3 · *📜 asked EVERY year (6–14 marks)*

- **Colouring:** give every vertex a colour so **adjacent vertices get different colours**.
- **Chromatic number χ(G):** the **smallest** number of colours needed.
- **Map colouring:** regions → vertices, shared border → edge (the **dual graph**).
- **Planar graph:** can be drawn with no edges crossing.
- **Four Colour Theorem:** every planar graph has χ ≤ **4** (conjectured in the 1850s, proved in 1976 by Appel & Haken using computers).

| Graph | χ |
|---|---|
| Kₙ | n |
| Cₙ, n even | 2 |
| Cₙ, n odd | 3 |
| bipartite (with an edge) | 2 |

**Welch-Powell algorithm:**
1. List the vertices by **decreasing degree**.
2. Give colour 1 to the first vertex, then go down the list giving colour 1 to every vertex **not adjacent** to one already coloured 1.
3. Repeat with colour 2 on the uncoloured vertices, then colour 3, … until all are coloured.

> A **lower bound** proves your answer is the minimum: if k vertices are all mutually adjacent (a Kₖ inside), you need at least k colours.

### Scheduling example 1: committees (3 time slots)
Committees = vertices. **Edge = they share a member** (so they can't meet at the same time).
| Committee | Shares a member with |
|---|---|
| Undergrad (UE) | Graduate (Functionini), Library (Sineman), Staffing (Limitson) |
| Graduate (GE) | UE, Staffing (Graphian, Vectorades), Promotion (Vectorades) |
| Colloquium (C) | Library (Lemmeau), Staffing (Randomov) |
| Library (L) | UE, C, Promotion (Van Sum) |
| Staffing (S) | UE, GE, C, Promotion (Vectorades) |
| Promotion (P) | GE, L, S |

Degrees: S 4; UE, GE, L, P 3; C 2. Welch-Powell:
- **Slot 1:** Staffing, Library
- **Slot 2:** Undergraduate, Promotion, Colloquium
- **Slot 3:** Graduate

UE, GE and S form a triangle, so 3 slots is the minimum ✅

### Scheduling example 2: exams (minimum periods)
Courses = vertices. **Edge = some student takes both.** The 7 combinations give 33 clashes.
Welch-Powell order by degree: Bio 9, CS 8, Psych 8, Eng 7, Geog 7, Hist 7, Chem 6, Math 5, French 5, Spanish 4.
| Period | Exams |
|---|---|
| 1 | Biology |
| 2 | Computer Science, Spanish |
| 3 | Psychology, Math |
| 4 | English, French |
| 5 | Geography, Chemistry |
| 6 | History |

**Minimum = 6 periods.** Biology, CS, English, Geography, History and Psychology **all clash with each other** (a K₆), so 6 is unavoidable.

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2013/14 SecB Q2b] *(figure: map with regions A–G)* i. Construct the graph ii. Construct the adjacency matrix iii. Write a simple Java program using Welch-Powell to find the chromatic number.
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

#### 📜 Past question: 📝 [2017/18 Q2a] Courses MAT 201, MAT 116, MAT 203, MAT 207, CSC 101, CSC 102, CSC 201, CSC 405. **No** common students for: MAT201–CSC405, MAT116–CSC405, MAT207–CSC101, MAT207–CSC102, MAT201–MAT116, MAT201–MAT203, MAT203–MAT207. Every other pair has common students. i. Represent as a graph (8) ii. Schedule exams in the fewest time slots (6)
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

#### 📜 Past question: 📝 [2016/17 SecB Q2] ≈ [2019/20 Q2a] Six stations; two can't share a channel if within 150 miles. *(distance table)* Represent as a graph, give the adjacency matrix, find how many channels are needed, assign them, and explain.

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

#### 📜 Past question: 📝 [2021/22 Q1a] A zoo: some animals eat others. How can a graph model and colouring find the number of habitats needed and where to put the animals? (6 marks)
<details><summary>✅ Answer</summary>

1. **Model:** each **animal = a vertex**. Draw an **edge between two animals if one would eat the other** (they can't share a habitat).
2. **Colour** the graph so adjacent vertices get different colours (e.g. with Welch-Powell). Each **colour = one habitat**.
3. Animals with the same colour are never joined by an edge, so they can safely live together.
4. The **minimum number of habitats = the chromatic number χ(G)**. The **placement** = put each animal in the habitat of its colour.
</details>


## 11. Finding a path: DFS vs BFS

> ⚪ **LOW: skip if short on time** · 🔗 **Needs first:** §8 · *not asked in past papers*

| | **DFS (Depth-First Search)** | **BFS (Breadth-First Search)** |
|---|---|---|
| Uses | a **stack** (or recursion) | a **queue** |
| Explores | go as **deep** as possible, then backtrack | **level by level** (all neighbours first) |
| The path | is stored **implicitly** in the recursion | must be **stored separately** |
| Finds | *a* path | the path with the **fewest edges** |

> **Class quiz Q7:** "BFS uses a queue" ✅ (DFS uses a stack)

Search from source s and stop as soon as the destination d is reached. Remember the edges you traverse.

### The lecturer's DFS / BFS algorithms (slides pp. 257–262)
Each vertex has a **STATUS**: **1 = ready** (not seen) · **2 = waiting** (in the stack/queue) · **3 = processed** (done).

**DFS (uses a STACK):**
1. Set every vertex to STATUS 1.
2. **Push** the start vertex A onto STACK; STATUS(A) = 2.
3. Repeat until STACK is empty:
4. **Pop** the top vertex N, **process** it, STATUS(N) = 3.
5. For each neighbour J of N: if STATUS 1 → push J, set 2 · if STATUS 2 → **delete the old J and push it again on top** · if STATUS 3 → ignore.

**BFS (uses a QUEUE):** same, but **add to the REAR** and **remove from the FRONT**. A neighbour with STATUS 2 or 3 is ignored (not moved).

**Worked example (slide graph):** edges A–B, A–C, A–D, C–K, D–K, D–L, K–L, L–J, J–M. Start at A.

| DFS: STACK (top on left) | Process | | BFS: QUEUE (front on right) | Process |
|---|---|---|---|---|
| A | **A** | | A | **A** |
| D, C, B | **D** | | D, C, B | **B** |
| L, K, C, B | **L** | | D, C | **C** |
| K, J, C, B *(K moved to top)* | **K** | | D | **D** |
| C, J, B *(C moved to top)* | **C** | | L, K | **K** |
| J, B | **J** | | L | **L** |
| M, B | **M** | | J | **J** |
| B | **B** | | M | **M** |
| ∅ | | | ∅ | |

- **DFS order: A, D, L, K, C, J, M, B** (goes deep first)
- **BFS order: A, B, C, D, K, L, J, M** (level by level: A's neighbours first, then theirs)
- The processing edges form a **spanning tree** (the DFS tree / BFS tree).

## 12. Travelling Salesman & Hamilton circuits

> 🟡 **MEDIUM** · 🔗 **Needs first:** §1 · *📜 asked once (nearest neighbour)*

- **TSP:** given cities and the distances between them, find the **shortest route** that visits each city **exactly once** and **returns** to the start.
- **Hamilton circuit:** visits **every vertex exactly once** and returns to the start. (It may skip edges, but not repeat vertices.)
  - Not Hamilton if it **repeats a vertex** or **misses a vertex**.
- Every complete graph Kₙ with **n ≥ 3** has a Hamilton circuit.
- **Number of Hamilton circuits in Kₙ = (n − 1)!** (circuits with only a different starting point count as the same). E.g. K₅ → 4! = **24**.
- **Minimum Hamilton circuit:** the one with the smallest total weight (in a weighted graph).

**Brute force (exact, slow):** ① pick a start ② list ALL Hamilton circuits ③ total each one ④ choose the smallest. A circuit and its reverse have the same weight.
**Nearest neighbour (fast, approximate):** ① start at A ② go along the **cheapest edge** to an unvisited vertex ③ repeat until all are visited ④ return to the start.
> It gives a *good* answer, not always the best. Slide example: nearest neighbour gave 37 min, but A-B-E-C-D-A = **36**. Trying every starting vertex helps.

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 📝 [2013/14 SecB Q3b] *(figure: complete graph on A–E; AB 100, BC 125, AC 200, AD 150, AE 175, BE 225, BD 250, CE 275, CD 300, DE 75)* Nearest-neighbour from i. A ii. B
<details><summary>✅ Answer</summary>

**i. Start at A:** A → B (100, the cheapest from A) → C (125) → E (275, cheaper than D 300) → D (75) → back to A (150)
Circuit **A-B-C-E-D-A**, weight = 100 + 125 + 275 + 75 + 150 = **725**

**ii. Start at B:** B → A (100) → D (150) → E (75) → C (275) → back to B (125)
Circuit **B-A-D-E-C-B**, weight = 100 + 150 + 75 + 275 + 125 = **725**

(Both give 725. By brute force, 725 is also the true minimum here.)
</details>


## 13. Spanning trees & MST (Kruskal / Prim)

> 🔴 **TOP PRIORITY** · 🔗 **Needs first:** §1 (tree) · *📜 Kruskal asked almost every year*

- **Spanning tree** of a connected graph G: a subgraph that is a **tree** and includes **all vertices**. With n vertices it has **n − 1 edges**.
- **Minimum spanning tree (MST):** a spanning tree with the smallest total weight. Used in network design (phone, electric, roads, cable) and to approximate TSP.
- The **MST weight is unique**, but the MST itself may not be.

| | **Kruskal** | **Prim** |
|---|---|---|
| Start | with **no edges** (all vertices) | from **one vertex** |
| Each step | take the **cheapest edge overall** that doesn't make a **cycle** | take the **cheapest edge with exactly one end in the tree** |
| Stop | when you have n − 1 edges | when all vertices are in |
| Both are **greedy** and give an MST. | | |

**The slides' pseudocode (write this if asked for "the algorithm"):**
```
procedure Prim(G: weighted connected undirected graph with n vertices)
    T := a minimum-weight edge
    for i := 1 to n − 2
        e := an edge of minimum weight incident to a vertex in T
             and not forming a simple circuit in T if added to T
        T := T with e added
    return T   {T is a minimum spanning tree of G}

procedure Kruskal(G: weighted connected undirected graph with n vertices)
    T := empty graph
    for i := 1 to n − 1
        e := any edge in G with smallest weight that does not form
             a simple circuit when added to T
        T := T with e added
    return T   {T is a minimum spanning tree of G}
```

**In-class activity 1 (Kruskal):** edges sorted: BD 3, AE 4, DF 4, BF 5, CE 5, AC 7, AF 7, BE 7, BC 8
```
BD 3  ✅ take
AE 4  ✅ take
DF 4  ✅ take
BF 5  ❌ skip (B–D–F would make a cycle)
CE 5  ✅ take
AC 7  ❌ skip (A–E–C cycle)
AF 7  ✅ take   → 5 edges = n − 1 (6 vertices). Done.
```
**MST = {BD, AE, DF, CE, AF}, total weight = 3 + 4 + 4 + 5 + 7 = 23**

**In-class activity 2 (Kruskal on 8 cities):** sort all distances, take the smallest that don't form a cycle:
| Edge | km | |
|---|---|---|
| Sagamu–Epe | 16 | ✅ |
| Lagos–Ikorodu | 30 | ✅ |
| Sagamu–Ibadan | 52 | ✅ |
| Ibadan–Epe | 59 | ❌ cycle (Ibadan–Sagamu–Epe) |
| Lagos–Epe | 63 | ✅ |
| Ikorodu–Abeokuta | 63 | ✅ |
| Abeokuta–Benin | 66 | ✅ |
| Lagos–Sagamu | 69 | ❌ cycle |
| Lagos–Abeokuta | 70 | ❌ cycle |
| Ikorodu–Ijebu-Ode | 92 | ✅ → 7 edges = n − 1. Done. |

**Total = 16 + 30 + 52 + 63 + 63 + 66 + 92 = 382** ✅ (matches the slide)

**Prim worked example** (the past-paper a–j graph: ab 6, ac 1, ad 2, cd 2, bd 3, bg 2, gj 19, gh 8, gi 14, dh 15, hi 4, hf 4, ij 5, fi 9, ae 8, eh 8, ef 11, ei 2). Start at **a**. Each step, take the **cheapest edge leaving the tree** (one end in, one end out):
| Step | Tree so far | Cheapest edge leaving it | Add |
|---|---|---|---|
| 1 | {a} | a–c **1** | c |
| 2 | {a, c} | a–d **2** (c–d 2 ties; either is fine) | d |
| 3 | {a, c, d} | b–d **3** | b |
| 4 | {a, b, c, d} | b–g **2** | g |
| 5 | + g | g–h **8** (ties with a–e 8) | h |
| 6 | + h | h–i **4** | i |
| 7 | + i | e–i **2** | e |
| 8 | + e | h–f **4** | f |
| 9 | + f | i–j **5** | j |
**Total = 1 + 2 + 3 + 2 + 8 + 4 + 2 + 4 + 5 = 31**, the same weight as Kruskal on this graph (31), but a slightly different tree. *MST weight is unique; the tree isn't.*

---
### 📜 Past questions on this section
Try first, then tap ✅ Answer.

#### 📜 Past question: 🅾 [2016/17 Q6] V = {1,2,3,4}, edges a{1,2}=3, b{1,2}=2, c{1,4}=1, d{2,3}=2, e{3,4}=4, f{3,4}=2. How many minimum spanning trees? a. 2 b. 3 c. 4 d. 5
<details><summary>✅ Answer</summary>

**b. 3.** A spanning tree needs 3 edges. Cheapest: c (1) plus two of the weight-2 edges b, d, f.
- b + d + c: 1–2–3, 1–4 ✓ · b + f + c: 1–2, 3–4, 1–4 ✓ · d + f + c: 2–3–4–1 ✓
- All three of b, d, f with c would make a cycle. So there are **3 MSTs**, each of weight **5**.
</details>

#### 📜 Past question: 🅾 [2013/14 Q10] *(figure: graph S)* Kruskal: sum of the MST weights? a. 49 b. 50 c. 51 d. 52
<details><summary>✅ Answer</summary>

Graph S has the same edges as the **slides' In-Class Activity 1**: BD 3, AE 4, DF 4, BF 5, CE 5, AC 7, AF 7, BE 7, BC 8.
Kruskal: BD 3 ✓, AE 4 ✓, DF 4 ✓, BF 5 ✗ (cycle), CE 5 ✓, AC 7 ✗ (cycle), AF 7 ✓ → **MST weight = 23**.
⚠ **None of the options is correct.** 50 is the sum of **all** the edges (3+4+4+5+5+7+7+7+8), not the MST. If this shows up again, check the options carefully.
</details>

#### 📜 Past question: 📝 [2013/14 SecB Q3a] 8 cities (Lagos, Sagamu, Ibadan, Ikorodu, Ijebu-Ode, Abeokuta, Benin, Epe; the same table as the slides). Kruskal MST and total distance?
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

#### 📜 Past question: 📝 [2016/17 SecB Q3b] ≈ [2021/22 Q4b] *(figure: graph on a–j)* i. Kruskal MST (9 marks) ii. Weight of the MST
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

#### 📜 Past question: 📝 [2019/20 Q2b] An MST must include a certain edge. Give a modified Kruskal's algorithm. (6 marks)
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


---

## ✅ Check yourself
Tap each one to see the answer.

<details><summary>1. A graph has degrees 4, 3, 3, 2, 2. How many edges?</summary>

(4+3+3+2+2)/2 = 14/2 = 7
</details>

<details><summary>2. Can a graph have degrees 3, 3, 3, 2?</summary>

No. The sum is 11 (odd). Equivalently, there are 3 odd-degree vertices (it must be an even number).
</details>

<details><summary>3. Edges in K₆? In K₃,₄? In Q₃?</summary>

K₆: 6·5/2 = 15 · K₃,₄: 12 · Q₃: 3·2² = 12
</details>

<details><summary>4. Is C₇ bipartite? C₈?</summary>

C₇: no (odd cycle). C₈: yes.
</details>

<details><summary>5. Chromatic number of K₅? Of C₅? Of a tree with 2+ vertices?</summary>

5 · 3 · 2
</details>

<details><summary>6. How many Hamilton circuits does K₆ have (by the course formula)?</summary>

(6−1)! = 5! = 120
</details>

<details><summary>7. A spanning tree of a connected graph with 10 vertices has how many edges?</summary>

9 (n − 1)
</details>

<details><summary>8. BFS uses a ___; DFS uses a ___.</summary>

queue; stack (or recursion)
</details>

<details><summary>9. Two graphs both have 5 vertices and 6 edges. Must they be isomorphic?</summary>

No. Check the degree sequences and the cycles. Equal counts are necessary but not enough.
</details>

<details><summary>10. In a directed graph with 8 edges, what is the sum of all out-degrees?</summary>

8 (Σ deg⁺ = Σ deg⁻ = |E|)
</details>

<details><summary>11. What does the Four Colour Theorem say?</summary>

Every planar graph can be coloured with at most 4 colours.
</details>

<details><summary>12. Kruskal vs Prim: which one grows a single tree from a start vertex?</summary>

Prim. (Kruskal adds the cheapest safe edge anywhere, so it can be a "forest" while it runs.)
</details>
