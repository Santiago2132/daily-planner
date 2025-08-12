import React from 'react';
import { Check, X } from 'lucide-react';
import type { Todo } from '../../types';
import styles from './TodoList.module.css';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <div className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}>
      <div 
        className={`${styles.todoCheckbox} ${todo.completed ? styles.checked : ''}`}
        onClick={() => onToggle(todo.id)}
      >
        {todo.completed && <Check size={14} />}
      </div>
      <div className={styles.todoText}>{todo.text}</div>
      <button 
        className={styles.todoDelete}
        onClick={() => onDelete(todo.id)}
      >
        <X size={16} />
      </button>
    </div>
  );
};