'use client'

import Link from 'next/link'
import { useRequisitions } from './context/RequisitionContext'

const statusColour: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  approved: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
}

const priorityColour: Record<string, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-green-100 text-green-700',
}

export default function DashboardPage() {
  const { requisitions } = useRequisitions()

  const total = requisitions.length
  const pending = requisitions.filter((r) => r.status === 'pending').length
  const approved = requisitions.filter((r) => r.status === 'approved').length
  const rejected = requisitions.filter((r) => r.status === 'rejected').length

  // 5 most recent
  const recent = [...requisitions]
    .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    .slice(0, 5)

  return (
    <main className="flex-1 px-8 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-purple-900">Dashboard</h1>
        <p className="mt-1 text-sm text-purple-500">Overview of mould trial activity</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 mb-8">
        {[
          { label: 'Total Requisitions', value: total, colour: 'text-purple-800' },
          { label: 'Pending Approval', value: pending, colour: 'text-yellow-600' },
          { label: 'Approved', value: approved, colour: 'text-green-600' },
          { label: 'Rejected', value: rejected, colour: 'text-red-500' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-purple-200 bg-white px-5 py-4 shadow-sm">
            <p className={`text-3xl font-bold ${stat.colour}`}>{stat.value}</p>
            <p className="mt-1 text-sm text-purple-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent requisitions */}
      <div className="rounded-xl border border-purple-200 bg-white overflow-hidden shadow-sm">
        <div className="flex items-center justify-between px-6 py-4 border-b border-purple-100">
          <h2 className="text-base font-semibold text-purple-900">Recent Requisitions</h2>
          <Link
            href="/trial-requisition"
            className="rounded-lg bg-purple-700 px-4 py-2 text-sm font-medium text-white hover:bg-purple-800 transition-colors"
          >
            + New Slip
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
            <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z" />
              </svg>
            </div>
            <p className="text-sm font-medium text-purple-900">No requisitions yet</p>
            <p className="mt-1 text-sm text-purple-400">Submit a trial requisition slip to see it here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-purple-50 border-b border-purple-100">
                <tr>
                  {['Report No.', 'Mould Name', 'Mould No.', 'Trial No.', 'Requested By', 'Priority', 'Status', 'Date'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-purple-600 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-50">
                {recent.map((r) => (
                  <tr key={r.id} className="hover:bg-purple-50 transition-colors">
                    <td className="px-4 py-3 font-semibold text-purple-900">{r.reportNo}</td>
                    <td className="px-4 py-3 text-purple-700">{r.mouldName || '—'}</td>
                    <td className="px-4 py-3 text-purple-600">{r.mouldNo || '—'}</td>
                    <td className="px-4 py-3 text-purple-600">{r.trialNo || '—'}</td>
                    <td className="px-4 py-3 text-purple-700">{r.requestedBy || '—'}</td>
                    <td className="px-4 py-3">
                      {r.priority ? (
                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${priorityColour[r.priority] ?? 'bg-purple-100 text-purple-700'}`}>
                          {r.priority.charAt(0).toUpperCase() + r.priority.slice(1)}
                        </span>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${statusColour[r.status]}`}>
                        {r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-purple-500 text-xs">
                      {new Date(r.submittedAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {recent.length > 0 && (
          <div className="px-6 py-3 border-t border-purple-100 bg-purple-50">
            <Link href="/trial-requisition/all" className="text-sm font-medium text-purple-600 hover:text-purple-900 transition-colors">
              View all requisitions →
            </Link>
          </div>
        )}
      </div>

      {/* Quick status breakdown */}
      {total > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'Pending Approval', count: pending, href: '/trial-requisition/pending', colour: 'border-yellow-300 bg-yellow-50', text: 'text-yellow-700', dot: 'bg-yellow-400' },
            { label: 'Approved', count: approved, href: '/trial-requisition/approved', colour: 'border-green-300 bg-green-50', text: 'text-green-700', dot: 'bg-green-500' },
            { label: 'Rejected', count: rejected, href: '/trial-requisition/rejected', colour: 'border-red-300 bg-red-50', text: 'text-red-600', dot: 'bg-red-400' },
          ].map((s) => (
            <Link key={s.label} href={s.href}
              className={`rounded-xl border ${s.colour} px-5 py-4 flex items-center justify-between hover:opacity-80 transition-opacity`}>
              <div className="flex items-center gap-2">
                <span className={`w-2.5 h-2.5 rounded-full ${s.dot}`} />
                <span className={`text-sm font-medium ${s.text}`}>{s.label}</span>
              </div>
              <span className={`text-2xl font-bold ${s.text}`}>{s.count}</span>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
