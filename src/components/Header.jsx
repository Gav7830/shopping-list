export default function Header({ checkedCount, totalCount }) {
  const progress = totalCount > 0 ? Math.round((checkedCount / totalCount) * 100) : 0

  return (
    <header className="bg-gradient-brand shadow-float sticky top-0 z-20 px-4 pt-4 pb-5 rounded-b-3xl">
      <div className="flex items-center justify-between gap-2">
        <h1 className="text-xl font-bold text-white">
          רשימת הקניות שלי 🛒
        </h1>
        {totalCount > 0 && (
          <span
            className="text-xs font-semibold text-white bg-white/20 rounded-full px-2.5 py-1 flex-shrink-0"
            aria-label={`נקנו ${checkedCount} מתוך ${totalCount}`}
          >
            {checkedCount} / {totalCount}
          </span>
        )}
      </div>

      {totalCount > 0 && (
        <div className="mt-3 h-1.5 w-full rounded-full bg-white/25 overflow-hidden">
          <div
            className="h-full rounded-full bg-white transition-[width] duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </header>
  )
}
