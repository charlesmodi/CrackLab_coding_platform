# Algorithm & Technical Interview Mastery Platform

A modern, full-stack interactive technical interview preparation and coding practice platform. Includes a multi-language algorithm coding workspace, real-time SQL execution workbench, system design studio, resume architect, interactive daily quizzes, and an AI-powered coding coach.

---

## Key Features

- **LeetCode-Style Algorithmic Coding Workspace**:
  - Multi-language support (JavaScript, TypeScript, Python, Java, C++).
  - High-precision microsecond execution time, memory tracking, and dynamic percentile calculation.
  - Automated static Time & Space Big-O complexity analyzer.
  - Test case evaluation with visual runtime execution and comparison.
  - Code auto-formatting (on paste and via dedicated Format button).
- **SQL Interview & Query Tuning Workbench**:
  - In-memory PostgreSQL / MySQL syntax query evaluation engine (via AlaSQL).
  - Strict syntax validation, table schema inspection, and test case assertions.
  - Progressive diagnostic hints and diff analysis for missing clauses or logic mistakes.
  - SQL query dialect formatter.
- **Comprehensive Problem Catalog & Filters**:
  - 100+ curated problems across Data Structures & Algorithms, SQL Queries, JavaScript/TypeScript, React, Node.js, Low-Level Design (LLD), and System Design.
  - Filter by Difficulty (Easy, Medium, Hard), Track/Domain, and Search keywords.
- **System Design & Architecture Lab**:
  - Interactive architecture builder with component canvases, throughput calculators, and trade-off guides.
- **AI Interview Coach & Debugger**:
  - Real-time algorithmic assistance and explanation using Google Gemini API.
- **Mock Interviews & Daily Challenges**:
  - Timed simulated technical interview sessions with scorecard feedback.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Monaco Editor, Lucide Icons, Motion (Framer Motion), Canvas-Confetti.
- **Backend & Execution**: Node.js, Express, Vite, Tsx, AlaSQL (In-Memory Database Engine), Sql-Formatter.
- **AI Integration**: `@google/genai` (Google Gemini API).

---

## Getting Started / Setup Flow

Follow these steps to set up and run the project locally on your machine.

### Prerequisites

Ensure you have the following installed:
- **Node.js** (v18.0.0 or higher recommended)
- **npm** (v9.0.0 or higher) or **yarn** / **pnpm**
- **Git**

---

### Step-by-Step Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

#### 2. Install Dependencies
```bash
npm install
```

#### 3. Environment Variable Setup
Copy the sample environment file to create your `.env` configuration:

```bash
cp .env.example .env
```

Open `.env` and add your Gemini API key (optional for local offline execution, required for AI Coach capabilities):

```env
GEMINI_API_KEY="your_actual_gemini_api_key_here"
```

> **Note**: You can get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/).

#### 4. Run Development Server
Start the full-stack development server (Express + Vite on port 3000):

```bash
npm run dev
```

Open your browser and navigate to:
```
http://localhost:3000
```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the full-stack development server with Vite middleware on port 3000. |
| `npm run build` | Builds the client-side production bundle and compiles the Node server into `dist/server.cjs`. |
| `npm run start` | Runs the built production server from `dist/server.cjs`. |
| `npm run lint` | Runs TypeScript type-checking across the entire codebase (`tsc --noEmit`). |
| `npm run clean` | Cleans up the `dist/` directory and build artifacts. |

---

## Project Directory Structure

```
├── public/                 # Static assets
├── src/
│   ├── components/         # Modular UI views & widgets
│   │   ├── ProblemSolvingView.tsx    # Monaco coding & submission environment
│   │   ├── SQLLabView.tsx            # In-memory SQL workbench & query evaluator
│   │   ├── ProblemListView.tsx       # Searchable & filterable problem directory
│   │   ├── SubmissionResultView.tsx  # Dynamic percentile & complexity distribution
│   │   ├── AICoachDrawer.tsx         # Gemini AI Coach & debugger drawer
│   │   ├── SystemDesignLabView.tsx   # System design canvas & architectures
│   │   └── ...
│   ├── data/               # Curated problems, schemas, and templates
│   │   ├── questions/      # DSA, SQL, JS, React, Node, System Design catalogs
│   │   └── sqlData.ts      # SQL schemas, sample records, and explanations
│   ├── utils/              # Utility helpers
│   │   ├── sqlRunner.ts    # In-memory SQL execution engine & error diagnostics
│   │   └── codeFormatter.ts# Multi-language code formatter (SQL, Python, JS/TS, C++)
│   ├── types.ts            # Shared TypeScript interfaces & types
│   ├── App.tsx             # Main routing & application state wrapper
│   ├── main.tsx            # React application entry point
│   └── index.css           # Global Tailwind CSS imports
├── server.ts               # Express server with Vite middleware & Gemini API proxy
├── .env.example            # Environment variables template
├── .gitignore              # Git ignored files for GitHub
├── package.json            # Dependencies and scripts
├── tsconfig.json           # TypeScript configuration
└── README.md               # Project documentation
```

---

## Contributing

1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

