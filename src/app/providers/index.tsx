import type { ReactNode } from 'react'
import { HashRouter } from 'react-router'

export function AppProvider({ children }: { children: ReactNode }) {
  return (
    <HashRouter>
      {children}
    </HashRouter>
  )
}
