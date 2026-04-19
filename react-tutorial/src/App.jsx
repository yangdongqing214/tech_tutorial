import { NavLink, Outlet } from 'react-router-dom'
import styles from './App.module.css'

function navClass(isActive) {
  return `${styles.link} ${isActive ? styles.linkActive : ''}`.trim()
}

export default function App() {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <h1 className={styles.title}>Demo</h1>
        <nav className={styles.nav}>
          <NavLink to="/" end className={({ isActive }) => navClass(isActive)}>
            Home
          </NavLink>
          <NavLink to="/sfc" className={({ isActive }) => navClass(isActive)}>
            SFC
          </NavLink>
          <NavLink to="/reactivity" className={({ isActive }) => navClass(isActive)}>
            Computed
          </NavLink>
          <NavLink to="/pinia" className={({ isActive }) => navClass(isActive)}>
            Cart
          </NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
