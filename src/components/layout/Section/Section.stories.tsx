import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from '../../ui/Button'
import { Section } from './Section'

const meta: Meta<typeof Section> = {
  title: 'Layout/Section',
  component: Section,
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: 'Campaigns',
    action: <Button>New</Button>,
    children: (
      <div className="rounded-card border border-dashed border-default p-card text-secondary">
        Content goes here
      </div>
    ),
  },
}
