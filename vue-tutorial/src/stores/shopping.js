import { defineStore } from 'pinia'

export const useShoppingStore = defineStore('shopping', {
  state: () => ({
    items: [
      { id: 1, name: 'Notebook', price: 12.5 },
      { id: 2, name: 'Pen', price: 3 },
    ],
  }),
  getters: {
    total: (state) => state.items.reduce((sum, i) => sum + i.price, 0),
    itemCount: (state) => state.items.length,
  },
  actions: {
    addItem(name, price) {
      const id = Math.max(0, ...this.items.map((i) => i.id)) + 1
      this.items.push({ id, name, price: Number(price) })
    },
    removeById(id) {
      const idx = this.items.findIndex((i) => i.id === id)
      if (idx !== -1) this.items.splice(idx, 1)
    },
  },
})
