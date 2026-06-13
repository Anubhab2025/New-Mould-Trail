'use client'

import { useState } from 'react'
import CheckTable, { CheckRow } from '../components/CheckTable'
import ReportHeader from '../components/ReportHeader'
import { useTrialReport } from '../../context/TrialReportContext'

const SECTION = 'mould-condition'

const defaultRows = [
  { checkPoint: 'Mould cleaned — no rust, oil, or residue on cavity/core', instruction: 'Clean both halves before trial' },
  { checkPoint: 'Cooling channels clear and water flow confirmed', instruction: 'Check inlet/outlet flow' },
  { checkPoint: 'All ejector pins present and moving freely', instruction: 'Manual push test' },
  { checkPoint: 'Vents are clean and not blocked', instruction: 'Use copper blade or air to clear' },
  { checkPoint: 'Sprue bush / runner system intact', instruction: 'Check for cracks or damage' },
  { checkPoint: 'Mould surface — no scratch, dent, or damage on cavity face', instruction: 'Use torchlight inspection' },
  { checkPoint: 'Parting line condition — no flash step or damage', instruction: 'PL gap should be zero' },
  { checkPoint: 'Mould clamped correctly to platen — all bolts torqued', instruction: 'Check clamp force setting' },
  { checkPoint: 'Hot runner / cold runner system functioning (if applicable)', instruction: 'Temp controller ON before shot' },
  { checkPoint: 'Mould alignment / guide pillars and bushes OK', instruction: 'No play / smooth movement' },
  { checkPoint: 'Hydraulic core pull functioning (if applicable)', instruction: 'Test dry cycle' },
  { checkPoint: 'Mould temperature set and stabilized before first shot', instruction: 'Allow min. 15 min warm-up' },
]

export default function MouldConditionPage() {
  const { getSection, saveSection } = useTrialReport()
  const [selectedId, setSelectedId] = useState('')
  const [rows, setRows] = useState<CheckRow[] | null>(null)
  const [saved, setSaved] = useState(false)

  const handleSelect = (id: string) => {
    setSelectedId(id)
    setSaved(false)
    const existing = getSection(id, SECTION) as CheckRow[] | null
    setRows(existing)
  }

  const handleSave = () => {
    if (!selectedId || !rows) return
    saveSection(selectedId, SECTION, rows)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <main className="flex-1 px-8 py-8">
      <div className="mb-6">
        <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Section 01</p>
        <h1 className="text-2xl font-bold text-purple-900">Mould Condition Check</h1>
        <p className="mt-1 text-sm text-purple-500">Verify mould condition before commencing the trial.</p>
      </div>
      <ReportHeader selectedId={selectedId} onSelect={handleSelect} onSave={handleSave} saved={saved} sectionLabel="01 — Mould Condition" />
      <CheckTable
        title="Mould Condition Check"
        sectionNo="01"
        initialRows={defaultRows}
        savedData={rows}
        onDataChange={setRows}
      />
    </main>
  )
}
