import type { FC } from 'react'
import { useParams } from 'react-router-dom'
import { Section } from '@/components/layout/Section'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { CampaignCard } from '@/features/campaigns/CampaignCard'
import { useUniverses } from '@/hooks/useUniverse'

export const UniversePage: FC = () => {
  const { universeId } = useParams()
  const { universes } = useUniverses()
  const universe = universes.find(
    (currentUniverse) => currentUniverse.id === universeId,
  )

  if (!universe) {
    return (
      <main className="min-h-screen bg-background p-page text-primary">
        <h1 className="font-heading text-display font-bold">
          Universe Not Found
        </h1>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background p-page text-primary">
      <header className="mb-section flex items-center justify-between">
        <div>
          <p className="text-caption text-secondary">Universe</p>
          <h1 className="font-heading text-display font-bold">
            {universe.title}
          </h1>
          <p className="mt-sm text-secondary">{universe.description}</p>
        </div>

        <span className="text-caption text-secondary">Profile</span>
      </header>

      <Section
        title="Campaigns"
        action={<Button>New Campaign</Button>}
        className="mb-section"
      >
        <div className="grid gap-cluster md:grid-cols-2 lg:grid-cols-3">
          {universe.campaigns.map((campaign) => (
            <CampaignCard
              key={campaign.id}
              campaign={campaign}
            />
          ))}
        </div>
      </Section>

      <Section title="Universe Overview">
        <div className="grid gap-cluster md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <h3 className="text-title font-semibold text-primary">Timeline</h3>
            <p className="mt-sm text-caption text-secondary">Coming soon</p>
          </Card>

          <Card>
            <h3 className="text-title font-semibold text-primary">NPCs</h3>
            <p className="mt-sm text-caption text-secondary">Coming soon</p>
          </Card>

          <Card>
            <h3 className="text-title font-semibold text-primary">
              Locations
            </h3>
            <p className="mt-sm text-caption text-secondary">Coming soon</p>
          </Card>
        </div>
      </Section>
    </main>
  )
}
