import { create } from 'zustand'

export const useShoppingStore = create((set, get) => ({
  items: [
    { id: 1, name: 'Notebook', price: 12.5 },
    { id: 2, name: 'Pen', price: 3 },
  ],
  addItem(name, price) {
    const items = get().items
    const id = Math.max(0, ...items.map((i) => i.id)) + 1
    set({ items: [...items, { id, name, price: Number(price) }] })
  },
  removeById(id) {
    set({ items: get().items.filter((i) => i.id !== id) })
  },
}))
