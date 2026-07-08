import { create } from 'zustand'
import type { Profile, AiProviderConfig } from '@/types'

interface AppState {
  /** 当前用户档案 */
  currentProfile: Profile | null
  setCurrentProfile: (profile: Profile | null) => void

  /** 当前选中的日期 */
  selectedDate: string
  setSelectedDate: (date: string) => void

  /** AI Provider 配置 */
  aiProvider: AiProviderConfig
  setAiProvider: (config: AiProviderConfig) => void

  /** 是否首次打开 */
  isFirstOpen: boolean
  setIsFirstOpen: (value: boolean) => void
}

const DEFAULT_AI_PROVIDER: AiProviderConfig = {
  type: 'deepseek',
}

export const useAppStore = create<AppState>((set) => ({
  currentProfile: null,
  setCurrentProfile: (profile) => set({ currentProfile: profile }),

  selectedDate: new Date().toISOString().slice(0, 10),
  setSelectedDate: (date) => set({ selectedDate: date }),

  aiProvider: DEFAULT_AI_PROVIDER,
  setAiProvider: (config) => {
    set({ aiProvider: config })
    try {
      localStorage.setItem('rebuild-me-ai-provider', JSON.stringify(config))
    } catch {
      // localStorage 写入失败不影响主流程
    }
  },

  isFirstOpen: true,
  setIsFirstOpen: (value) => set({ isFirstOpen: value }),
}))

/** 从 localStorage 恢复配置 */
export function hydrateAppConfig() {
  try {
    const saved = localStorage.getItem('rebuild-me-ai-provider')
    if (saved) {
      const config = JSON.parse(saved) as AiProviderConfig
      useAppStore.getState().setAiProvider(config)
    }
    const isFirst = localStorage.getItem('rebuild-me-visited')
    if (isFirst === 'true') {
      useAppStore.getState().setIsFirstOpen(false)
    }
  } catch {
    // 恢复失败使用默认值
  }
}
