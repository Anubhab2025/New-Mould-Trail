'use client'

import { useEffect, useState } from 'react'

export type CheckRow = {
  id: string
  checkPoint: string
  instruction: string
  status: 'OK' | 'NG' | 'NA' | ''
  remarks: string
}

function StatusBtn({ value, active, onClick }: { value: string; active: boolean; onClick: () => void }) {
  const colours: Record<string, string> = {
    OK: active ? 'bg-green-600 text-white' : 'bg-green-50 text-green-700 hover:bg-green-100',
    NG: active ? 'bg-red-600 text-white' : 'bg-red-50 text-red-700 hover:bg-red-100',
    NA: active ? 'bg-zinc-400 text-white' : 'bg-zinc-50 text-zinc-500 hover:bg-zinc-100',
  }
  return (
    <button type="button" onClick={onClick}
      className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors ${colours[value]}`}>
      {value}
    </button>
  )
}

const makeRow = (cp = '', ins = ''): CheckRow => ({
  id: crypto.randomUUID(), checkPoint: cp, instruction: ins, status: '', remarks: '',
})

type Props = {
  title: string
  sectionNo: string
  initialRows: { checkPoint: string; instruction: string }[]
  savedData?: CheckRow[] | null
  onDataChange?: (rows: CheckRow[]) => void
}

export default function CheckTable({ title, sectionNo, initialRows, savedData, onDataChange }: Props) {
  const [rows, setRows] = useState<CheckRow[]>(() =>
    savedData ?? initialRows.map((r) => makeRow(r.checkPoint, r.instruction))
  )

  // When savedData changes (new requisition selected), reset rows
  useEffect(() => {
    if (savedData) {
      setRows(savedData)
    } else {
      setRows(initialRows.map((r) => makeRow(r.checkPoint, r.instruction)))
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [savedData])

  const update = (id: string, field: keyof CheckRow, value: string) => {
    const next = rows.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    setRows(next)
    onDataChange?.(next)
  }

  const addRow = () => {
    const next = [...rows, makeRow()]
    setRows(next)
    onDataChange?.(next)
  }

  const removeRow = (id: string) => {
    const next = rows.filter((r) => r.id !== id)
    setRows(next)
    onDataChange?.(next)
  }

  return (
    <div className="rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 bg-purple-50 border-b border-purple-100">
        <div>
          <span className="text-xs font-bold text-purple-400 uppercase tracking-widest mr-2">{sectionNo}</span>
          <span className="text-base font-bold text-purple-900">{title}</span>
        </div>
        <button type="button" onClick={addRow}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-700 text-white text-xs font-medium hover:bg-purple-800 transition-colors">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Parameter
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-purple-50 border-b border-purple-100">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600 w-8">#</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Check Point</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Instruction</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Status</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-purple-600">Remarks</th>
              <th className="px-4 py-3 w-8"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-purple-50">
            {rows.map((row, i) => (
              <tr key={row.id} className="hover:bg-purple-50/40 transition-colors">
                <td className="px-4 py-3 text-xs text-purple-400 font-medium">{String(i + 1).padStart(2, '0')}</td>
                <td className="px-4 py-3">
                  <input value={row.checkPoint} onChange={(e) => update(row.id, 'checkPoint', e.target.value)}
                    className="w-full min-w-[180px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                </td>
                <td className="px-4 py-3">
                  <input value={row.instruction} onChange={(e) => update(row.id, 'instruction', e.target.value)}
                    className="w-full min-w-[160px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {(['OK', 'NG', 'NA'] as const).map((s) => (
                      <StatusBtn key={s} value={s} active={row.status === s}
                        onClick={() => update(row.id, 'status', row.status === s ? '' : s)} />
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <input value={row.remarks} onChange={(e) => update(row.id, 'remarks', e.target.value)}
                    placeholder="—"
                    className="w-full min-w-[140px] rounded border border-purple-200 px-2 py-1.5 text-sm text-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-400" />
                </td>
                <td className="px-4 py-3">
                  <button type="button" onClick={() => removeRow(row.id)}
                    className="text-purple-300 hover:text-red-500 transition-colors text-base leading-none">✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
