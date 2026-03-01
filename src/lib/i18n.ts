import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Language = 'en' | 'th'

interface I18nStore {
  language: Language
  setLanguage: (lang: Language) => void
}

export const useI18nStore = create<I18nStore>()(
  persist(
    (set) => ({
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
    }),
    {
      name: 'language-storage',
    }
  )
)

export function useLanguage() {
  const { language, setLanguage } = useI18nStore()
  return { language, setLanguage }
}
