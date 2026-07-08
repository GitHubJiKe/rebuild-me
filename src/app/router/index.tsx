import { Routes, Route, Navigate } from 'react-router'
import { AppLayout } from '@/components/layout/AppLayout'
import { DashboardPage } from '@/pages/dashboard'
import { ProfilePage } from '@/pages/profile'
import { TodayPage } from '@/pages/today'
import { LogPage } from '@/pages/log'
import { TrendsPage } from '@/pages/trends'
import { AiSettingsPage } from '@/pages/ai-settings'
import { DataPortabilityPage } from '@/pages/data-portability'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/today" element={<TodayPage />} />
        <Route path="/log" element={<LogPage />} />
        <Route path="/trends" element={<TrendsPage />} />
        <Route path="/ai-settings" element={<AiSettingsPage />} />
        <Route path="/data" element={<DataPortabilityPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
