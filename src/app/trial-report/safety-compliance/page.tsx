'use client'

import { useState } from 'react'
import CheckTable, { CheckRow } from '../components/CheckTable'
import ReportHeader from '../components/ReportHeader'
import { useTrialReport } from '../../context/TrialReportContext'

const SECTION = 'safety-compliance'

const defaultRows = [
  { checkPoint: 'PPE worn — heat-resistant gloves, safety glasses', instruction: 'Mandatory during trial' },
  { checkPoint: 'Machine safety guards in place', instruction: 'Do not bypass interlocks' },
  { checkPoint: 'Emergency stop accessible and tested', instruction: 'Before starting trial' },
  { checkPoint: 'Purging done correctly before trial material', instruction: 'Per material supplier guide' },
  { checkPoint: 'Hot surfaces labelled / guarded', instruction: 'Nozzle and barrel area' },
  { checkPoint: 'Work area clean — no trip hazards', instruction: '5S basic standard' },
  { checkPoint: 'First aid kit location known', instruction: 'Mandatory awareness' },
  { checkPoint: 'Trial record / traveller card filled & attached', instruction: 'QMS requirement' },
  { checkPoint: 'Material traceability tag retained', instruction: 'Batch / lot no. documented' },
]

export default function SafetyCompliancePage() {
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
        <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Section 07</p>
        <h1 className="text-2xl font-bold text-purple-900">Safety &amp; Compliance</h1>
        <p className="mt-1 text-sm text-purple-500">Confirm all safety and compliance checks before and during the trial.</p>
      </div>
      <ReportHeader selectedId={selectedId} onSelect={handleSelect} onSave={handleSave} saved={saved} sectionLabel="07 — Safety & Compliance" />
      <CheckTable title="Safety & Compliance" sectionNo="07" initialRows={defaultRows} savedData={rows} onDataChange={setRows} />
    </main>
  )
}
