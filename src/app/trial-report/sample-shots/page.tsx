'use client'

import { useState } from 'react'
import ReportHeader from '../components/ReportHeader'
import { useTrialReport } from '../../context/TrialReportContext'

const SECTION = 'sample-shots'

type ShotRow = { id: string; shotNo: string; status: 'OK'|'NG'|'NA'|''; remarks: string }
type SectionData = { rows: ShotRow[]; verdict: string }

const defaultShots = ['Shot 01 — Purge / Setup shot','Shot 02 — First material shot','Shot 03 — Process adjustment shot','Shot 04 — Stable condition shot','Shot 05 — Approval sample shot','Shot 06 — Approval sample shot','Shot 07 — Approval sample shot']
const freshRows = (): ShotRow[] => defaultShots.map((s) => ({ id: crypto.randomUUID(), shotNo: s, status: '', remarks: '' }))

function StatusBtn({ value, active, onClick }: { value: string; active: boolean; onClick: () => void }) {
  const c: Record<string, string> = {
    OK: active ? 'bg-green-600 text-white' : 'bg-green-50 text-green-700 hover:bg-green-100',
    NG: active ? 'bg-red-600 text-white' : 'bg-red-50 text-red-700 hover:bg-red-100',
    NA: active ? 'bg-zinc-400 text-white' : 'bg-zinc-50 text-zinc-500 hover:bg-zinc-100',
  }
  return <button type="button" onClick={onClick} className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${c[value]}`}>{value}</button>
}

export default function SampleShotsPage() {
  const { getSection, saveSection } = useTrialReport()
  const [selectedId, setSelectedId] = useState('')
  const [rows, setRows] = useState<ShotRow[]>(freshRows)
  const [verdict, setVerdict] = useState('')
  const [saved, setSaved] = useState(false)

  const handleSelect = (id: string) => {
    setSelectedId(id); setSaved(false)
    const existing = getSection(id, SECTION) as SectionData | null
    setRows(existing?.rows ?? freshRows())
    setVerdict(existing?.verdict ?? '')
  }
  const update = (id: string, f: keyof ShotRow, v: string) => setRows((p) => p.map((r) => r.id === id ? { ...r, [f]: v } : r))
  const addRow = () => setRows((p) => [...p, { id: crypto.randomUUID(), shotNo: `Shot ${String(p.length+1).padStart(2,'0')} — `, status: '', remarks: '' }])
  const removeRow = (id: string) => setRows((p) => p.filter((r) => r.id !== id))
  const handleSave = () => { if (!selectedId) return; saveSection(selectedId, SECTION, { rows, verdict }); setSaved(true); setTimeout(() => setSaved(false), 2000) }

  return (
    <main className="flex-1 px-8 py-8">
      <div className="mb-6">
        <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Section 08</p>
        <h1 className="text-2xl font-bold text-purple-900">Sample Shot Disposition</h1>
        <p className="mt-1 text-sm text-purple-500">Record disposition and action for each sample shot.</p>
      </div>
      <ReportHeader selectedId={selectedId} onSelect={handleSelect} onSave={handleSave} saved={saved} sectionLabel="08 — Sample Shots" />

      <div className="space-y-6">
        <div className="rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-6 py-4 bg-purple-50 border-b border-purple-100">
            <span className="text-base font-bold text-purple-900">Sample Shots</span>
            <button onClick={addRow} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-700 text-white text-xs font-medium hover:bg-purple-800 transition-colors">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
              Add Shot
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-purple-50 border-b border-purple-100">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Shot No.</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Remarks / Action</th>
                  <th className="w-8"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-50">
                {rows.map((row) => (
                  <tr key={row.id} className="hover:bg-purple-50/40 transition-colors">
                    <td className="px-4 py-3"><input value={row.shotNo} onChange={(e) => update(row.id,'shotNo',e.target.value)} className="w-full min-w-[220px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
                    <td className="px-4 py-3"><div className="flex gap-1">{(['OK','NG','NA'] as const).map((s) => <StatusBtn key={s} value={s} active={row.status===s} onClick={() => update(row.id,'status',row.status===s?'':s)} />)}</div></td>
                    <td className="px-4 py-3"><input value={row.remarks} onChange={(e) => update(row.id,'remarks',e.target.value)} placeholder="Tag and store sample" className="w-full min-w-[200px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
                    <td className="px-4 py-3"><button onClick={() => removeRow(row.id)} className="text-purple-300 hover:text-red-500">✕</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
          <div className="px-6 py-4 bg-purple-50 border-b border-purple-100">
            <span className="text-base font-bold text-purple-900">Overall Trial Result</span>
            <p className="text-xs text-purple-400 mt-0.5">Based on all checks above — select final verdict</p>
          </div>
          <div className="px-6 py-5 flex flex-wrap gap-3">
            {[
              { value: 'approved', label: '✅ APPROVED — Proceed to Production', colour: 'bg-green-600' },
              { value: 'conditional', label: '⚠️ CONDITIONAL — Minor corrections needed', colour: 'bg-yellow-500' },
              { value: 'rejected', label: '❌ REJECTED — Mould to go back for rework', colour: 'bg-red-600' },
            ].map((opt) => (
              <button key={opt.value} type="button" onClick={() => setVerdict(opt.value)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold text-white transition-all ${opt.colour} ${verdict===opt.value?'ring-4 ring-offset-2 ring-purple-400 scale-105':'opacity-70 hover:opacity-100'}`}>
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
