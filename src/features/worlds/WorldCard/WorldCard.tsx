import type { FC } from 'react'
import { Card } from '@/components/ui/Card'
import type { World as WorldType } from '@/types/World'

interface WorldCardProps {
  world: WorldType
}

export const WorldCard: FC<WorldCardProps> = ({
  world
}) => {
  return (
    <Card className="cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg">
      <h3 className="text-xl font-semibold">
        {world.title}
      </h3>

      <p className="mt-2 text-sm text-gray-400">
        {world.description}
      </p>
    </Card>
  )
}