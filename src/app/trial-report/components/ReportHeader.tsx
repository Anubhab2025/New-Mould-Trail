'use client'

import { useRequisitions } from '../../context/RequisitionContext'

type Props = {
  selectedId: string
  onSelect: (id: string) => void
  onSave: () => void
  saved: boolean
  sectionLabel: string
}

export default function ReportHeader({ selectedId, onSelect, onSave, saved, sectionLabel }: Props) {
  const { requisitions } = useRequisitions()
  const approved = requisitions.filter((r) => r.status === 'approved')

  const selected = approved.find((r) => r.id === selectedId)

  return (
    <div className="mb-6 rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
      <div className="px-6 py-4 bg-purple-50 border-b border-purple-100 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-purple-400 uppercase tracking-widest">{sectionLabel}</p>
          <p className="text-sm text-purple-600 mt-0.5">Select an approved requisition to fill this section</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedId}
            onChange={(e) => onSelect(e.target.value)}
            className="rounded-lg border border-purple-200 bg-white px-3 py-2 text-sm text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-500 min-w-[220px]"
          >
            <option value="">— Select Approved Requisition —</option>
            {approved.map((r) => (
              <option key={r.id} value={r.id}>
                {r.reportNo} · {r.mouldName || r.mouldNo || 'Untitled'}
              </option>
            ))}
          </select>
          <button
            onClick={onSave}
            disabled={!selectedId}
            className="rounded-lg bg-purple-700 px-5 py-2 text-sm font-medium text-white hover:bg-purple-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {saved ? '✓ Saved' : 'Save'}
          </button>
        </div>
      </div>

      {/* Show selected requisition info */}
      {selected && (
        <div className="px-6 py-3 flex flex-wrap gap-6 text-sm">
          <span><span className="text-purple-400 text-xs">Report No.</span> <span className="font-semibold text-purple-900 ml-1">{selected.reportNo}</span></span>
          <span><span className="text-purple-400 text-xs">Mould</span> <span className="font-semibold text-purple-900 ml-1">{selected.mouldName || '—'}</span></span>
          <span><span className="text-purple-400 text-xs">Mould No.</span> <span className="font-semibold text-purple-900 ml-1">{selected.mouldNo || '—'}</span></span>
          <span><span className="text-purple-400 text-xs">Trial No.</span> <span className="font-semibold text-purple-900 ml-1">{selected.trialNo || '—'}</span></span>
          <span><span className="text-purple-400 text-xs">Requested By</span> <span className="font-semibold text-purple-900 ml-1">{selected.requestedBy || '—'}</span></span>
          <span><span className="text-purple-400 text-xs">Material</span> <span className="font-semibold text-purple-900 ml-1">{selected.materialName || '—'}</span></span>
        </div>
      )}
    </div>
  )
}
