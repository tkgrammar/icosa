import type { Campaign } from '@/types/Campaign'

export interface Universe {
  id: string
  title: string
  description: string
  imageSrc?: string
  campaigns: Campaign[]
}
