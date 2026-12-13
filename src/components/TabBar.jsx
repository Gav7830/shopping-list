export default function TabBar({ activeTab, onTabChange }) {
  const tabs = [
    { id: 'list', label: 'הרשימה' },
    { id: 'favorites', label: 'מועדפים' },
  ]

  return (
    <nav className="px-4 pt-3 pb-1 bg-bg" aria-label="ניווט ראשי">
      <div className="flex gap-1 bg-primary-light rounded-full p-1">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 min-h-[44px] rounded-full text-sm font-semibold transition-all ${
              activeTab === tab.id
                ? 'bg-gradient-brand text-white shadow-card'
                : 'text-primary-dark/70 hover:text-primary-dark'
            }`}
            aria-current={activeTab === tab.id ? 'page' : undefined}
            aria-label={`לשונית ${tab.label}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
