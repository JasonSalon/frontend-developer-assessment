# Submission Guide

## Deliverables

Please submit the following:

### 1. GitHub Repository

Provide a link to the repository containing your solution:
[https://github.com/JasonSalon/frontend-developer-assessment](https://github.com/JasonSalon/frontend-developer-assessment)

### 2. README

Your repository should include:

* Setup instructions
* Technology choices
* How to run the application
* Assumptions made

### 3. Technical Reflection

1. **Why did you choose this implementation approach?**
   - We utilized **React** with **TypeScript** and **Vite** to establish a high-performance, strongly-typed development baseline.
   - For state management, we avoided heavy external libraries (like Redux or Zustand) and instead built a custom context-hook provider (`ProjectContext`), which keeps state logic decentralized and cleanly decoupled from the UI.
   - For styling, we implemented pure **CSS Modules** rather than Tailwind CSS or CSS-in-JS. This highlights deep CSS competency (using pure CSS animations, custom viewport grid layouts, variables for themes, and interactive hover scales).

2. **What tradeoffs did you make?**
   - **Local Storage over Mock Server API:** Since there's no backend, all project mutations occur locally. We simulated API network delays to display loading spinners and connection states realistically.
   - **Custom Validation over Form Libraries:** We implemented manual state-driven form validation in `ProjectFormModal.tsx` rather than introducing libraries like React Hook Form or Formik. This keeps dependencies minimal, but for massive forms, a library would scale better.

3. **What would you improve if given additional time?**
   - Add **Unit/Integration tests** (e.g., using Vitest + React Testing Library) to test state hooks and form inputs.
   - Implement **Draggable Kanban Board** views for projects.
   - Introduce keyboard accessibility controls (e.g., full keyboard trap for modal focus).

4. **What was the most challenging part of this assessment?**
   - Designing high-fidelity, fluid glassmorphism aesthetics and coordinating dark/light mode harmoniously with pure CSS variables while ensuring responsive layout transitions on both mobile and desktop sizes.

5. **Did you use AI tools during development?**
   - **Yes.**
   - *Which tools:* Antigravity (a powerful coding assistant designed by Google DeepMind).
   - *How were they used:* Assisted in bootstrapping the React template configuration, crafting the responsive CSS design layouts, and verifying compile-time TypeScript type checking.

## Evaluation Rubric

1. Functionality – 30% 

   * Does the application work as expected?
2. Code Quality – 25%

   * Is the code clean, readable, and maintainable?
3. Architecture – 20%

   * Is the project organized and scalable?
4. Documentation – 10%

   * Are setup instructions and documentation clear?
5. Error Handling & Validation – 10%

   * Are edge cases and validation handled appropriately?
6. Communication – 5%

   * Does the candidate clearly explain technical decisions?
