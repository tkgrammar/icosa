import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { CampaignPage } from '@/pages/CampaignPage'
import { HubPage } from '@/pages/HubPage'
import { LoginPage } from '@/pages/LoginPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { UniversePage } from '@/pages/UniversePage'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HubPage />} />
        <Route path="/hub" element={<HubPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/universe/:universeId" element={<UniversePage />} />
        <Route
          path="/universe/:universeId/campaign/:campaignId"
          element={<CampaignPage />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
