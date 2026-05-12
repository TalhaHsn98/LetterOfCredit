import { useState } from 'react'
import Header from '../components/Header'
import LCRequestsTable from '../components/LCRequestsTable'
import LCRequestForm from '../components/LCRequestForm'
import LCTrackingScreen from '../components/LCTrackingScreen'
import TradeAnalystDashboard from '../components/TradeAnalystDashboard'
import LCReviewModal from '../components/LCReviewModal'
import Sidebar from '../components/Sidebar'
import TopNav from '../components/TopNav'
import type { LCRequestDto } from '../services/lcService'

const stats = [
  { label: 'Open LCs', value: '24' },
  { label: 'Confirmed', value: '18' },
  { label: 'Pending Documents', value: '5' },
  { label: 'Discrepancies', value: '2' },
]

const DashboardPage = () => {
  const [userRole, setUserRole] = useState<'applicant' | 'analyst'>('applicant')
  const [activeSection, setActiveSection] = useState<'dashboard' | 'create' | 'requests'>('dashboard')
  const [selectedLC, setSelectedLC] = useState<LCRequestDto | null>(null)
  const [reviewLC, setReviewLC] = useState<LCRequestDto | null>(null)
  const [showReviewModal, setShowReviewModal] = useState(false)

  const handleViewLC = (lc: LCRequestDto) => {
    setSelectedLC(lc)
  }

  const handleReviewLC = (lc: LCRequestDto) => {
    setReviewLC(lc)
    setShowReviewModal(true)
  }

  const handleStatusUpdate = (updatedLC: LCRequestDto) => {
    // Update the LC in any cached data if needed
    setReviewLC(updatedLC)
  }

  const handleBack = () => {
    setSelectedLC(null)
    setActiveSection('dashboard')
  }

  const handleRoleChange = (role: 'applicant' | 'analyst') => {
    setUserRole(role)
    // Reset states when switching roles
    setActiveSection('dashboard')
    setSelectedLC(null)
    setReviewLC(null)
    setShowReviewModal(false)
  }

  const handleSectionChange = (section: 'dashboard' | 'create' | 'requests') => {
    setActiveSection(section)
    setSelectedLC(null)
    setReviewLC(null)
    setShowReviewModal(false)
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto flex max-w-screen-2xl gap-6 p-6 lg:flex-row">
        <Sidebar activeSection={activeSection} onSelect={handleSectionChange} />

        <div className="flex-1 space-y-6">
          <TopNav userRole={userRole} onRoleChange={handleRoleChange} />

          {userRole === 'analyst' ? (
            // Trade Analyst View
            <div className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((item) => (
                  <div key={item.label} className="rounded-3xl bg-white p-6 shadow-card">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                    <p className="mt-4 text-3xl font-semibold text-slate-900">{item.value}</p>
                  </div>
                ))}
              </div>

              <TradeAnalystDashboard onReviewLC={handleReviewLC} />
            </div>
          ) : (
            // LC Applicant View
            <>
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((item) => (
                  <div key={item.label} className="rounded-3xl bg-white p-6 shadow-card">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
                    <p className="mt-4 text-3xl font-semibold text-slate-900">{item.value}</p>
                  </div>
                ))}
              </div>

              <Header onNewLC={() => handleSectionChange('create')} />

              {selectedLC ? (
                <LCTrackingScreen lc={selectedLC} onBack={handleBack} />
              ) : activeSection === 'create' ? (
                <div>
                  <button
                    onClick={() => handleSectionChange('dashboard')}
                    className="mb-4 rounded-2xl bg-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-300"
                  >
                    ← Back to Dashboard
                  </button>
                  <LCRequestForm />
                </div>
              ) : (
                <LCRequestsTable onView={handleViewLC} />
              )}
            </>
          )}
        </div>
      </div>

      {/* LC Review Modal for Analyst */}
      <LCReviewModal
        lc={reviewLC}
        isOpen={showReviewModal}
        onClose={() => setShowReviewModal(false)}
        onStatusUpdate={handleStatusUpdate}
      />
    </main>
  )
}

export default DashboardPage
