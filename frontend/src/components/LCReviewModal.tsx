import { useState } from 'react'
import { updateLCStatus } from '../services/lcService'
import type { LCRequestDto } from '../services/lcService'

type LCRequestStatus = 'Submitted' | 'Under Review' | 'Approved' | 'Rejected'

interface LCReviewModalProps {
  lc: LCRequestDto | null
  isOpen: boolean
  onClose: () => void
  onStatusUpdate?: (updatedLC: LCRequestDto) => void
}

const LCReviewModal = ({ lc, isOpen, onClose, onStatusUpdate }: LCReviewModalProps) => {
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!isOpen || !lc) return null

  const handleStatusChange = async (status: LCRequestStatus) => {
    setUpdating(true)
    setError(null)

    try {
      const updated = await updateLCStatus(lc.id, status)
      onStatusUpdate?.(updated)
      onClose()
    } catch (err) {
      setError('Unable to update LC status. Please try again.')
    } finally {
      setUpdating(false)
    }
  }

  const documents = [
    { name: 'Commercial Invoice', required: lc.commercialInvoice, status: 'Received' },
    { name: 'Bill of Lading', required: lc.billOfLading, status: 'Pending' },
    { name: 'Certificate of Origin', required: lc.certificateOfOrigin, status: 'Received' },
    { name: 'Insurance Certificate', required: lc.insuranceCertificate, status: 'Pending' },
    { name: 'Packing List', required: lc.packingList, status: 'Received' },
  ].filter(doc => doc.required)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Received': return 'bg-emerald-100 text-emerald-700'
      case 'Pending': return 'bg-amber-100 text-amber-700'
      default: return 'bg-slate-100 text-slate-700'
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl">
        <div className="border-b border-slate-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">LC Review</h2>
              <p className="mt-1 text-sm text-slate-500">Review and process Letter of Credit application</p>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-8">
          {/* LC Summary */}
          <div className="rounded-2xl bg-slate-50 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">LC Summary</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-slate-500">LC ID</p>
                <p className="text-lg font-semibold text-slate-900">{lc.id.slice(-8)}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Status</p>
                <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${
                  lc.status === 'Submitted' ? 'bg-amber-100 text-amber-700' :
                  lc.status === 'Under Review' ? 'bg-sky-100 text-sky-700' :
                  lc.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                  'bg-rose-100 text-rose-700'
                }`}>
                  {lc.status}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Amount</p>
                <p className="text-lg font-semibold text-slate-900">
                  {lc.currency} {lc.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">LC Number</p>
                <p className="text-lg font-semibold text-slate-900">{lc.lcNumber}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm font-medium text-slate-500">Applicant</p>
                <p className="text-lg font-semibold text-slate-900">{lc.applicantName}</p>
                <p className="text-sm text-slate-600">{lc.applicantAddress}</p>
              </div>
              <div className="md:col-span-2">
                <p className="text-sm font-medium text-slate-500">Beneficiary</p>
                <p className="text-lg font-semibold text-slate-900">{lc.beneficiaryName}</p>
                <p className="text-sm text-slate-600">{lc.beneficiaryAddress}</p>
              </div>
            </div>
          </div>

          {/* Shipment Details */}
          <div className="rounded-2xl bg-slate-50 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Shipment Details</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <p className="text-sm font-medium text-slate-500">Goods Description</p>
                <p className="text-slate-900">{lc.goodsDescription}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Quantity & Unit</p>
                <p className="text-slate-900">{lc.quantity} {lc.unit}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Port of Loading</p>
                <p className="text-slate-900">{lc.portOfLoading}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Port of Discharge</p>
                <p className="text-slate-900">{lc.portOfDischarge}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Shipment Date</p>
                <p className="text-slate-900">{lc.shipmentDate ? new Date(lc.shipmentDate).toLocaleDateString() : 'Not specified'}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">Payment Terms</p>
                <p className="text-slate-900">{lc.paymentTerms}</p>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="rounded-2xl bg-slate-50 p-6">
            <h3 className="text-lg font-semibold text-slate-900 mb-4">Required Documents</h3>
            <div className="space-y-3">
              {documents.map((doc) => (
                <div key={doc.name} className="flex items-center justify-between rounded-lg bg-white p-4">
                  <span className="font-medium text-slate-900">{doc.name}</span>
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(doc.status)}`}>
                    {doc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-700">
              {error}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              onClick={onClose}
              className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              disabled={updating}
            >
              Cancel
            </button>
            <button
              onClick={() => handleStatusChange('Under Review')}
              className="rounded-2xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-600 disabled:opacity-50"
              disabled={updating}
            >
              {updating ? 'Updating...' : 'Request Clarification'}
            </button>
            <button
              onClick={() => handleStatusChange('Rejected')}
              className="rounded-2xl bg-rose-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-rose-600 disabled:opacity-50"
              disabled={updating}
            >
              {updating ? 'Updating...' : 'Reject'}
            </button>
            <button
              onClick={() => handleStatusChange('Approved')}
              className="rounded-2xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:opacity-50"
              disabled={updating}
            >
              {updating ? 'Updating...' : 'Approve'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LCReviewModal