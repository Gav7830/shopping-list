import { useState } from 'react'
import { useListItems } from './hooks/useListItems'
import Header from './components/Header'
import TabBar from './components/TabBar'
import ShoppingList from './components/ShoppingList'
import AddItemBar from './components/AddItemBar'
import LoadingSkeleton from './components/LoadingSkeleton'
import EmptyState from './components/EmptyState'
import ErrorMessage from './components/ErrorMessage'

export default function App() {
  const [activeTab, setActiveTab] = useState('list')
  const {
    items, loading, error,
    addItem, toggleCheck, updateQuantity, deleteItem, clearChecked, refetch,
  } = useListItems()

  const checkedCount = items.filter(i => i.is_checked).length
  const totalCount = items.length

  return (
    <div className="min-h-dvh bg-bg font-heebo">
      <div className="mx-auto max-w-[640px] flex flex-col min-h-dvh">
        <Header checkedCount={checkedCount} totalCount={totalCount} />
        <TabBar activeTab={activeTab} onTabChange={setActiveTab} />

        <main className="flex-1 overflow-y-auto pb-24 px-4">
          {error && <ErrorMessage message={error} onRetry={refetch} />}

          {activeTab === 'list' && (
            <>
              {loading ? (
                <LoadingSkeleton />
              ) : items.length === 0 ? (
                <EmptyState />
              ) : (
                <ShoppingList
                  items={items}
                  onToggleCheck={toggleCheck}
                  onUpdateQuantity={updateQuantity}
                  onDelete={deleteItem}
                  onClearChecked={clearChecked}
                  checkedCount={checkedCount}
                />
              )}
            </>
          )}

          {activeTab === 'favorites' && (
            <div className="text-center mt-20">
              <div className="text-5xl mb-4">⭐</div>
              <p className="text-text-secondary text-sm">המועדפים שלך יופיעו כאן בקרוב</p>
            </div>
          )}
        </main>

        {activeTab === 'list' && <AddItemBar onAdd={addItem} />}
      </div>
    </div>
  )
}
