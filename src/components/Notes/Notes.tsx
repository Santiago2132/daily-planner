import React from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../../utils/storage';
import styles from './Notes.module.css';

export const Notes: React.FC = () => {
  const [notes, setNotes] = useLocalStorage(STORAGE_KEYS.NOTES, '');

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value);
  };

  return (
    <div className={styles.notesWidget}>
      <h3 className={styles.notesHeader}>Notas Rápidas</h3>
      <textarea
        className={styles.notesTextarea}
        value={notes}
        onChange={handleChange}
        placeholder="Escribe tus notas aquí..."
      />
    </div>
  );
};