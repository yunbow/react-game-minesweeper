import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../components/Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['difficulty', 'reset'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Difficulty: Story = {
  args: {
    children: '初級',
    variant: 'difficulty',
    onClick: () => console.log('Difficulty button clicked'),
  },
};

export const DifficultyActive: Story = {
  args: {
    children: '初級',
    variant: 'difficulty',
    active: true,
    onClick: () => console.log('Active difficulty button clicked'),
  },
};

export const Reset: Story = {
  args: {
    children: '😊',
    variant: 'reset',
    onClick: () => console.log('Reset button clicked'),
  },
};