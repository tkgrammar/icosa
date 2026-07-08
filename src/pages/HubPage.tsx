import type { FC } from 'react'
import { Section } from '@/components/layout/Section'
import { Button } from '@/components/ui/Button'
import { UniverseCard } from '@/features/universes/UniverseCard'
import { useUniverses } from '@/hooks/useUniverse'

export const HubPage: FC = () => {
  const { universes, addUniverse } = useUniverses()

  const handleNewUniverse = () => {
    const title = window.prompt('Universe name')
    if (!title?.trim()) {
      return
    } 
    addUniverse(title.trim())
  }

  return (
    <main className="min-h-screen bg-background p-page text-primary">
      <header className="mb-section flex items-center justify-between">
        <h1 className="font-heading text-display font-bold">Icosa</h1>

        <span className="text-caption text-secondary">Profile</span>
      </header>

      <Section
        title="The Multiverse"
        action={<Button onClick={handleNewUniverse}>New Universe</Button>}
      >
        <div className="grid gap-2xl lg:grid-cols-2">
          {universes.map((universe) => (
            <UniverseCard
              key={universe.id}
              universe={universe}
            />
          ))}
        </div>
      </Section>
    </main>
  )
}
