'use client'

import { useRequisitions } from '../../context/RequisitionContext'

export default function RejectedRequisitionsPage() {
  const { requisitions } = useRequisitions()
  const rejected = requisitions.filter((r) => r.status === 'rejected')

  return (
    <main className="flex-1 px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-purple-900">Rejected</h1>
        <p className="mt-1 text-sm text-purple-500">Requisitions that were not approved.</p>
      </div>

      {rejected.length === 0 ? (
        <div className="rounded-xl border border-purple-200 bg-white shadow-sm flex flex-col items-center justify-center py-20 text-center">
          <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
            </svg>
          </div>
          <p className="text-sm font-medium text-purple-900">No rejected requisitions</p>
          <p className="mt-1 text-sm text-purple-400">Rejected slips will appear here.</p>
        </div>
      ) : (
        <div className="rounded-xl border border-purple-200 bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-purple-50 border-b border-purple-100">
              <tr>
                {['Report No.', 'Mould Name', 'Mould No.', 'Requested By', 'Date', 'Priority'].map((h) => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-purple-600 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50">
              {rejected.map((r) => (
                <tr key={r.id} className="hover:bg-purple-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-purple-900">{r.reportNo}</td>
                  <td className="px-4 py-3 text-purple-700">{r.mouldName || '—'}</td>
                  <td className="px-4 py-3 text-purple-700">{r.mouldNo || '—'}</td>
                  <td className="px-4 py-3 text-purple-700">{r.requestedBy || '—'}</td>
                  <td className="px-4 py-3 text-purple-500">{new Date(r.submittedAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${r.priority === 'high' ? 'bg-red-100 text-red-700' : r.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                      {r.priority || '—'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}
