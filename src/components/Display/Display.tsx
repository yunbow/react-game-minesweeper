import React from 'react';
import styles from './Display.module.css';

interface DisplayProps {
  value: number;
  icon?: string;
  className?: string;
}

export const Display: React.FC<DisplayProps> = ({ value, icon, className = '' }) => {
  return (
    <div className={`${styles.display} ${className}`}>
      {icon && `${icon} `}{value}
    </div>
  );
};