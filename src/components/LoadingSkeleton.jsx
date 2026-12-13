export default function LoadingSkeleton() {
  return (
    <div className="space-y-2 py-4" aria-label="טוען רשימה">
      {[1, 2, 3, 4, 5].map(i => (
        <div key={i} className="bg-surface rounded-xl px-4 py-4 shadow-card animate-pulse">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-full bg-border flex-shrink-0" />
            <div className="flex-1 h-4 bg-border rounded" />
            <div className="w-20 h-4 bg-border rounded" />
          </div>
        </div>
      ))}
    </div>
  )
}
