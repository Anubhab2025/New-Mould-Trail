'use client'

import { useState } from 'react'
import { useRequisitions, Requisition } from '../../context/RequisitionContext'

const statusColour: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  approved: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
}

const priorityColour: Record<string, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-green-100 text-green-700',
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-purple-400">{label}</p>
      <p className="text-sm font-medium text-purple-900">{value || '—'}</p>
    </div>
  )
}

function RequisitionCard({ req }: { req: Requisition }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-purple-50 transition-colors text-left"
      >
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-sm font-bold text-purple-900">{req.reportNo}</span>
          <span className="text-sm text-purple-700">{req.mouldName || '—'}</span>
          <span className="text-sm text-purple-500">Mould No: {req.mouldNo || '—'}</span>
          <span className="text-sm text-purple-500">Trial: {req.trialNo || '—'}</span>
          <span className="text-sm text-purple-500">By: {req.requestedBy || '—'}</span>
          {req.priority && (
            <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${priorityColour[req.priority] ?? 'bg-purple-100 text-purple-700'}`}>
              {req.priority.charAt(0).toUpperCase() + req.priority.slice(1)}
            </span>
          )}
          <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColour[req.status]}`}>
            {req.status.charAt(0).toUpperCase() + req.status.slice(1)}
          </span>
        </div>
        <div className="flex items-center gap-3 ml-4 shrink-0">
          <span className="text-xs text-purple-400">{new Date(req.submittedAt).toLocaleDateString()}</span>
          <svg
            className={`w-5 h-5 text-purple-400 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
          </svg>
        </div>
      </button>

      {/* Expanded detail */}
      {open && (
        <div className="border-t border-purple-100">

          {/* Section: Report & Trial Info */}
          <div className="px-6 py-4 border-b border-purple-50">
            <p className="text-xs font-semibold uppercase tracking-wide text-purple-400 mb-3">Report &amp; Trial Information</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              <DetailRow label="Report No." value={req.reportNo} />
              <DetailRow label="Trial No." value={req.trialNo} />
              <DetailRow label="Trial Date Requested" value={req.trialDate} />
              <DetailRow label="Requested By" value={req.requestedBy} />
              <DetailRow label="Mould Made By" value={req.mouldMadeBy} />
              <DetailRow label="New Mould / Modification" value={req.newOrMod} />
              <DetailRow label="Previous Trial Result" value={req.previousResult} />
            </div>
          </div>

          {/* Section: Mould Info */}
          <div className="px-6 py-4 border-b border-purple-50">
            <p className="text-xs font-semibold uppercase tracking-wide text-purple-400 mb-3">Mould Information</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              <DetailRow label="Mould Name" value={req.mouldName} />
              <DetailRow label="Mould No." value={req.mouldNo} />
            </div>
          </div>

          {/* Section: Material Info */}
          <div className="px-6 py-4 border-b border-purple-50">
            <p className="text-xs font-semibold uppercase tracking-wide text-purple-400 mb-3">Material Information</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              <DetailRow label="Material Name" value={req.materialName} />
              <DetailRow label="Material Grade" value={req.materialGrade} />
              <DetailRow label="Material Colour" value={req.materialColour} />
              <DetailRow label="Lot / Batch No." value={req.lotNo} />
              <DetailRow label="Drying Temp (°C)" value={req.dryingTemp} />
              <DetailRow label="Drying Time (hrs)" value={req.dryingTime} />
              <DetailRow label="Material Ready" value={req.materialReady} />
              <DetailRow label="Material Qty (kg)" value={req.materialQty} />
            </div>
          </div>

          {/* Section: Insert Info */}
          <div className="px-6 py-4 border-b border-purple-50">
            <p className="text-xs font-semibold uppercase tracking-wide text-purple-400 mb-3">Insert Information</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              <DetailRow label="Insert Part No." value={req.insertPartNo} />
              <DetailRow label="Insert Material" value={req.insertMaterial} />
              <DetailRow label="Insert Qty per Shot" value={req.insertQty} />
              <DetailRow label="Insert Ready &amp; Inspected" value={req.insertReady} />
            </div>
          </div>

          {/* Section: Trial Requirements */}
          <div className="px-6 py-4 border-b border-purple-50">
            <p className="text-xs font-semibold uppercase tracking-wide text-purple-400 mb-3">Trial Requirements</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              <DetailRow label="No. of Shots Required" value={req.shotsRequired} />
              <DetailRow label="Machine Allocated" value={req.machineAllocated} />
              <DetailRow label="Target Trial Duration" value={req.targetDuration} />
              <DetailRow label="Drawing / Spec Available" value={req.drawingAvailable} />
              <DetailRow label="Customer Witness" value={req.customerWitness} />
              <DetailRow label="Priority" value={req.priority} />
            </div>
            {req.objective && (
              <div className="mt-3">
                <p className="text-xs text-purple-400">Reason for Trial / Objective</p>
                <p className="text-sm font-medium text-purple-900 mt-0.5">{req.objective}</p>
              </div>
            )}
          </div>

          {/* Section: Approvals & Signatures */}
          <div className="px-6 py-4 bg-purple-50">
            <p className="text-xs font-semibold uppercase tracking-wide text-purple-400 mb-3">Approvals &amp; Signatures</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <DetailRow label="Requested By (Sign)" value={req.signRequestedBy} />
              <DetailRow label="Tool Room / Mould Setter" value={req.signToolRoom} />
              <DetailRow label="Production Manager" value={req.signProductionManager} />
              <DetailRow label="Quality Manager" value={req.signQualityManager} />
            </div>
          </div>

        </div>
      )}
    </div>
  )
}

export default function AllRequisitionsPage() {
  const { requisitions } = useRequisitions()

  return (
    <main className="flex-1 px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-purple-900">All Requisitions</h1>
        <p className="mt-1 text-sm text-purple-500">
          Click any row to expand full details.
        </p>
      </div>

      {requisitions.length === 0 ? (
        <div className="rounded-xl border border-purple-200 bg-white shadow-sm flex flex-col items-center justify-center py-20 text-center">
          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 6.75h12M8.25 12h12m-12 5.25h12" />
            </svg>
          </div>
          <p className="text-sm font-medium text-purple-900">No requisitions found</p>
          <p className="mt-1 text-sm text-purple-400">Submitted slips will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {requisitions.map((req) => (
            <RequisitionCard key={req.id} req={req} />
          ))}
        </div>
      )}
    </main>
  )
}
