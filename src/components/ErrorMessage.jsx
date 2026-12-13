export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="bg-danger/10 border border-danger/20 rounded-2xl px-4 py-3 mt-4 flex items-center justify-between gap-2" role="alert">
      <p className="text-danger text-sm flex-1">{message}</p>
      <button
        onClick={onRetry}
        className="text-danger text-sm font-semibold hover:opacity-70 flex-shrink-0 min-h-[44px] px-2"
        aria-label="נסה שוב"
      >
        נסה שוב
      </button>
    </div>
  )
}
