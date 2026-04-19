<script setup>
import { ref } from 'vue'

const message1 = ref('')
const highlight1 = ref(false)
const keepMountedVisible = ref(false)
const count = ref(0)

let nextListId = 1
const listItems = ref([{ id: nextListId++, label: 'row #1' }])

function addListItem() {
  listItems.value.push({
    id: nextListId++,
    label: `row #${listItems.value.length + 1}`,
  })
}
</script>

<template>
  <article class="card">
    <h2>SFC</h2>

    <section class="demo-block">
      <h3 class="demo-title">Text</h3>
      <label class="field">
        <span>Message</span>
        <input v-model="message1" type="text" />
      </label>
      <p class="preview">{{ message1 }}</p>
    </section>

    <section class="demo-block">
      <h3 class="demo-title">Toggle</h3>
      <div class="toggle-controls">
        <label class="check-row">
          <input v-model="highlight1" type="checkbox" />
          <span>v-if: mount/unmount panel</span>
        </label>
        <label class="check-row">
          <input v-model="keepMountedVisible" type="checkbox" />
          <span>v-show: keep mounted, toggle display</span>
        </label>
      </div>
      <div v-if="highlight1" class="hint-box">
        <p class="hint-note">v-if panel: type below, hide, then show again (input resets)</p>
        <input class="hint-input" type="text" placeholder="Type something in v-if panel" />
      </div>
      <div v-show="keepMountedVisible" class="hint-box">
        <p class="hint-note">v-show panel: type below, hide, then show again (input stays)</p>
        <input class="hint-input" type="text" placeholder="Type something in v-show panel" />
      </div>
    </section>

    <section class="demo-block">
      <h3 class="demo-title">Counter</h3>
      <div class="counter-row">
        <button type="button" class="counter-btn" @click="count--">−</button>
        <span class="counter-value">{{ count }}</span>
        <button type="button" class="counter-btn" @click="count++">+</button>
        <button type="button" class="counter-reset" @click="count = 0">Reset</button>
      </div>
    </section>

    <section class="demo-block">
      <h3 class="demo-title">List <span class="list-count">({{ listItems.length }})</span></h3>
      <ul class="layer-list">
        <li v-for="item in listItems" :key="item.id" class="layer-item">
          <code class="layer-code" v-text="item.label"></code>
        </li>
      </ul>
      <button type="button" class="list-add" @click="addListItem">Add row</button>
    </section>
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

.demo-block {
  padding-top: 1rem;
  margin-top: 1rem;
  border-top: 1px solid #e8ecf4;
}

.demo-block:first-of-type {
  padding-top: 0;
  margin-top: 0;
  border-top: none;
}

.demo-title {
  margin: 0 0 0.65rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: #3d5a80;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin: 0 0 1rem;
}

.field span {
  font-size: 0.85rem;
  font-weight: 600;
  color: #3d5a80;
}

.field input {
  padding: 0.5rem 0.65rem;
  border: 1px solid #c5cde0;
  border-radius: 8px;
  font-size: 1rem;
  max-width: 100%;
}

.preview {
  padding: 0.75rem 1rem;
  background: #f8f9fc;
  border-radius: 8px;
  font-family: ui-monospace, monospace;
  font-size: 0.95rem;
  min-height: 1.5rem;
}

.check-row {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 0.9rem;
  color: #1a1a2e;
}

.check-row input {
  width: 1rem;
  height: 1rem;
}

.toggle-controls {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.hint-box {
  margin-top: 0.75rem;
  padding: 0.65rem 0.85rem;
  background: #e8f5e9;
  border-radius: 8px;
  border: 1px solid #a5d6a7;
  font-size: 0.9rem;
  color: #2e7d32;
}

.hint-note {
  margin: 0 0 0.55rem;
}

.hint-input {
  width: 100%;
  max-width: 26rem;
  padding: 0.45rem 0.6rem;
  border: 1px solid #9fc5a3;
  border-radius: 8px;
  font-size: 0.9rem;
}

.counter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 0.75rem;
}

.counter-btn {
  width: 2.25rem;
  height: 2.25rem;
  border: none;
  border-radius: 8px;
  background: #5c6bc0;
  color: #fff;
  font-size: 1.1rem;
  line-height: 1;
  cursor: pointer;
}

.counter-btn:hover {
  background: #3f51b5;
}

.counter-value {
  min-width: 2.5rem;
  text-align: center;
  font-variant-numeric: tabular-nums;
  font-size: 1.15rem;
  font-weight: 600;
  color: #1a1a2e;
}

.counter-reset {
  padding: 0.4rem 0.75rem;
  border: 1px solid #c5cde0;
  border-radius: 8px;
  background: #fff;
  font-size: 0.85rem;
  cursor: pointer;
}

.counter-reset:hover {
  background: #f5f5f5;
}

.list-count {
  font-weight: 500;
  font-size: 0.85rem;
  color: #6b7280;
}

.layer-list {
  list-style: none;
  margin: 0 0 0.65rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.layer-item {
  margin: 0;
}

.layer-code {
  display: inline-block;
  padding: 0.35rem 0.65rem;
  background: #eef2fb;
  border-radius: 6px;
  font-size: 0.88rem;
  color: #1a1a2e;
}

.list-add {
  padding: 0.4rem 0.85rem;
  border: 1px solid #c5cde0;
  border-radius: 8px;
  background: #fff;
  font-size: 0.85rem;
  cursor: pointer;
}

.list-add:hover {
  background: #f3f6ff;
  border-color: #5c6bc0;
}
</style>
