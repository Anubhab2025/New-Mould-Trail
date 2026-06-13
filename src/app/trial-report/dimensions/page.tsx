'use client'

import { useState } from 'react'
import ReportHeader from '../components/ReportHeader'
import { useTrialReport } from '../../context/TrialReportContext'

const SECTION = 'dimensions'

type DimRow = { id: string; dimension: string; nominal: string; tolPlus: string; tolMinus: string; c1s1: string; c1s2: string; c1s3: string; c2s1: string; c2s2: string; c2s3: string; result: 'OK'|'NG'|'NA'|'' }
const emptyRow = (): DimRow => ({ id: crypto.randomUUID(), dimension: '', nominal: '', tolPlus: '', tolMinus: '', c1s1: '', c1s2: '', c1s3: '', c2s1: '', c2s2: '', c2s3: '', result: '' })
const freshRows = () => [emptyRow(), emptyRow(), emptyRow()]

function StatusBtn({ value, active, onClick }: { value: string; active: boolean; onClick: () => void }) {
  const c: Record<string, string> = {
    OK: active ? 'bg-green-600 text-white' : 'bg-green-50 text-green-700 hover:bg-green-100',
    NG: active ? 'bg-red-600 text-white' : 'bg-red-50 text-red-700 hover:bg-red-100',
    NA: active ? 'bg-zinc-400 text-white' : 'bg-zinc-50 text-zinc-500 hover:bg-zinc-100',
  }
  return <button type="button" onClick={onClick} className={`px-2 py-0.5 rounded text-xs font-semibold transition-colors ${c[value]}`}>{value}</button>
}

export default function DimensionsPage() {
  const { getSection, saveSection } = useTrialReport()
  const [selectedId, setSelectedId] = useState('')
  const [rows, setRows] = useState<DimRow[]>(freshRows)
  const [saved, setSaved] = useState(false)

  const handleSelect = (id: string) => {
    setSelectedId(id); setSaved(false)
    setRows((getSection(id, SECTION) as DimRow[] | null) ?? freshRows())
  }
  const update = (id: string, f: keyof DimRow, v: string) => setRows((p) => p.map((r) => r.id === id ? { ...r, [f]: v } : r))
  const addRow = () => setRows((p) => [...p, emptyRow()])
  const removeRow = (id: string) => setRows((p) => p.filter((r) => r.id !== id))
  const handleSave = () => { if (!selectedId) return; saveSection(selectedId, SECTION, rows); setSaved(true); setTimeout(() => setSaved(false), 2000) }

  const inp = (id: string, f: keyof DimRow, w = 'w-14') => (
    <input value={(rows.find(r => r.id === id) as DimRow)?.[f] as string ?? ''} onChange={(e) => update(id, f, e.target.value)}
      className={`${w} rounded border border-purple-200 px-1.5 py-1 text-xs text-purple-900 focus:outline-none focus:ring-1 focus:ring-purple-400`} />
  )

  return (
    <main className="flex-1 px-8 py-8">
      <div className="mb-6">
        <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Section 05</p>
        <h1 className="text-2xl font-bold text-purple-900">Dimensional / Critical Dimensions</h1>
        <p className="mt-1 text-sm text-purple-500">Record measurements for Cavity 1 and Cavity 2 across 3 samples each.</p>
      </div>
      <ReportHeader selectedId={selectedId} onSelect={handleSelect} onSave={handleSave} saved={saved} sectionLabel="05 — Dimensions" />
      <div className="rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-purple-50 border-b border-purple-100">
          <span className="text-base font-bold text-purple-900">Critical Dimensions</span>
          <button onClick={addRow} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-700 text-white text-xs font-medium hover:bg-purple-800 transition-colors">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            Add Dimension
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-purple-50 border-b border-purple-100">
              <tr>
                <th className="px-3 py-3 text-left font-semibold text-purple-600" rowSpan={2}>Dimension / Feature</th>
                <th className="px-3 py-3 text-center font-semibold text-purple-600" rowSpan={2}>Nominal</th>
                <th className="px-3 py-3 text-center font-semibold text-purple-600" rowSpan={2}>+Tol</th>
                <th className="px-3 py-3 text-center font-semibold text-purple-600" rowSpan={2}>-Tol</th>
                <th className="px-3 py-3 text-center font-semibold text-purple-600 border-l border-purple-200" colSpan={3}>Cavity 1</th>
                <th className="px-3 py-3 text-center font-semibold text-purple-600 border-l border-purple-200" colSpan={3}>Cavity 2</th>
                <th className="px-3 py-3 text-center font-semibold text-purple-600" rowSpan={2}>Result</th>
                <th rowSpan={2} className="w-6"></th>
              </tr>
              <tr>
                {['S1','S2','S3'].map((s,i) => <th key={`c1${s}`} className={`px-2 py-2 text-center font-medium text-purple-500 ${i===0?'border-l border-purple-200':''}`}>{s}</th>)}
                {['S1','S2','S3'].map((s,i) => <th key={`c2${s}`} className={`px-2 py-2 text-center font-medium text-purple-500 ${i===0?'border-l border-purple-200':''}`}>{s}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50">
              {rows.map((row) => (
                <tr key={row.id} className="hover:bg-purple-50/40 transition-colors">
                  <td className="px-3 py-2">{inp(row.id,'dimension','w-36')}</td>
                  <td className="px-3 py-2 text-center">{inp(row.id,'nominal')}</td>
                  <td className="px-3 py-2 text-center">{inp(row.id,'tolPlus')}</td>
                  <td className="px-3 py-2 text-center">{inp(row.id,'tolMinus')}</td>
                  <td className="px-3 py-2 text-center border-l border-purple-100">{inp(row.id,'c1s1')}</td>
                  <td className="px-3 py-2 text-center">{inp(row.id,'c1s2')}</td>
                  <td className="px-3 py-2 text-center">{inp(row.id,'c1s3')}</td>
                  <td className="px-3 py-2 text-center border-l border-purple-100">{inp(row.id,'c2s1')}</td>
                  <td className="px-3 py-2 text-center">{inp(row.id,'c2s2')}</td>
                  <td className="px-3 py-2 text-center">{inp(row.id,'c2s3')}</td>
                  <td className="px-3 py-2"><div className="flex gap-1">{(['OK','NG','NA'] as const).map((s) => <StatusBtn key={s} value={s} active={row.result===s} onClick={() => update(row.id,'result',row.result===s?'':s)} />)}</div></td>
                  <td className="px-3 py-2"><button onClick={() => removeRow(row.id)} className="text-purple-300 hover:text-red-500">✕</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  )
}
