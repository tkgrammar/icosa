import { useState } from 'react'

import { universes as initialUniverses } from '@/data/universes'
import type { Universe as UniverseType } from '@/types/Universe'

export const useUniverses = () => {
  const [universes, setUniverses] =
    useState<UniverseType[]>(initialUniverses)

  const addUniverse = (title: string) => {
    const universe: UniverseType = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: 'A Whole New Universe',
      campaigns: [],
    }

    setUniverses((current) => [...current, universe])
  }

  return {
    universes,
    addUniverse,
  }
}
