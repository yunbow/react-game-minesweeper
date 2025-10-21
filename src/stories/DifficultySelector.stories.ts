import type { Meta, StoryObj } from '@storybook/react';
import { DifficultySelector } from '../features/minesweeper/components/DifficultySelector';

const meta: Meta<typeof DifficultySelector> = {
  title: 'Minesweeper/DifficultySelector',
  component: DifficultySelector,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const BeginnerSelected: Story = {
  args: {
    currentDifficulty: 'beginner',
    onDifficultyChange: (difficulty) => console.log(`Difficulty changed to ${difficulty}`),
  },
};

export const IntermediateSelected: Story = {
  args: {
    currentDifficulty: 'intermediate',
    onDifficultyChange: (difficulty) => console.log(`Difficulty changed to ${difficulty}`),
  },
};

export const ExpertSelected: Story = {
  args: {
    currentDifficulty: 'expert',
    onDifficultyChange: (difficulty) => console.log(`Difficulty changed to ${difficulty}`),
  },
};