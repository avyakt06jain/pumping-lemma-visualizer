# 🔁 Pumping Lemma Visualizer

An interactive educational web application that visually explains the **Pumping Lemma for Regular Languages** — a fundamental theorem in the Theory of Automata and Formal Languages (TAFL).

> **Live Demo**: Run locally with `npm run dev` and open `http://localhost:5173`

---

## 📖 What is the Pumping Lemma?

The **Pumping Lemma** is a necessary condition that all regular languages must satisfy. It is primarily used as a proof tool to demonstrate that certain languages are **not regular**.

### Formal Statement

> If **L** is a regular language, then there exists a **pumping length p ≥ 1** such that every string **w ∈ L** with **|w| ≥ p** can be decomposed into three parts:
>
> **w = xyz**
>
> satisfying:
> 1. **xy<sup>i</sup>z ∈ L** for all i ≥ 0 (the string can be "pumped")
> 2. **|y| > 0** (the pumped part is non-empty)
> 3. **|xy| ≤ p** (the first two parts fit within the pumping length)

### The Intuition (DFA Cycle)

The lemma is rooted in the **Pigeonhole Principle**. A DFA with **p** states processing a string of length **≥ p** must revisit at least one state, creating a **cycle**:

- **x** → the path from the start state to where the cycle begins  
- **y** → the cycle itself (can be traversed 0, 1, 2, … times)  
- **z** → the path from the cycle back to an accepting state  

Since the cycle can be repeated any number of times and the string must still be accepted, this gives us the pumping property.

### How Proofs Work (Proof by Contradiction)

1. **Assume** the language L is regular
2. **By the lemma**, a pumping length p must exist
3. **Choose** a specific string w ∈ L with |w| ≥ p
4. **Show** that for **every** valid decomposition w = xyz, there exists some **i** where xy<sup>i</sup>z ∉ L
5. **Contradiction** → L is not regular ∎

---

## 🎯 What This Project Does

This visualizer makes the abstract concepts of the Pumping Lemma tangible through interactive exploration:

### Features

| Feature | Description |
|---------|-------------|
| **Language Selection** | 6 preset languages (2 regular, 4 non-regular) with instant switching |
| **String Decomposition** | Interactive color-coded character tiles showing the xyz split |
| **Adjustable Boundaries** | Sliders to change |x| and |y| while enforcing constraints |
| **Pumping Animation** | Spring-physics animation showing characters appearing/disappearing as pump count changes |
| **Membership Testing** | Real-time verification of whether the pumped string belongs to the language |
| **Proof Walkthrough** | Step-by-step proof structure following the formal contradiction method |
| **DFA Cycle Diagram** | Dynamic SVG visualization showing the cycle mechanism with actual characters |
| **Results Summary** | Table showing membership results for i = 0 through 5 with automatic contradiction detection |

### Preset Languages

| Language | Regular? | Purpose |
|----------|----------|---------|
| `a*b*` | ✅ Yes | Demonstrates pumping **succeeds** — validates the concept |
| `(ab)+` | ✅ Yes | Another regular language success case |
| `aⁿbⁿ` | ❌ No | **Classic example** — pumping breaks the equal count balance |
| Palindromes | ❌ No | Pumping breaks mirror symmetry |
| `ww` (doubled strings) | ❌ No | Pumping breaks the duplication property |
| `aⁿ²` (perfect squares) | ❌ No | Pumping breaks the perfect square length property |

---

## 🧠 Logic & Architecture

### How the Logic Engine Works

The application runs entirely client-side with three core logic modules:

#### 1. `languages.js` — Language Definitions
Each language is defined with:
- A **membership checker** function that determines if a string belongs to the language
- A **suggested string generator** that creates an optimal demonstration string based on pumping length p
- **Educational metadata**: formal notation, explanations, and proof notes

#### 2. `decomposition.js` — String Decomposition
- Enumerates **all valid decompositions** of a string w = xyz given pumping length p
- Enforces constraints: `|xy| ≤ p` and `|y| > 0`
- Validates decomposition parameters in real-time

#### 3. `pumping.js` — Pumping Engine
- **`pumpString(x, y, z, i)`** — produces xy<sup>i</sup>z
- **`pumpStringDetailed()`** — tags each character with its origin (x, y-copy-1, y-copy-2, …, z) for animation
- **`findCounterexample()`** — automatically scans for an i value that violates membership
- **`runFullProof()`** — executes the complete proof procedure across all decompositions

### Verification Flow

```
User selects language → Auto-generates string w with |w| ≥ p
                       → Decomposes into x, y, z
                       → User adjusts boundaries (constraints enforced)
                       → User changes pump count i
                       → Engine computes xy^i z
                       → Membership check runs
                       → Verdict displayed: ∈ L (green) or ∉ L (red)
                       → Proof steps update in real-time
                       → Results table summarizes all i values
```

### Project Structure

```
TAFL-Project/
├── index.html                  # Entry HTML with SEO meta tags
├── package.json                # Dependencies: react, framer-motion, vite
├── vite.config.js              # Vite configuration
├── README.md                   # This file
│
├── src/
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # Main app — state management & layout
│   ├── index.css               # Design system: dark theme, tokens, typography
│   ├── App.css                 # Component-level styles
│   │
│   ├── logic/                  # Pure logic (no UI dependencies)
│   │   ├── languages.js        # Language definitions & membership checkers
│   │   ├── decomposition.js    # String decomposition & constraint validation
│   │   └── pumping.js          # Pumping engine & proof automation
│   │
│   └── components/             # React UI components
│       ├── Header.jsx          # App title & description
│       ├── LanguageSelector.jsx # Language card grid
│       ├── StringInput.jsx     # String input with validation
│       ├── DecompositionView.jsx # Interactive xyz visualization
│       ├── PumpingControls.jsx # Pump count slider & buttons
│       ├── PumpingAnimation.jsx # Animated pumped string display
│       ├── ProofSteps.jsx      # Step-by-step proof walkthrough
│       ├── DFADiagram.jsx      # Dynamic DFA cycle SVG diagram
│       └── ResultPanel.jsx     # Results table & conclusion
│
└── dist/                       # Production build output (after npm run build)
```

---

## 🚀 How to Run

### Prerequisites
- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### Installation & Development

```bash
# Clone or navigate to the project
cd Work/TAFL-Project

# Install dependencies
npm install

# Start development server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Production Build

```bash
# Build optimized bundle
npm run build

# Preview the production build
npm run preview
```

---

## 🎨 Design Philosophy

- **Dark theme** with glassmorphism cards and subtle gradient backgrounds
- **Color-coded decomposition**: x (indigo `#6366f1`), y (amber `#f59e0b`), z (teal `#14b8a6`)
- **Spring-physics animations** via Framer Motion for organic, engaging interactions
- **Inter** font for UI text, **JetBrains Mono** for formal/mathematical notation
- **Responsive layout** — works on desktop, tablet, and mobile viewports

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 18 | Component-based UI |
| Vite | Fast development & build tooling |
| Framer Motion | Smooth spring-physics animations |
| Vanilla CSS | Custom design system with CSS custom properties |
| SVG | Dynamic DFA cycle diagram |

---

## 📚 Educational References

- **Sipser, M.** — *Introduction to the Theory of Computation* (Chapter 1: Regular Languages)
- **Hopcroft, Ullman, Motwani** — *Introduction to Automata Theory, Languages, and Computation*
- **Wikipedia** — [Pumping Lemma for Regular Languages](https://en.wikipedia.org/wiki/Pumping_lemma_for_regular_languages)

---

## 📄 License

This project is developed for educational purposes as part of the **Theory of Automata and Formal Languages (TAFL)** coursework.
