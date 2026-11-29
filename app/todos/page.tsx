import TodoApp from './TodoApp';

export const metadata = {
  title: 'Project 3: To-Do List Application',
  description: 'A Next.js personal task list with add, complete, delete, and localStorage persistence.',
};

export default function TodosPage() {
  return (
    <main>
      <TodoApp />
    </main>
  );
}
