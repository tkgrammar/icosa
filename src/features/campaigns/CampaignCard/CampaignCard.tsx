import type { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Campaign as CampaignType } from '@/types/Campaign'
import placeholderImage from '@/assets/card-placeholder.svg'
import { Card } from '@/components/ui/Card'

interface CampaignCardProps {
  campaign: CampaignType
}

export const CampaignCard: FC<CampaignCardProps> = ({
  campaign,
}) => {
  const navigate = useNavigate()
  const handleEnter = () => {
    navigate(`/universe/${campaign.universeId}/campaign/${campaign.id}`)
  }

  return (
<Card
  variant="interactive"
  aria-label={`Enter ${campaign.title}`}
  onClick={handleEnter}
  onKeyDown={(event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleEnter()
    }
  }}
  role="button"
  tabIndex={0}
>
  <img src={campaign.imageSrc ?? placeholderImage} alt="" className="mb-lg aspect-video w-full rounded-panel border border-default object-cover" /> 
  <h3 className="text-title font-semibold text-primary"> {campaign.title} </h3> 
  <p className="mt-sm text-caption text-secondary"> {campaign.description} </p>
  <div className="mt-lg flex items-center justify-between gap-lg"> 
    <p className="text-caption text-muted"> {campaign.sessionCount} Sessions </p> 
    <span className="rounded-control border border-accent px-md py-xs text-caption font-semibold text-brand-accent transition-colors group-hover:bg-brand-accent group-hover:text-inverse"> Enter </span> 
  </div> 
</Card>
  )
}
