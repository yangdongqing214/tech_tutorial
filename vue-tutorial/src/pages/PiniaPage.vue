<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useShoppingStore } from '../stores/shopping'

const store = useShoppingStore()
const { items, total, itemCount } = storeToRefs(store)

const name = ref('')
const price = ref('')

function onAdd() {
  const n = name.value.trim()
  const p = price.value
  if (!n || p === '' || Number.isNaN(Number(p))) return
  store.addItem(n, p)
  name.value = ''
  price.value = ''
}
</script>

<template>
  <article class="card">
    <h2>Cart</h2>

    <ul class="list">
      <li v-for="item in items" :key="item.id" class="row">
        <span>{{ item.name }}</span>
        <span class="price">${{ item.price.toFixed(2) }}</span>
        <button type="button" class="remove" @click="store.removeById(item.id)">Remove</button>
      </li>
    </ul>

    <p class="summary">
      {{ itemCount }} · ${{ total.toFixed(2) }}
    </p>

    <form class="add" @submit.prevent="onAdd">
      <input v-model="name" type="text" placeholder="Name" />
      <input v-model="price" type="number" step="0.01" min="0" placeholder="Price" />
      <button type="submit">Add</button>
    </form>
  </article>
</template>

<style scoped>
.card {
  background: #fff;
  border-radius: 12px;
  padding: 1.5rem 1.75rem;
  box-shadow: 0 4px 24px rgba(26, 26, 46, 0.08);
}

h2 {
  margin: 0 0 1rem;
}

.list {
  list-style: none;
  padding: 0;
  margin: 0 0 1rem;
}

.row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid #eceff4;
}

.row span:first-child {
  flex: 1;
}

.price {
  font-variant-numeric: tabular-nums;
  color: #3d5a80;
}

.remove {
  padding: 0.25rem 0.5rem;
  font-size: 0.8rem;
  border: 1px solid #c5cde0;
  border-radius: 6px;
  background: #fff;
  cursor: pointer;
}

.remove:hover {
  background: #ffebee;
  border-color: #e57373;
}

.summary {
  margin: 0 0 1rem;
  padding: 0.75rem 1rem;
  background: #fff8e1;
  border-radius: 8px;
}

.add {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.add input {
  flex: 1;
  min-width: 8rem;
  padding: 0.5rem 0.65rem;
  border: 1px solid #c5cde0;
  border-radius: 8px;
}

.add button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 8px;
  background: #5c6bc0;
  color: #fff;
  cursor: pointer;
}
</style>
