import React from 'react';
import { Calendar, Target, BarChart3, Timer, StickyNote, Settings } from 'lucide-react';
import type { SidebarMode } from '../../types';
import styles from './Sidebar.module.css';

interface SidebarProps {
  activeMode: SidebarMode;
  onModeChange: (mode: SidebarMode) => void;
  onAddWidget: (type: string) => void;
}

const sidebarItems = [
  { id: 'planner', icon: Calendar, label: 'Planner' },
  { id: 'focus', icon: Target, label: 'Concentración' },
  { id: 'analytics', icon: BarChart3, label: 'Estadísticas' },
  { id: 'settings', icon: Settings, label: 'Configuración' }
] as const;

const widgetItems = [
  { id: 'timer', icon: Timer, label: 'Timer' },
  { id: 'notes', icon: StickyNote, label: 'Notas' }
] as const;

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeMode, 
  onModeChange, 
  onAddWidget 
}) => {
  return (
    <div className={styles.sidebar}>
      {sidebarItems.map(({ id, icon: Icon, label }) => (
        <div
          key={id}
          className={`${styles.sidebarItem} ${activeMode === id ? styles.active : ''}`}
          onClick={() => onModeChange(id as SidebarMode)}
          title={label}
        >
          <Icon size={24} />
        </div>
      ))}
      
      <div className={styles.divider} />
      
      {widgetItems.map(({ id, icon: Icon, label }) => (
        <div
          key={id}
          className={styles.sidebarItem}
          onClick={() => onAddWidget(id)}
          title={label}
        >
          <Icon size={20} />
        </div>
      ))}
    </div>
  );
};