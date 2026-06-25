# Frontend Developer Technical Assessment

Thank you for your interest in joining our team.

This assessment is designed to evaluate your problem-solving skills, coding practices, technical decision-making, and ability to deliver a functional application.

## Estimated Time

2-4 hours

## Objective

Build a simple Task Management application that allows users to create, update, view, and delete tasks.

The assessment focuses on code quality, architecture, maintainability, and communication rather than feature completeness.

## Instructions

Please review the following documents before starting:

* REQUIREMENTS.md
* SUBMISSION.md

## Allowed Tools

You may use:

* AI tools (ChatGPT, Claude, Cursor, GitHub Copilot, etc.)
* Open-source libraries
* Frameworks of your choice

If AI tools are used, please disclose them in your submission.

## Evaluation Criteria

Your submission will be evaluated based on:

* Functionality
* Code Quality
* Architecture
* Documentation
* Error Handling
* Communication of Technical Decisions

Good luck, and we look forward to reviewing your submission.

---

# Solution Implementation & Overview

This project has been implemented using a modern, performant, and premium frontend architecture.

## Technology Choices
- **Build Tool:** Vite (for fast HMR and lightweight bundle configuration)
- **Library:** React (with TypeScript for robust type-safety)
- **Styling:** CSS Modules with CSS Variables (provides scoped styles, preventing leakage and exhibiting custom styling capability without depending on utility frameworks like Tailwind)
- **Icons:** Lucide React (premium, modern vector iconography)
- **State Management:** Custom React Context + custom hooks simulating network queries (loading, errors, empty UI)
- **Data Source:** Initialized from the local `test_data.json` and synchronized with `localStorage` for CRUD retention.

## Running the Application

### 1. Installation
Clone the repository, enter the project directory, and install dependencies:
```bash
npm install
```

### 2. Development Mode
Run the development server locally:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build
To build the optimized static asset bundle:
```bash
npm run build
```

## Assumptions Made
1. **Local Data Persistence:** In the absence of an API server, the data is loaded from `test_data.json` on the first visit and stored in `localStorage`. Any CRUD modifications (create, edit, delete) persist locally across page refreshes.
2. **Date Handling:** Project validation enforces that the `Due Date` must be greater than or equal to the `Start Date`. Overdue items are automatically highlighted on the card view.
3. **Simulated Sandbox Conditions:** Added controls in the Filters bar to manually trigger simulated network loading and API error states for inspection purposes.

