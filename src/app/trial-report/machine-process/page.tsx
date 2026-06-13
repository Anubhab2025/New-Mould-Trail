'use client'

import { useEffect, useState } from 'react'
import ReportHeader from '../components/ReportHeader'
import { useTrialReport } from '../../context/TrialReportContext'

const SECTION = 'machine-process'

type ParamRow = {
  id: string; parameter: string; unit: string
  standard: string; actualSet: string; actualAchieved: string
  status: 'OK' | 'NG' | 'NA' | ''
}

const defaults: Omit<ParamRow, 'id' | 'standard' | 'actualSet' | 'actualAchieved' | 'status'>[] = [
  { parameter: 'Barrel Zone 1 Temperature', unit: '°C' },
  { parameter: 'Barrel Zone 2 Temperature', unit: '°C' },
  { parameter: 'Barrel Zone 3 Temperature', unit: '°C' },
  { parameter: 'Nozzle Temperature', unit: '°C' },
  { parameter: 'Mould Temperature (Fixed side)', unit: '°C' },
  { parameter: 'Mould Temperature (Moving side)', unit: '°C' },
  { parameter: 'Injection Speed (Stage 1)', unit: 'mm/s' },
  { parameter: 'Injection Pressure (Stage 1)', unit: 'bar / MPa' },
  { parameter: 'Holding Pressure', unit: 'bar / MPa' },
  { parameter: 'Holding Time', unit: 'sec' },
  { parameter: 'Cooling Time', unit: 'sec' },
  { parameter: 'Screw Back Pressure', unit: 'bar' },
  { parameter: 'Screw RPM (Plasticizing Speed)', unit: 'rpm' },
  { parameter: 'Shot Size / Metering Stroke', unit: 'mm' },
  { parameter: 'Cushion', unit: 'mm' },
  { parameter: 'Cycle Time (Total)', unit: 'sec' },
  { parameter: 'Clamp Force', unit: 'Ton' },
  { parameter: 'Injection Time', unit: 'sec' },
]

const freshRows = () => defaults.map((p) => ({ ...p, id: crypto.randomUUID(), standard: '', actualSet: '', actualAchieved: '', status: '' as const }))

function StatusBtn({ value, active, onClick }: { value: string; active: boolean; onClick: () => void }) {
  const c: Record<string, string> = {
    OK: active ? 'bg-green-600 text-white' : 'bg-green-50 text-green-700 hover:bg-green-100',
    NG: active ? 'bg-red-600 text-white' : 'bg-red-50 text-red-700 hover:bg-red-100',
    NA: active ? 'bg-zinc-400 text-white' : 'bg-zinc-50 text-zinc-500 hover:bg-zinc-100',
  }
  return <button type="button" onClick={onClick} className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${c[value]}`}>{value}</button>
}

export default function MachineProcessPage() {
  const { getSection, saveSection } = useTrialReport()
  const [selectedId, setSelectedId] = useState('')
  const [rows, setRows] = useState<ParamRow[]>(freshRows)
  const [saved, setSaved] = useState(false)

  const handleSelect = (id: string) => {
    setSelectedId(id)
    setSaved(false)
    const existing = getSection(id, SECTION) as ParamRow[] | null
    setRows(existing ?? freshRows())
  }

  useEffect(() => { setSaved(false) }, [rows])

  const update = (id: string, field: keyof ParamRow, val: string) =>
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: val } : r)))
  const addRow = () => setRows((prev) => [...prev, { id: crypto.randomUUID(), parameter: '', unit: '', standard: '', actualSet: '', actualAchieved: '', status: '' }])
  const removeRow = (id: string) => setRows((prev) => prev.filter((r) => r.id !== id))

  const handleSave = () => {
    if (!selectedId) return
    saveSection(selectedId, SECTION, rows)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <main className="flex-1 px-8 py-8">
      <div className="mb-6">
        <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Section 03</p>
        <h1 className="text-2xl font-bold text-purple-900">Machine &amp; Process Parameters</h1>
        <p className="mt-1 text-sm text-purple-500">FANUC 220T — record standard, set, and achieved values.</p>
      </div>
      <ReportHeader selectedId={selectedId} onSelect={handleSelect} onSave={handleSave} saved={saved} sectionLabel="03 — Machine & Process" />
      <div className="rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-purple-50 border-b border-purple-100">
          <span className="text-base font-bold text-purple-900">Process Parameters</span>
          <button onClick={addRow} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-700 text-white text-xs font-medium hover:bg-purple-800 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            Add Parameter
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-purple-50 border-b border-purple-100">
              <tr>
                {['Parameter', 'Unit', 'Standard / Target', 'Actual (Set)', 'Actual (Achieved)', 'Status', ''].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-purple-600">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50">
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-purple-50/40 transition-colors">
                  <td className="px-4 py-3"><input value={row.parameter} onChange={(e) => update(row.id, 'parameter', e.target.value)} className="w-full min-w-[180px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
                  <td className="px-4 py-3"><input value={row.unit} onChange={(e) => update(row.id, 'unit', e.target.value)} className="w-20 rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
                  <td className="px-4 py-3"><input value={row.standard} onChange={(e) => update(row.id, 'standard', e.target.value)} className="w-24 rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
                  <td className="px-4 py-3"><input value={row.actualSet} onChange={(e) => update(row.id, 'actualSet', e.target.value)} className="w-24 rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
                  <td className="px-4 py-3"><input value={row.actualAchieved} onChange={(e) => update(row.id, 'actualAchieved', e.target.value)} className="w-24 rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400" /></td>
                  <td className="px-4 py-3"><div className="flex gap-1">{(['OK', 'NG', 'NA'] as const).map((s) => <StatusBtn key={s} value={s} active={row.status === s} onClick={() => update(row.id, 'status', row.status === s ? '' : s)} />)}</div></td>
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
