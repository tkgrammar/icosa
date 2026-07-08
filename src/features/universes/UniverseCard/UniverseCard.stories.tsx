import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'

import { UniverseCard } from './UniverseCard'

const meta: Meta<typeof UniverseCard> = {
  title: 'Features/UniverseCard',
  component: UniverseCard,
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
    universe: {
      id: '1',
      title: 'Elar\u00fbn',
      description: 'Homebrew Setting',
      campaigns: [
        {
          id: '1',
          universeId: '1',
          title: 'The Shattered Crown',
          description: 'A fragile realm reckons with a broken royal line.',
          sessionCount: 8,
        },
      ],
    },
  },
}
