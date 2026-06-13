'use client'

import { createContext, useContext, useEffect, useState } from 'react'

// Each section's data is stored as an opaque JSON blob keyed by `${reportId}__${sectionKey}`
type Store = Record<string, unknown>

type ContextType = {
  getSection: (reportId: string, sectionKey: string) => unknown
  saveSection: (reportId: string, sectionKey: string, data: unknown) => void
}

const TrialReportContext = createContext<ContextType>({
  getSection: () => null,
  saveSection: () => {},
})

const STORAGE_KEY = 'trial_report_data'

export function TrialReportProvider({ children }: { children: React.ReactNode }) {
  const [store, setStore] = useState<Store>({})

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) setStore(JSON.parse(raw))
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store))
  }, [store])

  const getSection = (reportId: string, sectionKey: string) =>
    store[`${reportId}__${sectionKey}`] ?? null

  const saveSection = (reportId: string, sectionKey: string, data: unknown) =>
    setStore((prev) => ({ ...prev, [`${reportId}__${sectionKey}`]: data }))

  return (
    <TrialReportContext.Provider value={{ getSection, saveSection }}>
      {children}
    </TrialReportContext.Provider>
  )
}

export function useTrialReport() {
  return useContext(TrialReportContext)
}
