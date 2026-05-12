import { useEffect, useMemo, useState } from 'react'
import { getLCRequests } from '../services/lcService'
import type { LCRequestDto } from '../services/lcService'

type LCRequestStatus = 'Submitted' | 'Under Review' | 'Approved' | 'Rejected'

const statusStyles: Record<LCRequestStatus, string> = {
  Submitted: 'bg-amber-100 text-amber-700',
  'Under Review': 'bg-sky-100 text-sky-700',
  Approved: 'bg-emerald-100 text-emerald-700',
  Rejected: 'bg-rose-100 text-rose-700',
}

const statusOptions: Array<LCRequestStatus | 'All'> = ['All', 'Submitted', 'Under Review', 'Approved', 'Rejected']

interface TradeAnalystDashboardProps {
  onReviewLC?: (lc: LCRequestDto) => void
}

const TradeAnalystDashboard = ({ onReviewLC }: TradeAnalystDashboardProps) => {
  const [rows, setRows] = useState<LCRequestDto[]>([])
  const [searchText, setSearchText] = useState('')
  const [statusFilter, setStatusFilter] = useState<LCRequestStatus | 'All'>('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    const loadRequests = async () => {
      setLoading(true)
      setError(null)

      try {
        const data = await getLCRequests()
        if (active) {
          setRows(data)
        }
      } catch (err) {
        if (active) {
          setError('Unable to load LC requests. Please check the backend.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadRequests()

    return () => {
      active = false
    }
  }, [])

  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      const searchMatch = [row.id, row.applicantName, row.beneficiaryName, row.amount.toString(), row.currency]
        .join(' ')
        .toLowerCase()
        .includes(searchText.toLowerCase())

      const statusMatch = statusFilter === 'All' || row.status === statusFilter
      return searchMatch && statusMatch
    })
  }, [rows, searchText, statusFilter])

  return (
    <div className="rounded-3xl bg-white p-6 shadow-card">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Trade Analyst Dashboard</h2>
          <p className="mt-2 text-sm text-slate-500">Review and process Letter of Credit applications.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative w-full sm:w-[320px]">
            <input
              type="text"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search LC ID, applicant, beneficiary"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value as LCRequestStatus | 'All')}
            className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-slate-400 focus:ring-2 focus:ring-slate-200"
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-slate-500">
          <div className="mr-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />
          Loading LC requests...
        </div>
      ) : error ? (
        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-6 text-rose-700">{error}</div>
      ) : (
        <div className="overflow-hidden rounded-3xl border border-slate-200">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-6 py-4 font-semibold uppercase tracking-[0.16em]">LC ID</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-[0.16em]">Applicant</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-[0.16em]">Amount</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-[0.16em]">Status</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-[0.16em]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRows.length > 0 ? (
                filteredRows.map((row) => (
                  <tr key={row.id} className="border-t border-slate-200 transition hover:bg-slate-50">
                    <td className="px-6 py-4 font-medium text-slate-900">{row.id.slice(-8)}</td>
                    <td className="px-6 py-4 text-slate-700">{row.applicantName}</td>
                    <td className="px-6 py-4 text-slate-700">
                      {row.currency} {row.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[row.status as LCRequestStatus]}`}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        type="button"
                        onClick={() => onReviewLC?.(row)}
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td className="px-6 py-16 text-center text-sm text-slate-500" colSpan={5}>
                    No LC requests found. Try adjusting your search or status filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default TradeAnalystDashboard