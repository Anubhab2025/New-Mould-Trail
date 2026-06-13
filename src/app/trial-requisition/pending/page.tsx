'use client'

import { useState } from 'react'
import { useRequisitions, Requisition } from '../../context/RequisitionContext'

function Badge({ priority }: { priority: string }) {
  const colours: Record<string, string> = {
    high: 'bg-red-100 text-red-700',
    medium: 'bg-yellow-100 text-yellow-700',
    low: 'bg-green-100 text-green-700',
  }
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${colours[priority] ?? 'bg-purple-100 text-purple-700'}`}>
      {priority ? priority.charAt(0).toUpperCase() + priority.slice(1) : '—'}
    </span>
  )
}

function SignatureRow({
  req,
  onSave,
}: {
  req: Requisition
  onSave: (id: string, signs: Partial<Requisition>) => void
}) {
  const [signs, setSigns] = useState({
    signRequestedBy: req.signRequestedBy,
    signToolRoom: req.signToolRoom,
    signProductionManager: req.signProductionManager,
    signQualityManager: req.signQualityManager,
  })

  const set = (k: string, v: string) => setSigns((p) => ({ ...p, [k]: v }))

  return (
    <div className="border-t border-purple-100 px-6 py-5 bg-purple-50">
      <p className="text-xs font-semibold text-purple-700 uppercase tracking-wide mb-4">
        Approvals &amp; Signatures
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {([
          ['Requested By', 'signRequestedBy'],
          ['Tool Room / Mould Setter', 'signToolRoom'],
          ['Production Manager', 'signProductionManager'],
          ['Quality Manager', 'signQualityManager'],
        ] as [string, string][]).map(([label, key]) => (
          <div key={key}>
            <label className="block text-xs font-medium text-purple-500 mb-1">{label}</label>
            <input
              type="text"
              placeholder="Name / signature"
              value={(signs as Record<string, string>)[key]}
              onChange={(e) => set(key, e.target.value)}
              className="w-full rounded-lg border border-purple-200 bg-white px-3 py-2 text-sm text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-3">
        <button
          onClick={() => onSave(req.id, { ...signs, status: 'approved' })}
          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition-colors"
        >
          Approve
        </button>
        <button
          onClick={() => onSave(req.id, { ...signs, status: 'rejected' })}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors"
        >
          Reject
        </button>
      </div>
    </div>
  )
}

export default function PendingRequisitionsPage() {
  const { requisitions, updateRequisition } = useRequisitions()
  const pending = requisitions.filter((r) => r.status === 'pending')
  const [expanded, setExpanded] = useState<string | null>(null)

  const toggle = (id: string) => setExpanded((prev) => (prev === id ? null : id))

  const handleSave = (id: string, updates: Partial<Requisition>) => {
    updateRequisition(id, updates)
    setExpanded(null)
  }

  return (
    <main className="flex-1 px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-purple-900">Pending Approval</h1>
        <p className="mt-1 text-sm text-purple-500">
          Requisitions awaiting sign-off. Expand each to add signatures and approve or reject.
        </p>
      </div>

      {pending.length === 0 ? (
        <div className="rounded-xl border border-purple-200 bg-white shadow-sm flex flex-col items-center justify-center py-20 text-center">
          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <p className="text-sm font-medium text-purple-900">Nothing pending</p>
          <p className="mt-1 text-sm text-purple-400">Submit a requisition slip to see it here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {pending.map((req) => (
            <div key={req.id} className="rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
              {/* Header row */}
              <button
                onClick={() => toggle(req.id)}
                className="w-full flex items-center justify-between px-6 py-4 hover:bg-purple-50 transition-colors text-left"
              >
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="text-sm font-bold text-purple-900">{req.reportNo}</span>
                  <span className="text-sm text-purple-600">{req.mouldName || '—'}</span>
                  <span className="text-sm text-purple-400">Mould No: {req.mouldNo || '—'}</span>
                  <span className="text-sm text-purple-400">Trial: {req.trialNo || '—'}</span>
                  <span className="text-sm text-purple-400">By: {req.requestedBy || '—'}</span>
                  <Badge priority={req.priority} />
                </div>
                <div className="flex items-center gap-3 ml-4 shrink-0">
                  <span className="text-xs text-purple-400">
                    {new Date(req.submittedAt).toLocaleDateString()}
                  </span>
                  <svg
                    className={`w-5 h-5 text-purple-400 transition-transform duration-200 ${expanded === req.id ? 'rotate-180' : ''}`}
                    fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Expanded detail */}
              {expanded === req.id && (
                <>
                  <div className="px-6 py-4 border-t border-purple-100 grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3 lg:grid-cols-4 text-sm">
                    {[
                      ['Trial Date', req.trialDate],
                      ['Mould Made By', req.mouldMadeBy],
                      ['New / Modification', req.newOrMod],
                      ['Previous Result', req.previousResult],
                      ['Material Name', req.materialName],
                      ['Material Grade', req.materialGrade],
                      ['Material Colour', req.materialColour],
                      ['Lot / Batch No.', req.lotNo],
                      ['Drying Temp (°C)', req.dryingTemp],
                      ['Drying Time (hrs)', req.dryingTime],
                      ['Material Ready', req.materialReady],
                      ['Material Qty (kg)', req.materialQty],
                      ['Insert Part No.', req.insertPartNo],
                      ['Insert Material', req.insertMaterial],
                      ['Insert Qty/Shot', req.insertQty],
                      ['Insert Ready', req.insertReady],
                      ['Shots Required', req.shotsRequired],
                      ['Machine Allocated', req.machineAllocated],
                      ['Target Duration', req.targetDuration],
                      ['Drawing Available', req.drawingAvailable],
                      ['Customer Witness', req.customerWitness],
                    ].map(([label, val]) => (
                      <div key={label}>
                        <p className="text-xs text-purple-400">{label}</p>
                        <p className="font-medium text-purple-900">{val || '—'}</p>
                      </div>
                    ))}
                    {req.objective && (
                      <div className="col-span-2 sm:col-span-3 lg:col-span-4">
                        <p className="text-xs text-purple-400">Objective</p>
                        <p className="font-medium text-purple-900">{req.objective}</p>
                      </div>
                    )}
                  </div>

                  {/* Signatures section */}
                  <SignatureRow req={req} onSave={handleSave} />
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
