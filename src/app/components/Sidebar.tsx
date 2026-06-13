'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const navItems = [
  {
    label: 'Dashboard',
    href: '/',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
  {
    label: 'Trial Requisition',
    href: '/trial-requisition',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z" />
      </svg>
    ),
    children: [
      { label: 'New Slip', href: '/trial-requisition' },
      { label: 'All Requisitions', href: '/trial-requisition/all' },
      { label: 'Pending Approval', href: '/trial-requisition/pending' },
      { label: 'Approved', href: '/trial-requisition/approved' },
      { label: 'Rejected', href: '/trial-requisition/rejected' },
    ],
  },
  {
    label: 'Trial Report',
    href: '/trial-report',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.35 3.836c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m8.9-4.414c.376.023.75.05 1.124.08 1.131.094 1.976 1.057 1.976 2.192V16.5A2.25 2.25 0 0 1 18 18.75h-2.25m-7.5-10.5H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V18.75m-7.5-10.5h6.375c.621 0 1.125.504 1.125 1.125v9.375m-8.25-3 1.5 1.5 3-3.75" />
      </svg>
    ),
    children: [
      { label: '01 Mould Condition', href: '/trial-report/mould-condition' },
      { label: '02 Insert Condition', href: '/trial-report/insert-condition' },
      { label: '03 Machine & Process', href: '/trial-report/machine-process' },
      { label: '04 Visual Inspection', href: '/trial-report/visual-inspection' },
      { label: '05 Dimensions', href: '/trial-report/dimensions' },
      { label: '06 Insert Placement', href: '/trial-report/insert-placement' },
      { label: '07 Safety & Compliance', href: '/trial-report/safety-compliance' },
      { label: '08 Sample Shots', href: '/trial-report/sample-shots' },
      { label: '09 Observations', href: '/trial-report/observations' },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()

  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {}
    navItems.forEach((item) => {
      if (item.children) {
        init[item.href] = pathname === item.href || pathname.startsWith(item.href + '/')
      }
    })
    return init
  })

  const toggleMenu = (href: string) => {
    setOpenMenus((prev) => ({ ...prev, [href]: !prev[href] }))
  }

  return (
    <aside className="fixed top-0 left-0 w-60 h-screen flex flex-col bg-purple-800 overflow-y-auto z-50">
      <div className="px-5 py-5 border-b border-purple-700">
        <span className="text-base font-bold text-white tracking-tight">Mould Trial System</span>
        <p className="text-xs text-purple-300 mt-0.5">Trial management</p>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const hasChildren = !!item.children?.length
          const isOpen = openMenus[item.href] ?? false
          const isParentActive = pathname === item.href || pathname.startsWith(item.href + '/')

          return (
            <div key={item.href}>
              {hasChildren ? (
                <button
                  onClick={() => toggleMenu(item.href)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isParentActive ? 'bg-white text-purple-800' : 'text-purple-100 hover:bg-purple-700 hover:text-white'
                  }`}
                >
                  {item.icon}
                  <span className="flex-1 text-left">{item.label}</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                    fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                  </svg>
                </button>
              ) : (
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    pathname === item.href ? 'bg-white text-purple-800' : 'text-purple-100 hover:bg-purple-700 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </Link>
              )}

              {hasChildren && isOpen && (
                <div className="mt-0.5 ml-4 pl-3 border-l border-purple-600 space-y-0.5">
                  {item.children!.map((child) => {
                    const childActive = pathname === child.href
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={`flex items-center px-3 py-2 rounded-lg text-sm transition-colors ${
                          childActive
                            ? 'font-semibold bg-purple-600 text-white'
                            : 'font-medium text-purple-200 hover:bg-purple-700 hover:text-white'
                        }`}
                      >
                        {child.label}
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      <div className="px-5 py-4 border-t border-purple-700">
        <p className="text-xs text-purple-400">v1.0.0</p>
      </div>
    </aside>
  )
}
