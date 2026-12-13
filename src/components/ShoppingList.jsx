import ListItem from './ListItem'

export default function ShoppingList({ items, onToggleCheck, onUpdateQuantity, onDelete, onClearChecked, checkedCount }) {
  return (
    <div className="space-y-2 py-4">
      {items.map(item => (
        <ListItem
          key={item.id}
          item={item}
          onToggleCheck={onToggleCheck}
          onUpdateQuantity={onUpdateQuantity}
          onDelete={onDelete}
        />
      ))}

      {checkedCount > 0 && (
        <button
          onClick={onClearChecked}
          className="w-full mt-4 py-3 text-danger text-sm font-semibold bg-danger/10 rounded-full hover:bg-danger/15 transition-colors min-h-[44px]"
          aria-label="נקה את כל המוצרים שנקנו"
        >
          נקה את הנקנים ({checkedCount})
        </button>
      )}
    </div>
  )
}
