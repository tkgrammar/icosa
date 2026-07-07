import type { FC } from 'react'
import type { Campaign as CampaignType } from '@/types/Campaign'
import { Card } from '@/components/ui/Card'

interface CampaignCardProps {
  campaign: CampaignType
}

export const CampaignCard: FC<CampaignCardProps> = ({
  campaign,
}) => {
  return (
    <Card className="cursor-pointer transition-all hover:-translate-y-1 hover:shadow-lg">
      <h3 className="text-xl font-semibold">
        {campaign.title}
      </h3>

      <p className="mt-2 text-sm text-gray-400">
        {campaign.sessionCount} Sessions
      </p>
    </Card>
  )
}