import type { Meta, StoryObj } from '@storybook/react';
import { Cell } from '../features/minesweeper/components/Cell';

const meta: Meta<typeof Cell> = {
  title: 'Minesweeper/Cell',
  component: Cell,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Hidden: Story = {
  args: {
    cell: {
      isMine: false,
      isRevealed: false,
      isFlagged: false,
      value: 0,
    },
    onClick: () => console.log('Cell clicked'),
    onRightClick: (e) => {
      e.preventDefault();
      console.log('Cell right clicked');
    },
  },
};

export const Flagged: Story = {
  args: {
    cell: {
      isMine: false,
      isRevealed: false,
      isFlagged: true,
      value: 0,
    },
    onClick: () => console.log('Cell clicked'),
    onRightClick: (e) => {
      e.preventDefault();
      console.log('Cell right clicked');
    },
  },
};

export const RevealedEmpty: Story = {
  args: {
    cell: {
      isMine: false,
      isRevealed: true,
      isFlagged: false,
      value: 0,
    },
    onClick: () => console.log('Cell clicked'),
    onRightClick: (e) => {
      e.preventDefault();
      console.log('Cell right clicked');
    },
  },
};

export const RevealedNumber: Story = {
  args: {
    cell: {
      isMine: false,
      isRevealed: true,
      isFlagged: false,
      value: 3,
    },
    onClick: () => console.log('Cell clicked'),
    onRightClick: (e) => {
      e.preventDefault();
      console.log('Cell right clicked');
    },
  },
};

export const RevealedMine: Story = {
  args: {
    cell: {
      isMine: true,
      isRevealed: true,
      isFlagged: false,
      value: 0,
    },
    onClick: () => console.log('Cell clicked'),
    onRightClick: (e) => {
      e.preventDefault();
      console.log('Cell right clicked');
    },
  },
};