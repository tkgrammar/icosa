import type { FC } from 'react'
import { useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/Button'

export const LoginPage: FC = () => {
  const navigate = useNavigate()

  const handleEnter = () => {
    navigate('/hub')
  }

  return (
    <main className="flex min-h-screen items-center justify-center">
      <section className="flex flex-col items-center gap-6">
        <h1 className="text-6xl font-bold">ICOSA</h1>

        <p className="text-lg text-gray-500">
          Connected TTRPG Campaign Management
        </p>

        <Button onClick={handleEnter}>
          Enter Icosa
        </Button>

        <small className="text-sm text-gray-400">
          Version 0.0.1
        </small>
      </section>
    </main>
  )
}