'use client'

import { useState } from 'react'
import ReportHeader from '../components/ReportHeader'
import { useTrialReport } from '../../context/TrialReportContext'

const SECTION = 'visual-inspection'

type DefectRow = { id: string; defect: string; instruction: string; cav1: 'OK'|'NG'|'NA'|''; cav2: 'OK'|'NG'|'NA'|''; remarks: string }

const defaults = [
  { defect: 'Short shot (incomplete filling)', instruction: 'Fill level check' },
  { defect: 'Flash / burr at parting line', instruction: 'PL and overflow areas' },
  { defect: 'Sink marks on visible surfaces', instruction: 'Thick sections / ribs' },
  { defect: 'Weld lines / knit lines', instruction: 'Flow convergence points' },
  { defect: 'Warpage / distortion', instruction: 'Place on flat surface' },
  { defect: 'Surface finish — as per drawing / spec', instruction: 'Gloss / texture / witness mark' },
  { defect: 'Burn marks / diesel effect', instruction: 'End of flow / vents' },
  { defect: 'Silver streaks / moisture marks', instruction: 'Material drying check' },
  { defect: 'Voids or bubbles (internal)', instruction: 'Cut section or X-ray if req.' },
  { defect: 'Colour match (if specified)', instruction: 'Colour standard / master' },
  { defect: 'Gate vestige — within acceptable limit', instruction: 'Measure gate witness height' },
  { defect: 'Ejector pin marks — acceptable level', instruction: 'Cosmetic surface check' },
  { defect: 'Insert flush level — per drawing', instruction: 'Protrusion or recess OK?' },
  { defect: 'Insert fully encapsulated — no gap/delamination', instruction: 'Pull test / visual' },
  { defect: 'Overall part weight within range', instruction: 'Weigh 3 consecutive shots' },
]

const freshRows = (): DefectRow[] => defaults.map((d) => ({ ...d, id: crypto.randomUUID(), cav1: '', cav2: '', remarks: '' }))

function StatusBtn({ value, active, onClick }: { value: string; active: boolean; onClick: () => void }) {
  const c: Record<string, string> = {
    OK: active ? 'bg-green-600 text-white' : 'bg-green-50 text-green-700 hover:bg-green-100',
    NG: active ? 'bg-red-600 text-white' : 'bg-red-50 text-red-700 hover:bg-red-100',
    NA: active ? 'bg-zinc-400 text-white' : 'bg-zinc-50 text-zinc-500 hover:bg-zinc-100',
  }
  return <button type="button" onClick={onClick} className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors ${c[value]}`}>{value}</button>
}

export default function VisualInspectionPage() {
  const { getSection, saveSection } = useTrialReport()
  const [selectedId, setSelectedId] = useState('')
  const [rows, setRows] = useState<DefectRow[]>(freshRows)
  const [saved, setSaved] = useState(false)

  const handleSelect = (id: string) => {
    setSelectedId(id); setSaved(false)
    setRows((getSection(id, SECTION) as DefectRow[] | null) ?? freshRows())
  }
  const update = (id: string, f: keyof DefectRow, v: string) => setRows((p) => p.map((r) => r.id === id ? { ...r, [f]: v } : r))
  const addRow = () => setRows((p) => [...p, { id: crypto.randomUUID(), defect: '', instruction: '', cav1: '', cav2: '', remarks: '' }])
  const removeRow = (id: string) => setRows((p) => p.filter((r) => r.id !== id))
  const handleSave = () => { if (!selectedId) return; saveSection(selectedId, SECTION, rows); setSaved(true); setTimeout(() => setSaved(false), 2000) }

  return (
    <main className="flex-1 px-8 py-8">
      <div className="mb-6">
        <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Section 04</p>
        <h1 className="text-2xl font-bold text-purple-900">Visual Quality Inspection</h1>
        <p className="mt-1 text-sm text-purple-500">Record defect status per cavity.</p>
      </div>
      <ReportHeader selectedId={selectedId} onSelect={handleSelect} onSave={handleSave} saved={saved} sectionLabel="04 — Visual Inspection" />
      <div className="rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-purple-50 border-b border-purple-100">
          <span className="text-base font-bold text-purple-900">Visual Quality Inspection</span>
          <button onClick={addRow} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-700 text-white text-xs font-medium hover:bg-purple-800 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            Add Defect
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-purple-50 border-b border-purple-100">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Defect / Check Point</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Instruction</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-purple-600">Cavity 1</th>
                <th className="px-4 py-3 text-center text-xs font-semibold text-purple-600">Cavity 2</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Remarks</th>
                <th className="w-8"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50">
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-purple-50/40 transition-colors">
                  <td className="px-4 py-3"><input value={row.defect} onChange={(e) => update(row.id, 'defect', e.target.value)} className="w-full min-w-[200px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
                  <td className="px-4 py-3"><input value={row.instruction} onChange={(e) => update(row.id, 'instruction', e.target.value)} className="w-full min-w-[150px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
                  <td className="px-4 py-3"><div className="flex gap-1 justify-center">{(['OK','NG','NA'] as const).map((s) => <StatusBtn key={s} value={s} active={row.cav1===s} onClick={() => update(row.id,'cav1',row.cav1===s?'':s)} />)}</div></td>
                  <td className="px-4 py-3"><div className="flex gap-1 justify-center">{(['OK','NG','NA'] as const).map((s) => <StatusBtn key={s} value={s} active={row.cav2===s} onClick={() => update(row.id,'cav2',row.cav2===s?'':s)} />)}</div></td>
                  <td className="px-4 py-3"><input value={row.remarks} onChange={(e) => update(row.id,'remarks',e.target.value)} placeholder="—" className="w-full min-w-[140px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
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
