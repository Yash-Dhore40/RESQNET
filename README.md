# RESQNET — Rapid Emergency & Situation Management Network

> **A browser-based disaster response command platform that demonstrates 12+ classical DAA algorithms through real-time animated visualizations.**

Built as a DAA (Design & Analysis of Algorithms) mini project. Every module solves a real disaster management problem using a specific algorithm from the syllabus — making abstract theory feel operational.

---

## Live Demo

Open `index.html` directly in any browser, or serve locally:

```bash
python -m http.server 8080
# then open http://localhost:8080
```

No install. No build step. No npm. Works from a USB drive.

---

## Screenshots

> **Crisis Command Center Dashboard** — Three.js 3D city graph with live alert feed, stat counters, and module navigation.

---

## Modules & Algorithms

| Module | Algorithm(s) | DAA Topic | Real-World Action |
|---|---|---|---|
| **Map & Navigation** | BFS, DFS | Graph Traversal | Find nearest hospital from disaster zone |
| **Relief Network** | Prim's MST, Kruskal's MST | Greedy + Union-Find | Connect camps with minimum cost roads |
| **Supply Kit Packer** | Greedy Fractional Knapsack | Greedy | Pack emergency kits within weight limit |
| **Ambulance Route** | TSP (Nearest Neighbor) | NP-Hard Heuristic | Plan ambulance route across pickup stops |
| **Patient Records** | KMP String Matching, LCS | DP + Pattern Matching | Search records and compare patient data |
| **OT Scheduler** | N-Queens Backtracking | Backtracking | Schedule surgeries with no conflicts |

---

## Architecture

```
resqnet/
├── index.html          ← Dashboard (Three.js 3D globe + city map)
├── map.html            ← BFS / DFS traversal
├── network.html        ← Prim's vs Kruskal's MST (side-by-side)
├── supply.html         ← Greedy Knapsack
├── route.html          ← TSP Route Optimizer
├── patients.html       ← KMP Search + LCS DP Table
├── scheduler.html      ← N-Queens OT Scheduler (CSS 3D board)
│
├── css/
│   ├── main.css        ← Design system, tokens, layout, animations
│   └── components.css  ← Reusable components
│
└── js/
    ├── data.js         ← Shared city graph, patients, supplies data
    ├── animator.js     ← Universal step-by-step algorithm animation engine
    ├── graph.js        ← Canvas graph renderer
    ├── complexity.js   ← Live complexity tracking
    └── algorithms/
        ├── bfs.js
        ├── dfs.js
        ├── prim.js
        ├── kruskal.js
        ├── knapsack.js
        ├── tsp.js
        ├── lcs.js
        ├── kmp.js
        └── nqueens.js
```

**Tech Stack:** Pure HTML5 + CSS3 + Vanilla JavaScript + Three.js (CDN). Zero dependencies, zero build step.

---

## Key Features

### Step-by-Step Algorithm Animation
Every algorithm runs as a JavaScript **generator function** that yields state snapshots. The shared `AlgorithmAnimator` engine consumes these snapshots at a user-controlled speed (50ms → 2000ms per step) with Play / Pause / Step Forward / Step Backward controls.

### Live Complexity Panel
A persistent right panel on every module shows the current algorithm's **Time Complexity**, **Space Complexity**, and a live **step counter** ticking up in JetBrains Mono as the algorithm runs.

### 3D City Graph (Three.js)
The dashboard renders the City of Kalam as a **Three.js 3D scene**:
- Hospital nodes: white glowing spheres at y=0.8
- Relief camp nodes: amber octahedra at y=0.4
- Edges: blue tube geometry with Bezier curves
- 200-particle ambient background system
- Camera auto-orbits; click+drag to rotate, scroll to zoom

### Algorithm Comparison Mode (Module 2)
Prim's and Kruskal's MST run **side-by-side** on identical graphs, with a live Union-Find state display for Kruskal's.

### CSS 3D OT Scheduler (Module 6)
The N-Queens board uses `perspective` + `rotateX` to create a **tilted 3D chessboard**. Queens drop in with glow animations; backtracking flashes red in real time.

### LCS DP Table Pop Effect (Module 5)
Each DP table cell uses `translateZ` CSS transforms — cells **physically rise** as they're filled, and the final LCS path cells are highest, creating a 3D ridge across the table.

---

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `Alt+0` | Dashboard |
| `Alt+1` | Map & Navigation |
| `Alt+2` | Relief Network |
| `Alt+3` | Supply Kit |
| `Alt+4` | Route Optimizer |
| `Alt+5` | Patient Records |
| `Alt+6` | OT Scheduler |
| `Space` | Play / Pause algorithm |

---

## Scenario: City of Kalam

All 6 modules share a **unified disaster scenario** — City of Kalam under flood conditions. The same hospitals, relief camps, patients, roads, and supplies appear across every module, making the demo feel like a real coordinated response system rather than isolated demos.

- **5 Hospitals:** City General, Mercy Central, Eastside Medical, Northpoint Clinic, Riverside Care
- **4 Relief Camps:** Camp Alpha (School), Camp Beta (Stadium), Camp Gamma (Hall), Camp Delta (Park)
- **5 Patients:** With symptoms, blood type, and DNA sequences for KMP + LCS demos
- **8 Supply Items:** Antibiotics, First Aid Kits, Water, Food, Blankets, Oxygen...
- **5 Operation Requests:** Appendectomy, Bypass, Trauma Care, Fracture Fix, Craniotomy

---

## DAA Syllabus Coverage

| Topic | Algorithm |
|---|---|
| Topic 3A — Divide & Conquer | Merge Sort (supply sorting) |
| Topic 3B — Sequential Search | Linear Search (hospital lookup) |
| Topic 4B — Binary Search | Sorted patient ID search |
| Topic 7B — Greedy | Fractional Knapsack |
| Topic 8A — Tree Traversal | MST traversal |
| Topic 8B — Kruskal's MST | Kruskal + Union-Find |
| Topic 8C — Prim's MST | Prim's greedy expansion |
| Topic 9 — Dynamic Programming | LCS |
| Topic 10 — Backtracking | N-Queens |
| Topic 11 — NP-Hard | TSP Nearest Neighbor |
| Topic 12 — Graph Traversal | BFS + DFS |
| Topic 14 — String Matching | KMP |

---

## Design System

**Color Palette (Crisis Command Center)**
| Token | Value | Purpose |
|---|---|---|
| `--bg-base` | `#080E1A` | Page background |
| `--bg-surface` | `#0D1625` | Panel surfaces |
| `--cyan` | `#00D4FF` | Active algorithm, highlights |
| `--red` | `#FF3B5C` | Alerts, backtracking |
| `--green` | `#00E599` | Success, found paths |
| `--amber` | `#FFB800` | Intermediate states |
| `--text-primary` | `#E8F4FF` | UI text |

**Typography:** Space Grotesk (UI) + JetBrains Mono (data, code, counters)

---

## Submission

**Subject:** Design & Analysis of Algorithms  
**Type:** Mini Project — Web Application  
**Format:** Local folder → open `index.html` in any browser
