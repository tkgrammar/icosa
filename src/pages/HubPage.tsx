import { useState, type FC } from 'react'
import { Section } from '@/components/layout/Section'
import { Button } from '@/components/ui/Button'
import { CampaignCard } from '@/features/campaigns/CampaignCard'
import { campaigns as campaignData } from '@/data/campaigns'
import type { Campaign as CampaignType } from '@/types/Campaign'
import { WorldCard } from '@/features/worlds/WorldCard'
import { worlds as worldData} from '@/data/worlds'
import type { World as WorldType } from '@/types/World'

export const HubPage: FC = () => {

  const [campaigns, setCampaigns] = useState<CampaignType[]>(campaignData)
  const [worlds, setWorlds] = useState<WorldType[]>(worldData)

  const handleNewCampaign = () => {
    const title = window.prompt('Campaign name')

    if (!title?.trim()) {
      return
    } 

    const newCampaign: CampaignType = {
      id: crypto.randomUUID(),
      title: title.trim(),
      sessionCount: 0,
    }

    setCampaigns((current) => [...current, newCampaign])
  }

    const handleNewWorld = () => {
    const title = window.prompt('World name')

    if (!title?.trim()) {
      return
    } 

    const newWorld: WorldType = {
      description: 'A Whole New World',
      id: crypto.randomUUID(),
      title: title.trim(),
    }

    setWorlds((current) => [...current, newWorld])
  }

  return (
    <main className="min-h-screen p-8">
      <header className="mb-10 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Icosa</h1>

        <span>Profile</span>
      </header>

      <Section
        title="Campaigns"
        action={<Button onClick={handleNewCampaign}>New Campaign</Button>}
        className="mb-10"
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
            />
          ))}
        </div>
      </Section>

      <Section
        title="Worlds"
        action={<Button onClick={handleNewWorld}>New World</Button>}
      >
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {worlds.map((world) => (
            <WorldCard
              key={world.id}
              world={world}
            />
          ))}
        </div>
      </Section>
    </main>
  )
}
