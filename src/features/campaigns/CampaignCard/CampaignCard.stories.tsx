import type { Meta, StoryObj } from '@storybook/react-vite'

import { CampaignCard } from './CampaignCard'

const meta: Meta<typeof CampaignCard> = {
  title: 'Features/CampaignCard',
  component: CampaignCard,
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'The Shattered Crown',
    sessionCount: 8,
  },
}