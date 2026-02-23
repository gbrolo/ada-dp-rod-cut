# Rod-Cutting Problem — Interactive Dynamic Programming Guide

An interactive web application for learning the **Rod-Cutting Problem** using Dynamic Programming, built as a teaching tool for the *Algorithm Design and Analysis (ADA)* course at Universidad del Valle de Guatemala.

Based on **CLRS — Introduction to Algorithms, Chapter 14**.

---

## What Is This?

The Rod-Cutting Problem is a classic dynamic programming problem: given a rod of length `n` and a price table `p[i]` for pieces of length `i`, find the maximum revenue obtainable by cutting the rod and selling the pieces.

This app walks you through the full solution journey across **9 interactive sections**:

| # | Section | What you'll learn |
|---|---------|-------------------|
| 01 | **Introduction** | Problem definition, price table, why brute force fails |
| 02 | **Optimal Substructure** | Why the problem can be broken into smaller pieces |
| 03 | **Simplified Perspective** | One-subproblem formulation (why i starts at 1, not 0) |
| 04 | **Recurrence Relation** | The formal recurrence + why naive recursion is O(2ⁿ) |
| 05 | **Recursion Tree** | Visual proof of overlapping subproblems for n=4 |
| 06 | **Subproblem Graph** | Collapsing the tree into a DAG, bottom-up order |
| 07 | **Memoized Algorithm** | Top-down DP with live recursion tree animation |
| 08 | **Bottom-Up Algorithm** | Iterative DP, loop invariants, no recursion |
| 09 | **Extended Algorithm** | Tracking which cuts to make + reconstructing the solution |

### Key Features

- **Step-by-step execution widget** — step forward/backward or autoplay through every line of pseudocode, with the active line highlighted, variable state shown, and a memory table updated in real time
- **Live recursion tree** — nodes change color as the memoized algorithm runs (yellow = active, green = cache hit, blue = computed)
- **Call stack panel** — shows the recursion depth growing and unwinding for the memoized approach
- **Editable price table** — change any price or rod length and the execution regenerates instantly
- **EN / ES toggle** — full English and Spanish translations, switchable at any time from the header
- **Kid-friendly explanations** — every concept explained with analogies and plain language before the formal pseudocode

---

## Running Locally

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/gbrolo/ada-dp-rod-cut.git
cd ada-dp-rod-cut

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Then open your browser and navigate to **http://localhost:5173**

### Other Commands

```bash
# Type-check + build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [React 18](https://react.dev/) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Vite](https://vite.dev/) | Dev server & bundler |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styling (via `@tailwindcss/vite`) |

---

## Project Structure

```
src/
├── algorithms/
│   ├── memoized.ts      # Step generator for memoized top-down DP
│   ├── bottomUp.ts      # Step generator for bottom-up DP
│   └── extended.ts      # Step generator for extended bottom-up + print solution
├── components/
│   ├── shared/
│   │   ├── AlgorithmExecutor.tsx   # Interactive step-by-step widget
│   │   ├── PseudocodeBlock.tsx     # Pseudocode display with line highlighting
│   │   ├── ArrayVisualizer.tsx     # Animated memory table (r[], s[])
│   │   ├── PriceTableInput.tsx     # Editable price table + rod length selector
│   │   └── TypescriptCode.tsx      # Syntax-highlighted TS implementation
│   ├── RecursionTree.tsx           # SVG recursion tree for n=4
│   ├── SubproblemGraph.tsx         # SVG subproblem DAG
│   └── [Section].tsx               # One component per content section
├── i18n/
│   ├── translations.ts             # All UI strings in EN + ES
│   └── LanguageContext.tsx         # React context + useLanguage() hook
├── types/
│   └── algorithm.ts                # Shared types (ExecutionStep, etc.)
└── App.tsx                         # Root layout with sticky sidebar + TOC
```

---

## License

MIT
