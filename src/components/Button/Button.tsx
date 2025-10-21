import React from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'difficulty' | 'reset';
  active?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'difficulty',
  active = false,
  className = ''
}) => {
  const buttonClasses = [
    styles.button,
    styles[variant],
    active && variant === 'difficulty' ? styles.active : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button className={buttonClasses} onClick={onClick}>
      {children}
    </button>
  );
};