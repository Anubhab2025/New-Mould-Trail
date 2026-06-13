'use client'

import { useState } from 'react'
import ReportHeader from '../components/ReportHeader'
import { useTrialReport } from '../../context/TrialReportContext'

const SECTION = 'observations'

type ObsRow = { id: string; no: number; observation: string; correctiveAction: string; responsibility: string; targetDate: string }
const emptyRow = (no: number): ObsRow => ({ id: crypto.randomUUID(), no, observation: '', correctiveAction: '', responsibility: '', targetDate: '' })
const freshRows = () => [emptyRow(1), emptyRow(2)]

export default function ObservationsPage() {
  const { getSection, saveSection } = useTrialReport()
  const [selectedId, setSelectedId] = useState('')
  const [rows, setRows] = useState<ObsRow[]>(freshRows)
  const [saved, setSaved] = useState(false)

  const handleSelect = (id: string) => {
    setSelectedId(id); setSaved(false)
    setRows((getSection(id, SECTION) as ObsRow[] | null) ?? freshRows())
  }
  const update = (id: string, f: keyof ObsRow, v: string) => setRows((p) => p.map((r) => r.id === id ? { ...r, [f]: v } : r))
  const addRow = () => setRows((p) => [...p, emptyRow(p.length + 1)])
  const removeRow = (id: string) => setRows((p) => p.filter((r) => r.id !== id))
  const handleSave = () => { if (!selectedId) return; saveSection(selectedId, SECTION, rows); setSaved(true); setTimeout(() => setSaved(false), 2000) }

  return (
    <main className="flex-1 px-8 py-8">
      <div className="mb-6">
        <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Section 09</p>
        <h1 className="text-2xl font-bold text-purple-900">Observations &amp; Corrective Actions</h1>
        <p className="mt-1 text-sm text-purple-500">Document any observations during the trial and required corrective actions.</p>
      </div>
      <ReportHeader selectedId={selectedId} onSelect={handleSelect} onSave={handleSave} saved={saved} sectionLabel="09 — Observations" />

      <div className="rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-purple-50 border-b border-purple-100">
          <span className="text-base font-bold text-purple-900">Observations &amp; Corrective Actions</span>
          <button onClick={addRow} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-700 text-white text-xs font-medium hover:bg-purple-800 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            Add Row
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-purple-50 border-b border-purple-100">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600 w-10">No.</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Observation / Issue</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Corrective Action Required</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Responsibility</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Target Date</th>
                <th className="w-8"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50">
              {rows.map((row, i) => (
                <tr key={row.id} className="hover:bg-purple-50/40 transition-colors">
                  <td className="px-4 py-3 text-sm text-purple-400 font-medium">{String(i+1).padStart(2,'0')}</td>
                  <td className="px-4 py-3"><textarea rows={2} value={row.observation} onChange={(e) => update(row.id,'observation',e.target.value)} placeholder="Describe the observation..." className="w-full min-w-[200px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none" /></td>
                  <td className="px-4 py-3"><textarea rows={2} value={row.correctiveAction} onChange={(e) => update(row.id,'correctiveAction',e.target.value)} placeholder="What needs to be done..." className="w-full min-w-[200px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none" /></td>
                  <td className="px-4 py-3"><input value={row.responsibility} onChange={(e) => update(row.id,'responsibility',e.target.value)} placeholder="Person / dept" className="w-full min-w-[120px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
                  <td className="px-4 py-3"><input type="date" value={row.targetDate} onChange={(e) => update(row.id,'targetDate',e.target.value)} className="w-full min-w-[130px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
                  <td className="px-4 py-3"><button onClick={() => removeRow(row.id)} className="text-purple-300 hover:text-red-500">✕</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}
