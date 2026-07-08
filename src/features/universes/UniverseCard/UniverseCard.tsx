import type { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import placeholderImage from '@/assets/card-placeholder.svg'
import { Card } from '@/components/ui/Card'
import type { Universe as UniverseType } from '@/types/Universe'

interface UniverseCardProps {
  universe: UniverseType
}

export const UniverseCard: FC<UniverseCardProps> = ({
  universe,
}) => {
  const navigate = useNavigate()
  const handleEnter = () => {
    navigate(`/universe/${universe.id}`)
  }

  return (
<Card
  variant="cover"
  aria-label={`Enter ${universe.title}`}
  onClick={handleEnter}
  onKeyDown={(event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      handleEnter()
    }
  }}
  role="button"
  tabIndex={0}>
  <img src={universe.imageSrc ?? placeholderImage} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 ease-standard group-hover:scale-105" /> 
    <div className="absolute inset-0 bg-linear-to-t from-background via-background/55 to-background/10" /> 
      <div className="relative z-10 flex min-h-96 flex-col justify-end p-card"> 
        <h3 className="font-heading text-display font-semibold text-primary"> {universe.title} </h3> 
        <p className="mt-sm max-w-prose text-body text-secondary"> {universe.description} </p> 
        <div className="mt-xl flex items-center justify-between gap-lg"> 
          <p className="text-caption text-muted"> {universe.campaigns.length} Campaigns </p> 
          <span className="rounded-control border border-accent bg-background/70 px-md py-xs text-caption font-semibold text-brand-accent shadow-card transition-colors group-hover:bg-brand-accent group-hover:text-inverse"> Enter </span> 
      </div> 
    </div> 
  </Card>
  )
}
