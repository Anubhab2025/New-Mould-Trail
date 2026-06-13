'use client'

import { createContext, useContext, useEffect, useState } from 'react'

export type Requisition = {
  id: string
  reportNo: string
  trialNo: string
  trialDate: string
  requestedBy: string
  mouldMadeBy: string
  newOrMod: string
  previousResult: string
  mouldName: string
  mouldNo: string
  materialName: string
  materialGrade: string
  materialColour: string
  lotNo: string
  dryingTemp: string
  dryingTime: string
  materialReady: string
  materialQty: string
  insertPartNo: string
  insertMaterial: string
  insertQty: string
  insertReady: string
  objective: string
  shotsRequired: string
  machineAllocated: string
  targetDuration: string
  drawingAvailable: string
  customerWitness: string
  priority: string
  status: 'pending' | 'approved' | 'rejected'
  // signatures added in pending page
  signRequestedBy: string
  signToolRoom: string
  signProductionManager: string
  signQualityManager: string
  submittedAt: string
}

type ContextType = {
  requisitions: Requisition[]
  addRequisition: (r: Requisition) => void
  updateRequisition: (id: string, updates: Partial<Requisition>) => void
}

const RequisitionContext = createContext<ContextType>({
  requisitions: [],
  addRequisition: () => {},
  updateRequisition: () => {},
})

export function RequisitionProvider({ children }: { children: React.ReactNode }) {
  const [requisitions, setRequisitions] = useState<Requisition[]>([])

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('requisitions')
    if (stored) setRequisitions(JSON.parse(stored))
  }, [])

  // Persist to localStorage on change
  useEffect(() => {
    localStorage.setItem('requisitions', JSON.stringify(requisitions))
  }, [requisitions])

  const addRequisition = (r: Requisition) => {
    setRequisitions((prev) => [r, ...prev])
  }

  const updateRequisition = (id: string, updates: Partial<Requisition>) => {
    setRequisitions((prev) =>
      prev.map((r) => (r.id === id ? { ...r, ...updates } : r))
    )
  }

  return (
    <RequisitionContext.Provider value={{ requisitions, addRequisition, updateRequisition }}>
      {children}
    </RequisitionContext.Provider>
  )
}

export function useRequisitions() {
  return useContext(RequisitionContext)
}
