# Project 3: To-Do List Application

A Next.js To-Do List web application featuring client-side state management, interactive task completion and deletion, and persistent browser storage via `localStorage`.

## Features
- **Add Tasks**: Quickly add tasks with validation to prevent empty tasks.
- **Complete Tasks**: Mark tasks as completed with a checkbox toggle and distinctive strikethrough styling.
- **Delete Tasks**: Remove tasks individually with the delete button.
- **LocalStorage Persistence**: Tasks and completion status are safely loaded and synchronized using React `useEffect` hooks on mount without SSR hydration mismatches.
- **Sample Presets**: Quick buttons to load the assignment sample tasks (`Prepare lab manual`, `Review notes`, `Submit assignment`).

## Project Structure
```
├── app/
│   ├── todos/
│   │   ├── page.tsx          # Page route for /todos
│   │   ├── TodoApp.tsx       # Client Component with React Hooks & state
│   │   └── todo.module.css   # Component styling
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Root redirect to /todos
│   └── globals.css           # Global resets and fonts
├── package.json
├── tsconfig.json
└── next.config.js
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.
