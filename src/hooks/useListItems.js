import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'

function sortItems(items) {
  return [...items].sort((a, b) => {
    if (a.is_checked !== b.is_checked) return a.is_checked ? 1 : -1
    return new Date(b.added_at) - new Date(a.added_at)
  })
}

export function useListItems() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchItems = useCallback(async () => {
    setLoading(true)
    setError(null)
    const { data, error: err } = await supabase
      .from('list_items')
      .select('*, product:products(*)')

    if (err) {
      setError(err.message)
      setItems([])
    } else {
      setItems(sortItems(data))
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchItems()
  }, [fetchItems])

  const addItem = async (productName) => {
    const trimmed = productName.trim()
    if (!trimmed) return

    setError(null)

    let { data: existingProduct } = await supabase
      .from('products')
      .select('id, name, is_favorite, category_id')
      .ilike('name', trimmed)
      .maybeSingle()

    let product
    if (existingProduct) {
      product = existingProduct
    } else {
      const { data: newProduct, error: createErr } = await supabase
        .from('products')
        .insert({ name: trimmed })
        .select('id, name, is_favorite, category_id')
        .single()

      if (createErr) {
        setError(createErr.message)
        return
      }
      product = newProduct
    }

    const existingItem = items.find(item => item.product_id === product.id)
    if (existingItem) {
      const newQuantity = existingItem.quantity + 1
      setItems(prev =>
        sortItems(prev.map(item =>
          item.id === existingItem.id ? { ...item, quantity: newQuantity } : item
        ))
      )

      const { error: updateErr } = await supabase
        .from('list_items')
        .update({ quantity: newQuantity })
        .eq('id', existingItem.id)

      if (updateErr) {
        setItems(prev =>
          sortItems(prev.map(item =>
            item.id === existingItem.id ? { ...item, quantity: existingItem.quantity } : item
          ))
        )
        setError(updateErr.message)
      }
    } else {
      const tempId = crypto.randomUUID()
      const optimisticItem = {
        id: tempId,
        product_id: product.id,
        quantity: 1,
        is_checked: false,
        added_at: new Date().toISOString(),
        checked_at: null,
        product,
      }
      setItems(prev => sortItems([...prev, optimisticItem]))

      const { data: newItem, error: insertErr } = await supabase
        .from('list_items')
        .insert({ product_id: product.id })
        .select('*, product:products(*)')
        .single()

      if (insertErr) {
        setItems(prev => prev.filter(item => item.id !== tempId))
        setError(insertErr.message)
      } else {
        setItems(prev => sortItems(prev.map(item => item.id === tempId ? newItem : item)))
      }
    }
  }

  const toggleCheck = async (itemId) => {
    const item = items.find(i => i.id === itemId)
    if (!item) return

    const newChecked = !item.is_checked
    const checkedAt = newChecked ? new Date().toISOString() : null

    setItems(prev =>
      sortItems(prev.map(i =>
        i.id === itemId ? { ...i, is_checked: newChecked, checked_at: checkedAt } : i
      ))
    )

    const { error: err } = await supabase
      .from('list_items')
      .update({ is_checked: newChecked, checked_at: checkedAt })
      .eq('id', itemId)

    if (err) {
      setItems(prev =>
        sortItems(prev.map(i =>
          i.id === itemId ? { ...i, is_checked: item.is_checked, checked_at: item.checked_at } : i
        ))
      )
      setError(err.message)
    }
  }

  const updateQuantity = async (itemId, delta) => {
    const item = items.find(i => i.id === itemId)
    if (!item) return

    const newQuantity = item.quantity + delta
    if (newQuantity < 1) return

    setItems(prev => prev.map(i =>
      i.id === itemId ? { ...i, quantity: newQuantity } : i
    ))

    const { error: err } = await supabase
      .from('list_items')
      .update({ quantity: newQuantity })
      .eq('id', itemId)

    if (err) {
      setItems(prev => prev.map(i =>
        i.id === itemId ? { ...i, quantity: item.quantity } : i
      ))
      setError(err.message)
    }
  }

  const deleteItem = async (itemId) => {
    const item = items.find(i => i.id === itemId)
    if (!item) return

    setItems(prev => prev.filter(i => i.id !== itemId))

    const { error: err } = await supabase
      .from('list_items')
      .delete()
      .eq('id', itemId)

    if (err) {
      setItems(prev => sortItems([...prev, item]))
      setError(err.message)
    }
  }

  const clearChecked = async () => {
    const checkedItems = items.filter(i => i.is_checked)
    if (checkedItems.length === 0) return

    setItems(prev => prev.filter(i => !i.is_checked))

    const { error: err } = await supabase
      .from('list_items')
      .delete()
      .eq('is_checked', true)

    if (err) {
      setItems(prev => sortItems([...prev, ...checkedItems]))
      setError(err.message)
    }
  }

  return { items, loading, error, addItem, toggleCheck, updateQuantity, deleteItem, clearChecked, refetch: fetchItems }
}
