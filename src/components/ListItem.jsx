export default function ListItem({ item, onToggleCheck, onUpdateQuantity, onDelete }) {
  const { product } = item

  return (
    <div
      className={`flex items-center gap-1 bg-surface rounded-xl ps-1 pe-1 py-1 shadow-card transition-opacity ${
        item.is_checked ? 'opacity-60' : ''
      }`}
    >
      <button
        onClick={() => onToggleCheck(item.id)}
        className="w-11 h-11 flex items-center justify-center flex-shrink-0"
        aria-label={item.is_checked ? `בטל סימון ${product.name}` : `סמן ${product.name} כנקנה`}
      >
        <span
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-150 ${
            item.is_checked
              ? 'border-success bg-success scale-105'
              : 'border-gray-300 bg-transparent'
          }`}
        >
          {item.is_checked && (
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </span>
      </button>

      <span
        className={`flex-1 min-w-0 truncate text-sm ${
          item.is_checked ? 'line-through text-text-secondary font-normal' : 'text-text-primary font-medium'
        }`}
      >
        {product.name}
      </span>

      <div className="flex items-center bg-bg rounded-lg flex-shrink-0">
        <button
          onClick={() => onUpdateQuantity(item.id, -1)}
          disabled={item.quantity <= 1}
          className="w-9 h-11 flex items-center justify-center text-text-secondary hover:text-primary-dark disabled:opacity-30 disabled:cursor-not-allowed text-lg"
          aria-label={`הפחת כמות ${product.name}`}
        >
          -
        </button>
        <span className="w-6 text-center text-sm font-medium text-text-primary" aria-label={`כמות: ${item.quantity}`}>
          {item.quantity}
        </span>
        <button
          onClick={() => onUpdateQuantity(item.id, 1)}
          className="w-9 h-11 flex items-center justify-center text-text-secondary hover:text-primary-dark text-lg"
          aria-label={`הוסף כמות ${product.name}`}
        >
          +
        </button>
      </div>

      <button
        onClick={() => onDelete(item.id)}
        className="w-11 h-11 flex items-center justify-center text-text-disabled hover:text-danger transition-colors flex-shrink-0"
        aria-label={`מחק ${product.name} מהרשימה`}
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
        </svg>
      </button>
    </div>
  )
}
