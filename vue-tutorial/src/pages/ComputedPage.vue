<script setup>
import { computed, ref } from 'vue'

const firstName = ref('Ada')
const lastName = ref('Lovelace')

const fullName = computed(() => `${firstName.value.trim()} ${lastName.value.trim()}`.trim())
</script>

<template>
  <article class="card">
    <h2>Computed</h2>

    <div class="row">
      <label>
        First name
        <input v-model="firstName" type="text" />
      </label>
      <label>
        Last name
        <input v-model="lastName" type="text" />
      </label>
    </div>

    <p class="result">{{ fullName }}</p>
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

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin: 0 0 1rem;
}

@media (max-width: 520px) {
  .row {
    grid-template-columns: 1fr;
  }
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: #3d5a80;
}

input {
  padding: 0.5rem 0.65rem;
  border: 1px solid #c5cde0;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 400;
}

.result {
  margin: 0;
  padding: 0.75rem 1rem;
  background: #e8f5e9;
  border-radius: 8px;
}
</style>
