'use client'

import { useState } from 'react'
import CheckTable, { CheckRow } from '../components/CheckTable'
import ReportHeader from '../components/ReportHeader'
import { useTrialReport } from '../../context/TrialReportContext'

const SECTION = 'insert-condition'

const defaultRows = [
  { checkPoint: 'Insert part number matches drawing', instruction: 'Verify with BOM/drawing' },
  { checkPoint: 'Insert is free from rust, burr, oil, or contamination', instruction: 'Visual and touch check' },
  { checkPoint: 'Insert dimensions / thread verified before loading', instruction: 'Gauge or caliper check' },
  { checkPoint: 'Correct insert orientation confirmed', instruction: 'Match to jig/fixture' },
  { checkPoint: 'Insert pre-heating done (if required for material)', instruction: 'Check spec sheet requirement' },
  { checkPoint: 'Insert seating depth / placement confirmed on jig', instruction: 'Flush or per drawing tolerance' },
]

export default function InsertConditionPage() {
  const { getSection, saveSection } = useTrialReport()
  const [selectedId, setSelectedId] = useState('')
  const [rows, setRows] = useState<CheckRow[] | null>(null)
  const [saved, setSaved] = useState(false)

  const handleSelect = (id: string) => {
    setSelectedId(id)
    setSaved(false)
    setRows(getSection(id, SECTION) as CheckRow[] | null)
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
        <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Section 02</p>
        <h1 className="text-2xl font-bold text-purple-900">Insert Condition Check</h1>
        <p className="mt-1 text-sm text-purple-500">Verify all insert conditions prior to loading into the mould.</p>
      </div>
      <ReportHeader selectedId={selectedId} onSelect={handleSelect} onSave={handleSave} saved={saved} sectionLabel="02 — Insert Condition" />
      <CheckTable title="Insert Condition Check" sectionNo="02" initialRows={defaultRows} savedData={rows} onDataChange={setRows} />
    </main>
  )
}
