'use client'

import { useState } from 'react'
import CheckTable, { CheckRow } from '../components/CheckTable'
import ReportHeader from '../components/ReportHeader'
import { useTrialReport } from '../../context/TrialReportContext'

const SECTION = 'insert-placement'

const defaultRows = [
  { checkPoint: 'Insert placed correctly in all cavities', instruction: 'No misalignment' },
  { checkPoint: 'Insert does not move during mould close', instruction: 'Retention feature check' },
  { checkPoint: 'Insert pull-out force test passed (if required)', instruction: 'Force gauge test per spec' },
  { checkPoint: 'Flash / plastic intrusion into insert thread', instruction: 'Thread gauge after moulding' },
  { checkPoint: 'Insert over-moulding coverage complete', instruction: 'No exposed insert in non-spec areas' },
]

export default function InsertPlacementPage() {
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
        <p className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-1">Section 06</p>
        <h1 className="text-2xl font-bold text-purple-900">Insert Placement &amp; Pull-out Force</h1>
        <p className="mt-1 text-sm text-purple-500">Verify insert placement integrity and pull-out force compliance.</p>
      </div>
      <ReportHeader selectedId={selectedId} onSelect={handleSelect} onSave={handleSave} saved={saved} sectionLabel="06 — Insert Placement" />
      <CheckTable title="Insert Placement & Pull-out Force" sectionNo="06" initialRows={defaultRows} savedData={rows} onDataChange={setRows} />
    </main>
  )
}
