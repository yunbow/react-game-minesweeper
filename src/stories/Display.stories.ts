import type { Meta, StoryObj } from '@storybook/react';
import { Display } from '../components/Display';

const meta: Meta<typeof Display> = {
  title: 'Components/Display',
  component: Display,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const MineCount: Story = {
  args: {
    value: 10,
    icon: '💣',
  },
};

export const Timer: Story = {
  args: {
    value: 123,
    icon: '⏱️',
  },
};

export const NoIcon: Story = {
  args: {
    value: 42,
  },
};