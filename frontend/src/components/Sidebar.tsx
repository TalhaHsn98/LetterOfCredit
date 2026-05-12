type SidebarSection = 'dashboard' | 'create' | 'requests'

const menuItems: Array<{ key: SidebarSection; label: string }> = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'create', label: 'Create LC' },
  { key: 'requests', label: 'My Requests' },
]

interface SidebarProps {
  activeSection: SidebarSection
  onSelect: (section: SidebarSection) => void
}

const Sidebar = ({ activeSection, onSelect }: SidebarProps) => (
  <aside className="hidden w-80 shrink-0 rounded-3xl bg-slate-950 p-6 text-white shadow-card lg:flex lg:flex-col">
    <div className="mb-8 space-y-2">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-400">Trade Finance</p>
      <h2 className="text-2xl font-semibold">LC Platform</h2>
    </div>

    <nav className="space-y-2">
      {menuItems.map((item) => (
        <button
          key={item.key}
          type="button"
          onClick={() => onSelect(item.key)}
          className={`flex w-full items-center rounded-3xl px-4 py-4 text-left text-sm font-semibold transition ${
            activeSection === item.key
              ? 'bg-slate-800 text-white shadow-[0_12px_30px_-18px_rgba(15,23,42,0.8)]'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          {item.label}
        </button>
      ))}
    </nav>

    <div className="mt-auto rounded-3xl border border-slate-800 bg-slate-900 p-5 text-sm text-slate-400">
      <p className="font-semibold text-slate-100">Enterprise Banking UI</p>
      <p className="mt-3 leading-6 text-slate-400">
        LC workflow, document tracking, and compliance in one secure platform.
      </p>
    </div>
  </aside>
)

export default Sidebar
