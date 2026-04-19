import { useMemo, useState } from 'react'
import { useShoppingStore } from '../store/shoppingStore'
import styles from './PiniaPage.module.css'

export default function PiniaPage() {
  const items = useShoppingStore((s) => s.items)
  const addItem = useShoppingStore((s) => s.addItem)
  const removeById = useShoppingStore((s) => s.removeById)

  const total = useMemo(() => items.reduce((sum, i) => sum + i.price, 0), [items])
  const itemCount = items.length

  const [name, setName] = useState('')
  const [price, setPrice] = useState('')

  function onAdd(e) {
    e.preventDefault()
    const n = name.trim()
    const p = price
    if (!n || p === '' || Number.isNaN(Number(p))) return
    addItem(n, p)
    setName('')
    setPrice('')
  }

  return (
    <article className={styles.card}>
      <h2>Cart</h2>

      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.id} className={styles.row}>
            <span>{item.name}</span>
            <span className={styles.price}>${item.price.toFixed(2)}</span>
            <button type="button" className={styles.remove} onClick={() => removeById(item.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>

      <p className={styles.summary}>
        {itemCount} · ${total.toFixed(2)}
      </p>

      <form className={styles.add} onSubmit={onAdd}>
        <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Name" />
        <input
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          type="number"
          step="0.01"
          min="0"
          placeholder="Price"
        />
        <button type="submit">Add</button>
      </form>
    </article>
  )
}
