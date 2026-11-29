'use client';

import React, { useState, useEffect } from 'react';
import styles from './todo.module.css';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

const STORAGE_KEY = 'waf_todos_list';

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputVal, setInputVal] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // 3.4 Persist tasks in localStorage: Load saved tasks after mount
  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      if (savedTasks) {
        const parsed = JSON.parse(savedTasks);
        if (Array.isArray(parsed)) {
          setTasks(parsed);
        }
      }
    } catch (error) {
      console.error('Failed to load tasks from localStorage:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // 3.4 Persist tasks in localStorage: Write state changes to localStorage
  useEffect(() => {
    // Only write after initial mount and loading from localStorage is complete
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
      } catch (error) {
        console.error('Failed to save tasks to localStorage:', error);
      }
    }
  }, [tasks, isLoaded]);

  // 3.1 & 3.2 Add task with unique ID and non-empty check
  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedText = inputVal.trim();
    if (!trimmedText) return;

    const newTask: Task = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      text: trimmedText,
      completed: false,
    };

    setTasks((prevTasks) => [newTask, ...prevTasks]);
    setInputVal('');
  };

  // 3.3 Toggle task completion
  const handleToggleTask = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // 3.3 Delete task
  const handleDeleteTask = (id: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // Helper to load sample items matching visualization
  const handleAddSample = (text: string, completed = false) => {
    const newTask: Task = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
      text,
      completed,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <span className={styles.projectBadge}>Project 3: To-Do List Application</span>
        <h1 className={styles.title}>My Tasks</h1>
        <p className={styles.subtitle}>
          Add, complete, and delete tasks with local storage persistence.
        </p>
      </header>

      {/* 3.1 Task Input and Add Button */}
      <form onSubmit={handleAddTask} className={styles.form}>
        <input
          type="text"
          className={styles.input}
          placeholder="Enter a task..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          aria-label="New task input"
        />
        <button
          type="submit"
          className={styles.addButton}
          disabled={!inputVal.trim()}
        >
          Add
        </button>
      </form>

      {/* Stats bar */}
      {tasks.length > 0 && (
        <div className={styles.statsBar}>
          <span>Total: {tasks.length}</span>
          <span>Completed: {completedCount} of {tasks.length}</span>
        </div>
      )}

      {/* 3.1 & 3.2 & 3.3 Task list or Empty state */}
      {!isLoaded ? (
        <div className={styles.emptyState}>
          <p className={styles.emptyText}>Loading tasks...</p>
        </div>
      ) : tasks.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📝</div>
          <p className={styles.emptyTitle}>No tasks yet</p>
          <p className={styles.emptyText}>
            Add a task above to get started!
          </p>
        </div>
      ) : (
        <ul className={styles.taskList}>
          {tasks.map((task) => (
            <li key={task.id} className={styles.taskItem}>
              <div className={styles.taskContent}>
                <input
                  type="checkbox"
                  id={`task-${task.id}`}
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                  className={styles.checkbox}
                  aria-label={`Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
                />
                <label
                  htmlFor={`task-${task.id}`}
                  className={`${styles.taskText} ${
                    task.completed ? styles.completedText : ''
                  }`}
                >
                  {task.text}
                </label>
              </div>
              <button
                type="button"
                onClick={() => handleDeleteTask(task.id)}
                className={styles.deleteButton}
                aria-label={`Delete "${task.text}"`}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Quick sample tasks helper from expected output visualization */}
      <div className={styles.quickSamples}>
        <p className={styles.quickSamplesTitle}>Quick load sample tasks from assignment:</p>
        <div className={styles.sampleButtons}>
          <button
            type="button"
            className={styles.sampleButton}
            onClick={() => handleAddSample('Prepare lab manual', false)}
          >
            + &quot;Prepare lab manual&quot;
          </button>
          <button
            type="button"
            className={styles.sampleButton}
            onClick={() => handleAddSample('Review notes', true)}
          >
            + &quot;Review notes&quot; (Completed)
          </button>
          <button
            type="button"
            className={styles.sampleButton}
            onClick={() => handleAddSample('Submit assignment', false)}
          >
            + &quot;Submit assignment&quot;
          </button>
        </div>
      </div>
    </div>
  );
}
