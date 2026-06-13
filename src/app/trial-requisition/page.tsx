'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useRequisitions, Requisition } from '../context/RequisitionContext'

const empty = {
  trialNo: '', trialDate: '', requestedBy: '', mouldMadeBy: '', newOrMod: '',
  previousResult: '', mouldName: '', mouldNo: '', materialName: '', materialGrade: '',
  materialColour: '', lotNo: '', dryingTemp: '', dryingTime: '', materialReady: '',
  materialQty: '', insertPartNo: '', insertMaterial: '', insertQty: '', insertReady: '',
  objective: '', shotsRequired: '', machineAllocated: '', targetDuration: '',
  drawingAvailable: '', customerWitness: '', priority: '',
}

export default function TrialRequisitionPage() {
  const router = useRouter()
  const { addRequisition, requisitions } = useRequisitions()
  const [form, setForm] = useState(empty)

  const set = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const reportNo = `RPT-${String(requisitions.length + 1).padStart(4, '0')}`
    const newReq: Requisition = {
      ...form,
      id: crypto.randomUUID(),
      reportNo,
      status: 'pending',
      signRequestedBy: '',
      signToolRoom: '',
      signProductionManager: '',
      signQualityManager: '',
      submittedAt: new Date().toISOString(),
    }
    addRequisition(newReq)
    router.push('/trial-requisition/pending')
  }

  const field = (label: string, key: string, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-xs font-medium text-purple-500 mb-1.5">{label}</label>
      <input
        type={type}
        placeholder={placeholder || label}
        value={(form as Record<string, string>)[key]}
        onChange={(e) => set(key, e.target.value)}
        className="w-full rounded-lg border border-purple-200 bg-white px-3 py-2 text-sm text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
      />
    </div>
  )

  const select = (label: string, key: string, options: { value: string; label: string }[]) => (
    <div>
      <label className="block text-xs font-medium text-purple-500 mb-1.5">{label}</label>
      <select
        value={(form as Record<string, string>)[key]}
        onChange={(e) => set(key, e.target.value)}
        className="w-full rounded-lg border border-purple-200 bg-white px-3 py-2 text-sm text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
      >
        <option value="">-- Select --</option>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )

  return (
    <main className="flex-1 px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-purple-900">Trial Requisition Slip</h1>
        <p className="mt-1 text-sm text-purple-500">Fill in all details and submit — it will appear in Pending Approval.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8 w-full">

        {/* Report & Trial Info */}
        <section className="rounded-xl border border-purple-200 bg-white overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-purple-100 bg-purple-50">
            <h2 className="text-sm font-semibold text-purple-800">Report &amp; Trial Information</h2>
          </div>
          <div className="px-6 py-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-purple-500 mb-1.5">Report No.</label>
              <input type="text" disabled placeholder="Auto-generated"
                className="w-full rounded-lg border border-purple-200 bg-purple-50 px-3 py-2 text-sm text-purple-300 cursor-not-allowed" />
            </div>
            {field('Trial No.', 'trialNo', 'text', 'e.g. TRL-001')}
            {field('Trial Date Requested', 'trialDate', 'date')}
            {field('Requested By', 'requestedBy', 'text', 'Full name')}
            {field('Mould Made By', 'mouldMadeBy', 'text', 'Supplier / toolroom name')}
            {select('New Mould / Modification?', 'newOrMod', [
              { value: 'new', label: 'New Mould' },
              { value: 'modification', label: 'Modification' },
            ])}
          </div>
        </section>

        {/* Mould Info */}
        <section className="rounded-xl border border-purple-200 bg-white overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-purple-100 bg-purple-50">
            <h2 className="text-sm font-semibold text-purple-800">Mould Information</h2>
          </div>
          <div className="px-6 py-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {field('Mould Name', 'mouldName', 'text', 'e.g. Cover Plate')}
            {field('Mould No.', 'mouldNo', 'text', 'e.g. MLD-0042')}
            {field('Previous Trial Result (if any)', 'previousResult', 'text', 'Brief summary or N/A')}
          </div>
        </section>

        {/* Material Info */}
        <section className="rounded-xl border border-purple-200 bg-white overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-purple-100 bg-purple-50">
            <h2 className="text-sm font-semibold text-purple-800">Material Information</h2>
          </div>
          <div className="px-6 py-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {field('Material Name', 'materialName', 'text', 'e.g. Polypropylene')}
            {field('Material Grade', 'materialGrade', 'text', 'e.g. PP HG313T')}
            {field('Material Colour', 'materialColour', 'text', 'e.g. Black / Natural')}
            {field('Lot No. / Batch No.', 'lotNo', 'text', 'e.g. LOT-20240512')}
            {field('Drying Temp (°C)', 'dryingTemp', 'number', '°C')}
            {field('Drying Time (hrs)', 'dryingTime', 'number', 'hours')}
            {select('Material Ready?', 'materialReady', [
              { value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' },
            ])}
            {field('Material Qty for Trial (kg)', 'materialQty', 'number', 'kg')}
          </div>
        </section>

        {/* Insert Info */}
        <section className="rounded-xl border border-purple-200 bg-white overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-purple-100 bg-purple-50">
            <h2 className="text-sm font-semibold text-purple-800">Insert Information</h2>
          </div>
          <div className="px-6 py-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {field('Insert Part No.', 'insertPartNo', 'text', 'e.g. INS-0021')}
            {field('Insert Material', 'insertMaterial', 'text', 'e.g. Steel / Aluminium')}
            {field('Insert Qty per Shot', 'insertQty', 'number', 'qty')}
            {select('Insert Ready & Inspected?', 'insertReady', [
              { value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }, { value: 'na', label: 'N/A' },
            ])}
          </div>
        </section>

        {/* Trial Requirements */}
        <section className="rounded-xl border border-purple-200 bg-white overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-purple-100 bg-purple-50">
            <h2 className="text-sm font-semibold text-purple-800">Trial Requirements</h2>
          </div>
          <div className="px-6 py-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="sm:col-span-3">
              <label className="block text-xs font-medium text-purple-500 mb-1.5">Reason for Trial / Objective</label>
              <textarea rows={3} placeholder="Describe the purpose or objective of this trial..."
                value={form.objective}
                onChange={(e) => set('objective', e.target.value)}
                className="w-full rounded-lg border border-purple-200 bg-white px-3 py-2 text-sm text-purple-900 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none" />
            </div>
            {field('No. of Shots Required', 'shotsRequired', 'number', 'qty')}
            {field('Machine Allocated', 'machineAllocated', 'text', 'e.g. IMM-05')}
            {field('Target Trial Duration', 'targetDuration', 'text', 'e.g. 4 hours')}
            {select('Drawing / Spec Available?', 'drawingAvailable', [
              { value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' },
            ])}
            {select('Customer Witness Required?', 'customerWitness', [
              { value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' },
            ])}
            {select('Priority', 'priority', [
              { value: 'high', label: 'High' },
              { value: 'medium', label: 'Medium' },
              { value: 'low', label: 'Low' },
            ])}
          </div>
        </section>

        {/* Attached Documents */}
        <section className="rounded-xl border border-purple-200 bg-white overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-purple-100 bg-purple-50">
            <h2 className="text-sm font-semibold text-purple-800">Attached Documents &amp; Reports</h2>
          </div>
          <div className="px-6 py-5">
            <input type="file" multiple
              className="w-full text-sm text-purple-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200 cursor-pointer" />
            <p className="mt-2 text-xs text-purple-400">You can attach drawings, specs, previous reports, etc.</p>
          </div>
        </section>

        {/* Actions */}
        <div className="flex items-center gap-3 pb-8">
          <button type="submit"
            className="rounded-lg bg-purple-700 px-5 py-2.5 text-sm font-medium text-white hover:bg-purple-800 transition-colors">
            Submit Requisition
          </button>
          <button type="button"
            className="rounded-lg border border-purple-300 px-5 py-2.5 text-sm font-medium text-purple-700 hover:bg-purple-50 transition-colors">
            Save Draft
          </button>
          <button type="reset" onClick={() => setForm(empty)}
            className="text-sm text-purple-400 hover:text-purple-600 transition-colors">
            Clear
          </button>
        </div>

      </form>
    </main>
  )
}
