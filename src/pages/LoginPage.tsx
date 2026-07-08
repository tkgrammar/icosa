import type { FC } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/Button'

export const LoginPage: FC = () => {
  const navigate = useNavigate()

  const handleEnter = () => {
    navigate('/hub')
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background text-primary">
      <section className="flex flex-col items-center gap-cluster">
        <h1 className="font-heading text-brand font-bold">ICOSA</h1>

        <p className="text-lead text-muted">
          Connected TTRPG Campaign Management
        </p>

        <Button onClick={handleEnter}>
          Enter Icosa
        </Button>

        <small className="text-caption text-secondary">
          Version 0.0.1
        </small>
      </section>
    </main>
  )
}
