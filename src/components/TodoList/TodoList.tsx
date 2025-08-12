import React, { useState } from 'react';
import { TodoItem } from './TodoItem';
import type { FilterType, Todo } from '../../types';
import styles from './TodoList.module.css';

interface TodoListProps {
  todos: Todo[];
  filteredTodos: Todo[];
  currentFilter: FilterType;
  counts: {
    all: number;
    planned: number;
    unplanned: number;
    completed: number;
  };
  onAddTodo: (text: string, planned?: boolean) => void;
  onToggleTodo: (id: number) => void;
  onDeleteTodo: (id: number) => void;
  onFilterChange: (filter: FilterType) => void;
}

const filterOptions = [
  { key: 'all', label: 'Todos' },
  { key: 'unplanned', label: 'Sin planear' },
  { key: 'planned', label: 'Planeados' },
  { key: 'completed', label: 'Completados' }
] as const;

export const TodoList: React.FC<TodoListProps> = ({
  filteredTodos,
  currentFilter,
  counts,
  onAddTodo,
  onToggleTodo,
  onDeleteTodo,
  onFilterChange
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onAddTodo(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <div className={styles.todoSection}>
      <h2 className={styles.todoHeader}>Tareas</h2>
      
      <div className={styles.categories}>
        {filterOptions.map(({ key, label }) => (
          <div
            key={key}
            className={`${styles.category} ${currentFilter === key ? styles.active : ''}`}
            onClick={() => onFilterChange(key as FilterType)}
          >
            {label}
            <span className={styles.categoryCount}>
              {counts[key as keyof typeof counts]}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className={styles.todoForm}>
        <input
          type="text"
          className={styles.todoInput}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Agregar nueva tarea... (Enter para guardar)"
        />
      </form>

      <div className={styles.todoList}>
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggleTodo}
            onDelete={onDeleteTodo}
          />
        ))}
        {filteredTodos.length === 0 && (
          <div className={styles.emptyState}>
            No hay tareas en esta categoría
          </div>
        )}
      </div>
    </div>
  );
};