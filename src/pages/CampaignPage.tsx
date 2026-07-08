import type { FC } from 'react'
import { useParams } from 'react-router-dom'
import { Section } from '@/components/layout/Section'
import { Card } from '@/components/ui/Card'
import { useUniverses } from '@/hooks/useUniverse'

export const CampaignPage: FC = () => {
  const { universeId, campaignId } = useParams()
  const { universes } = useUniverses()
  const universe = universes.find(
    (currentUniverse) => currentUniverse.id === universeId,
  )
  const campaign = universe?.campaigns.find(
    (currentCampaign) => currentCampaign.id === campaignId,
  )

  if (!universe || !campaign) {
    return (
      <main className="min-h-screen bg-background p-page text-primary">
        <h1 className="font-heading text-display font-bold">
          Campaign Not Found
        </h1>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background p-page text-primary">
      <header className="mb-section flex items-center justify-between">
        <div>
          <p className="text-caption text-secondary">{universe.title}</p>
          <h1 className="font-heading text-display font-bold">
            {campaign.title}
          </h1>
          <p className="mt-sm text-secondary">
            {campaign.sessionCount} Sessions
          </p>
        </div>

        <span className="text-caption text-secondary">Profile</span>
      </header>

      <Section title="Campaign">
        <div className="grid gap-cluster md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <h3 className="text-title font-semibold text-primary">Sessions</h3>
            <p className="mt-sm text-caption text-secondary">Coming soon</p>
          </Card>

          <Card>
            <h3 className="text-title font-semibold text-primary">Players</h3>
            <p className="mt-sm text-caption text-secondary">Coming soon</p>
          </Card>

          <Card>
            <h3 className="text-title font-semibold text-primary">Notes</h3>
            <p className="mt-sm text-caption text-secondary">Coming soon</p>
          </Card>
        </div>
      </Section>
    </main>
  )
}
