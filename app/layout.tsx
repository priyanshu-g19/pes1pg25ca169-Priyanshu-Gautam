import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Project 3: To-Do List Application',
  description: 'Personal task list with add, complete, delete and localStorage persistence',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
