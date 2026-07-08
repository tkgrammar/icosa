import { universes } from '@/data/universes'

export const campaigns = universes.flatMap((universe) => universe.campaigns)
