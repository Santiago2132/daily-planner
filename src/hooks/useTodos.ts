import { useLocalStorage } from './useLocalStorage';
import type { Todo, FilterType } from '../types';
import { STORAGE_KEYS } from '../utils/storage';
import { useMemo } from 'react';

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>(STORAGE_KEYS.TODOS, []);

  const addTodo = (text: string, planned = false) => {
    const newTodo: Todo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      planned,
      createdAt: new Date().toISOString()
    };
    setTodos(prev => [...prev, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(prev => 
      prev.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };

  const updateTodo = (id: number, updates: Partial<Todo>) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, ...updates } : todo
      )
    );
  };

  const getFilteredTodos = (filter: FilterType) => {
    return useMemo(() => {
      switch (filter) {
        case 'planned':
          return todos.filter(todo => todo.planned);
        case 'unplanned':
          return todos.filter(todo => !todo.planned);
        case 'completed':
          return todos.filter(todo => todo.completed);
        default:
          return todos;
      }
    }, [todos, filter]);
  };

  const getCounts = () => {
    return useMemo(() => ({
      all: todos.length,
      planned: todos.filter(t => t.planned).length,
      unplanned: todos.filter(t => !t.planned).length,
      completed: todos.filter(t => t.completed).length
    }), [todos]);
  };

  return {
    todos,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    getFilteredTodos,
    getCounts
  };
}