import type { Meta, StoryObj } from '@storybook/react';
import { GameHeader } from '../features/minesweeper/components/GameHeader';

const meta: Meta<typeof GameHeader> = {
  title: 'Minesweeper/GameHeader',
  component: GameHeader,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playing: Story = {
  args: {
    minesLeft: 10,
    secondsElapsed: 45,
    resetEmoji: '😊',
    onReset: () => console.log('Reset clicked'),
  },
};

export const Won: Story = {
  args: {
    minesLeft: 0,
    secondsElapsed: 123,
    resetEmoji: '😎',
    onReset: () => console.log('Reset clicked'),
  },
};

export const Lost: Story = {
  args: {
    minesLeft: 3,
    secondsElapsed: 67,
    resetEmoji: '😵',
    onReset: () => console.log('Reset clicked'),
  },
};