import { useState } from 'react'

import { campaigns as initialCampaigns } from '@/data/campaigns'
import type { Campaign as CampaignType } from '@/types/Campaign'

export const useCampaigns = () => {
  const [campaigns, setCampaigns] =
    useState<CampaignType[]>(initialCampaigns)

  const addCampaign = (universeId: string, title: string) => {
    const campaign: CampaignType = {
      id: crypto.randomUUID(),
      universeId,
      title,
      description: 'A new campaign within this universe.',
      sessionCount: 0,
    }

    setCampaigns((current) => [...current, campaign])
  }

  return {
    campaigns,
    addCampaign,
  }
}
