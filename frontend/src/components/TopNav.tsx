import { useState } from 'react'

interface TopNavProps {
  userRole?: 'applicant' | 'analyst'
  onRoleChange?: (role: 'applicant' | 'analyst') => void
}

const TopNav = ({ userRole = 'applicant', onRoleChange }: TopNavProps) => {
  const [showDropdown, setShowDropdown] = useState(false)

  const handleRoleChange = (role: 'applicant' | 'analyst') => {
    onRoleChange?.(role)
    setShowDropdown(false)
  }

  return (
    <div className="flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-card md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Trade Finance Platform</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">
          {userRole === 'analyst' ? 'Trade Analyst Dashboard' : 'Enterprise LC Dashboard'}
        </h1>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            <span>{userRole === 'analyst' ? 'Trade Analyst' : 'LC Applicant'}</span>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showDropdown && (
            <div className="absolute right-0 top-full mt-2 w-48 rounded-2xl border border-slate-200 bg-white py-2 shadow-lg">
              <button
                onClick={() => handleRoleChange('applicant')}
                className={`w-full px-4 py-2 text-left text-sm transition hover:bg-slate-50 ${
                  userRole === 'applicant' ? 'bg-slate-100 font-semibold text-slate-900' : 'text-slate-700'
                }`}
              >
                LC Applicant
              </button>
              <button
                onClick={() => handleRoleChange('analyst')}
                className={`w-full px-4 py-2 text-left text-sm transition hover:bg-slate-50 ${
                  userRole === 'analyst' ? 'bg-slate-100 font-semibold text-slate-900' : 'text-slate-700'
                }`}
              >
                Trade Analyst
              </button>
            </div>
          )}
        </div>

        <button className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100">
          Support
        </button>
        <div className="flex items-center gap-3 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-700">
            {userRole === 'analyst' ? 'TA' : 'TF'}
          </span>
          <span>{userRole === 'analyst' ? 'Trade Analyst' : 'Admin'}</span>
        </div>
      </div>
    </div>
  )
}

export default TopNav
