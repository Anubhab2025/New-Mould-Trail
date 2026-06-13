'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  {
    label: 'Dashboard',
    href: '/',
    icon: (
      <svg className="w-[18px] h-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
      </svg>
    ),
  },
  {
    label: 'Trial Requisition',
    href: '/trial-requisition',
    icon: (
      <svg className="w-[18px] h-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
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
      <svg className="w-[18px] h-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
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

  const toggleMenu = (href: string) =>
    setOpenMenus((prev) => ({ ...prev, [href]: !prev[href] }))

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      className="fixed top-0 left-0 w-64 h-screen flex flex-col z-50 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #4c1d95 0%, #5b21b6 40%, #6d28d9 100%)',
        boxShadow: '4px 0 32px rgba(109,40,217,0.25)',
      }}
    >
      {/* Decorative blobs */}
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, #c4b5fd, transparent)' }} />
      <div className="absolute bottom-20 -left-10 w-36 h-36 rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, #a78bfa, transparent)' }} />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.4 }}
        className="relative px-5 py-6 border-b border-white/10"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-tight tracking-tight">Mould Trial System</p>
            <p className="text-[10px] text-purple-300 mt-0.5 font-medium tracking-wide uppercase">Trial Management</p>
          </div>
        </div>
      </motion.div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-none">
        {navItems.map((item, idx) => {
          const hasChildren = !!item.children?.length
          const isOpen = openMenus[item.href] ?? false
          const isParentActive = pathname === item.href || pathname.startsWith(item.href + '/')

          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + idx * 0.07, duration: 0.35 }}
            >
              {hasChildren ? (
                <button
                  onClick={() => toggleMenu(item.href)}
                  className="w-full group"
                >
                  <div className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isParentActive
                      ? 'text-purple-900'
                      : 'text-purple-100 hover:text-white'
                  }`}>
                    {/* Active pill background */}
                    {isParentActive && (
                      <motion.div
                        layoutId="active-pill"
                        className="absolute inset-0 rounded-xl"
                        style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 2px 12px rgba(109,40,217,0.2)' }}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {!isParentActive && (
                      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        style={{ background: 'rgba(255,255,255,0.08)' }} />
                    )}
                    <span className="relative z-10">{item.icon}</span>
                    <span className="relative z-10 flex-1 text-left">{item.label}</span>
                    <motion.svg
                      className="relative z-10 w-4 h-4 shrink-0"
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m19 9-7 7-7-7" />
                    </motion.svg>
                  </div>
                </button>
              ) : (
                <Link href={item.href} className="group">
                  <div className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    pathname === item.href ? 'text-purple-900' : 'text-purple-100 hover:text-white'
                  }`}>
                    {pathname === item.href && (
                      <motion.div
                        layoutId="active-pill"
                        className="absolute inset-0 rounded-xl"
                        style={{ background: 'rgba(255,255,255,0.95)', boxShadow: '0 2px 12px rgba(109,40,217,0.2)' }}
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {pathname !== item.href && (
                      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        style={{ background: 'rgba(255,255,255,0.08)' }} />
                    )}
                    <span className="relative z-10">{item.icon}</span>
                    <span className="relative z-10">{item.label}</span>
                  </div>
                </Link>
              )}

              {/* Children dropdown */}
              <AnimatePresence initial={false}>
                {hasChildren && isOpen && (
                  <motion.div
                    key="children"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="ml-3 mt-1 pl-3 border-l border-white/15 space-y-0.5 pb-1">
                      {item.children!.map((child, ci) => {
                        const childActive = pathname === child.href
                        return (
                          <motion.div
                            key={child.href}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: ci * 0.04, duration: 0.2 }}
                          >
                            <Link href={child.href} className="group">
                              <div className={`relative flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150 ${
                                childActive ? 'text-purple-900' : 'text-purple-200 hover:text-white'
                              }`}>
                                {childActive ? (
                                  <motion.div
                                    layoutId={`child-active-${item.href}`}
                                    className="absolute inset-0 rounded-lg"
                                    style={{ background: 'rgba(255,255,255,0.9)' }}
                                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                                  />
                                ) : (
                                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                    style={{ background: 'rgba(255,255,255,0.07)' }} />
                                )}
                                {/* Dot indicator */}
                                <span className={`relative z-10 w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${childActive ? 'bg-purple-700' : 'bg-purple-400 group-hover:bg-purple-200'}`} />
                                <span className="relative z-10">{child.label}</span>
                              </div>
                            </Link>
                          </motion.div>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </nav>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="relative px-5 py-4 border-t border-white/10 space-y-3"
      >
        {/* User row */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
            style={{ background: 'rgba(255,255,255,0.12)' }}>
            <svg className="w-4 h-4 text-purple-200" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-medium text-white leading-tight">Mould Operator</p>
            <p className="text-[10px] text-purple-400">v1.0.0</p>
          </div>
        </div>

        {/* Brand */}
        <div className="pt-2 border-t border-white/10 text-center">
          <p className="text-[10px] text-purple-400 uppercase tracking-widest font-semibold">Powered by</p>
          <p className="text-xs font-bold text-purple-200 mt-0.5 tracking-wide">Renata Mechatronics</p>
        </div>
      </motion.div>
    </motion.aside>
  )
}
