import React from 'react';
import { Button } from '../../../../components/Button';
import { Difficulty } from '../../types';
import { DIFFICULTY_LABELS } from '../../../../Config';
import styles from './DifficultySelector.module.css';

interface DifficultySelectorProps {
  currentDifficulty: Difficulty;
  onDifficultyChange: (difficulty: Difficulty) => void;
}

export const DifficultySelector: React.FC<DifficultySelectorProps> = ({
  currentDifficulty,
  onDifficultyChange
}) => {
  const difficulties: Difficulty[] = ['beginner', 'intermediate', 'expert'];

  return (
    <div className={styles.difficultySelector}>
      {difficulties.map(difficulty => (
        <Button
          key={difficulty}
          onClick={() => onDifficultyChange(difficulty)}
          active={currentDifficulty === difficulty}
        >
          {DIFFICULTY_LABELS[difficulty]}
        </Button>
      ))}
    </div>
  );
};