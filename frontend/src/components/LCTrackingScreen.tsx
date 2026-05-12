import type { LCRequestDto } from '../services/lcService'

interface LCTrackingScreenProps {
  lc: LCRequestDto
  onBack: () => void
}

const LCTrackingScreen = ({ lc, onBack }: LCTrackingScreenProps) => {
  const statusSteps = [
    { status: 'Submitted', label: 'Application Submitted' },
    { status: 'Under Review', label: 'Under Review' },
    { status: 'Approved', label: 'Approved' },
    { status: 'Issued', label: 'LC Issued' },
  ]

  const currentStepIndex = statusSteps.findIndex(step => step.status === lc.status)

  const documents = [
    { name: 'Commercial Invoice', required: lc.commercialInvoice, status: 'Received' }, // Assuming received for demo
    { name: 'Bill of Lading', required: lc.billOfLading, status: 'Pending' },
    { name: 'Certificate of Origin', required: lc.certificateOfOrigin, status: 'Received' },
    { name: 'Insurance Certificate', required: lc.insuranceCertificate, status: 'Pending' },
    { name: 'Packing List', required: lc.packingList, status: 'Received' },
    { name: 'Inspection Certificate', required: lc.inspectionCertificate, status: 'Pending' },
    { name: 'Quality Certificate', required: lc.qualityCertificate, status: 'Pending' },
  ].filter(doc => doc.required)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Submitted': return 'bg-amber-100 text-amber-700'
      case 'Under Review': return 'bg-sky-100 text-sky-700'
      case 'Approved': return 'bg-emerald-100 text-emerald-700'
      case 'Rejected': return 'bg-rose-100 text-rose-700'
      case 'Issued': return 'bg-indigo-100 text-indigo-700'
      default: return 'bg-slate-100 text-slate-700'
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-6">
        <button
          onClick={onBack}
          className="mb-4 rounded-2xl bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-300"
        >
          ← Back to Dashboard
        </button>
        <h1 className="text-3xl font-bold text-slate-900">LC Tracking</h1>
        <p className="mt-2 text-slate-600">Monitor the status and details of your Letter of Credit application.</p>
      </div>

      {/* LC Summary Card */}
      <div className="rounded-3xl bg-white p-6 shadow-card mb-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">LC Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">LC ID</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{lc.id}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Applicant</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{lc.applicantName}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Applicant Ref</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{lc.applicantReference || 'N/A'}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">LC Type</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{lc.lcType || 'Not specified'}</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Issuing Bank</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{lc.issuingBank || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Advising Bank</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{lc.advisingBank || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Confirming Bank</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{lc.confirmingBank || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Available With</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{lc.availableWith || 'Not specified'}</p>
          </div>
        </div>
        <div className="mt-6">
          <p className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-2">Status</p>
          <span className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${getStatusColor(lc.status)}`}>
            {lc.status}
          </span>
        </div>
      </div>

      {/* Shipment Details */}
      <div className="rounded-3xl bg-white p-6 shadow-card mb-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Shipment Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Port of Loading</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{lc.portOfLoading || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Port of Discharge</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{lc.portOfDischarge || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Place of Expiry</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">{lc.placeOfExpiry || 'Not specified'}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Latest Shipment Date</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {lc.latestShipmentDate ? new Date(lc.latestShipmentDate).toLocaleDateString() : 'Not specified'}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Shipment Date</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {lc.shipmentDate ? new Date(lc.shipmentDate).toLocaleDateString() : 'Not specified'}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">Issue Date</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {lc.issueDate ? new Date(lc.issueDate).toLocaleDateString() : 'Not specified'}
            </p>
          </div>
        </div>
      </div>

      {/* Documents Section */}
      <div className="rounded-3xl bg-white p-6 shadow-card mb-6">
        <h2 className="text-xl font-semibold text-slate-900 mb-4">Required Documents</h2>
        <div className="space-y-3">
          {documents.map((doc, index) => (
            <div key={index} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50">
              <span className="text-sm font-medium text-slate-900">{doc.name}</span>
              <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                doc.status === 'Received' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}>
                {doc.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Status Timeline */}
      <div className="rounded-3xl bg-white p-6 shadow-card">
        <h2 className="text-xl font-semibold text-slate-900 mb-6">Status Timeline</h2>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200"></div>
          <div className="space-y-8">
            {statusSteps.map((step, index) => {
              const isCompleted = index < currentStepIndex
              const isCurrent = index === currentStepIndex
              const isPending = index > currentStepIndex

              return (
                <div key={step.status} className="relative flex items-center">
                  <div className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-4 ${
                    isCompleted ? 'border-emerald-500 bg-emerald-500' :
                    isCurrent ? 'border-sky-500 bg-sky-500' :
                    'border-slate-300 bg-white'
                  }`}>
                    {isCompleted ? (
                      <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : isCurrent ? (
                      <div className="h-4 w-4 rounded-full bg-white"></div>
                    ) : (
                      <div className="h-4 w-4 rounded-full bg-slate-300"></div>
                    )}
                  </div>
                  <div className="ml-6">
                    <h3 className={`text-lg font-semibold ${
                      isCompleted ? 'text-emerald-700' :
                      isCurrent ? 'text-sky-700' :
                      'text-slate-500'
                    }`}>
                      {step.label}
                    </h3>
                    {isCurrent && (
                      <p className="mt-1 text-sm text-slate-600">Currently in this stage</p>
                    )}
                    {isCompleted && (
                      <p className="mt-1 text-sm text-slate-600">Completed</p>
                    )}
                    {isPending && (
                      <p className="mt-1 text-sm text-slate-600">Pending</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default LCTrackingScreen