import { useState } from 'react'

export default function AddItemBar({ onAdd }) {
  const [name, setName] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!name.trim() || submitting) return
    setSubmitting(true)
    await onAdd(name)
    setName('')
    setSubmitting(false)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="fixed bottom-0 inset-x-0 z-20 px-4 pb-4"
    >
      <div className="mx-auto max-w-[640px] flex items-center gap-2 bg-surface rounded-full shadow-float px-2 py-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="הוסף מוצר..."
          className="flex-1 min-w-0 rounded-full bg-bg px-4 py-3 text-text-primary placeholder-text-disabled focus:outline-none focus:ring-2 focus:ring-primary min-h-[44px]"
          aria-label="שם המוצר להוספה"
          maxLength={100}
          disabled={submitting}
        />
        <button
          type="submit"
          disabled={!name.trim() || submitting}
          className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full bg-gradient-brand text-white shadow-glow-primary disabled:opacity-40 disabled:shadow-none disabled:cursor-not-allowed transition-opacity"
          aria-label="הוסף מוצר לרשימה"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
        </button>
      </div>
    </form>
  )
}
