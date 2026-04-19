<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="layout">
    <header class="header">
      <h1 class="title">Demo</h1>
      <nav class="nav">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/sfc">SFC</RouterLink>
        <RouterLink to="/reactivity">Computed</RouterLink>
        <RouterLink to="/pinia">Cart</RouterLink>
      </nav>
    </header>
    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
  color: #1a1a2e;
  background: linear-gradient(160deg, #f0f4ff 0%, #e8eef8 50%, #f5f0ff 100%);
}

.header {
  padding: 1rem 1.5rem;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(26, 26, 46, 0.08);
}

.title {
  margin: 0 0 0.75rem;
  font-size: 1.35rem;
  font-weight: 700;
}

.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1rem;
}

.nav a {
  color: #3d5a80;
  text-decoration: none;
  font-size: 0.9rem;
  padding: 0.25rem 0;
  border-bottom: 2px solid transparent;
}

.nav a:hover {
  color: #1a1a2e;
}

.nav a.router-link-active {
  font-weight: 600;
  border-bottom-color: #5c6bc0;
  color: #1a1a2e;
}

.main {
  flex: 1;
  padding: 1.5rem;
  max-width: 52rem;
  margin: 0 auto;
  width: 100%;
  box-sizing: border-box;
}
</style>

<style>
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
}
</style>
