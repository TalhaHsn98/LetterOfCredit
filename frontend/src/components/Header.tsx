interface HeaderProps {
  onNewLC?: () => void
}

const Header = ({ onNewLC }: HeaderProps) => (
  <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-card backdrop-blur-xl md:flex-row md:items-center md:justify-between">
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Trade Finance</p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-900">Letter of Credit Dashboard</h1>
      <p className="mt-2 text-sm text-slate-600">
        Manage LC requests, monitor status, and access trade finance insights from a centralized enterprise view.
      </p>
    </div>
    <div className="flex items-center gap-3">
      <button
        onClick={onNewLC}
        className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
      >
        New LC
      </button>
    </div>
  </header>
)

export default Header
