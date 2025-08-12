import React from 'react';
import { Sidebar } from '../Sidebar/Sidebar';
import type { SidebarMode } from '../../types';
import styles from './Layout.module.css';

interface LayoutProps {
  children: React.ReactNode;
  activeMode: SidebarMode;
  isFocusMode: boolean;
  onModeChange: (mode: SidebarMode) => void;
  onAddWidget: (type: string) => void;
}

export const Layout: React.FC<LayoutProps> = ({
  children,
  activeMode,
  isFocusMode,
  onModeChange,
  onAddWidget
}) => {
  return (
    <div className={`${styles.container} ${isFocusMode ? styles.focusMode : ''}`}>
      <Sidebar 
        activeMode={activeMode}
        onModeChange={onModeChange}
        onAddWidget={onAddWidget}
      />
      <main className={styles.mainContent}>
        {children}
      </main>
    </div>
  );
};