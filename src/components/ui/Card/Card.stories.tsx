import type { Meta, StoryObj } from '@storybook/react-vite'

import { Card } from './Card'

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  args: {
    children: (
      <>
        <h3 className="text-xl font-semibold">The Shattered Crown</h3>

        <p className="mt-2 text-sm text-gray-400">
          8 Sessions
        </p>
      </>
    ),
  },
}

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const LongContent: Story = {
  args: {
    children: (
      <>
        <h3 className="text-xl font-semibold">
          Campaign With A Very Long Name
        </h3>

        <p className="mt-2 text-sm text-gray-400">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Vestibulum feugiat sapien vitae purus convallis,
          vitae tincidunt lorem viverra.
        </p>
      </>
    ),
  },
}