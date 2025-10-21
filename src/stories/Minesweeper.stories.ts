import type { Meta, StoryObj } from '@storybook/react';
import { Minesweeper } from '../features/minesweeper/Minesweeper';

const meta: Meta<typeof Minesweeper> = {
  title: 'Minesweeper/Game',
  component: Minesweeper,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};