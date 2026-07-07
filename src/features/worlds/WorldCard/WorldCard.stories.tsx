import type { Meta, StoryObj } from '@storybook/react-vite'

import { WorldCard } from './WorldCard'

const meta: Meta<typeof WorldCard> = {
  title: 'Features/WorldCard',
  component: WorldCard,
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
args: {
  title: 'Elarûn',
  description: 'Homebrew Setting',
}
}