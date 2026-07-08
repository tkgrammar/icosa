import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'

import { CampaignCard } from './CampaignCard'

const meta: Meta<typeof CampaignCard> = {
  title: 'Features/CampaignCard',
  component: CampaignCard,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    campaign: {
      id: '1',
      universeId: '1',
      title: 'The Shattered Crown',
      description: 'A fragile realm reckons with a broken royal line.',
      sessionCount: 8,
    },
  },
}
