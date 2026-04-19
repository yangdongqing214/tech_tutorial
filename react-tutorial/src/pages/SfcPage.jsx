import { useRef, useState } from 'react'
import styles from './SfcPage.module.css'

export default function SfcPage() {
  const [message, setMessage] = useState('')
  const [highlight, setHighlight] = useState(false)
  const [keepMountedVisible, setKeepMountedVisible] = useState(false)
  const [count, setCount] = useState(0)
  const nextListIdRef = useRef(2)
  const [listItems, setListItems] = useState([{ id: 1, label: 'row #1' }])

  function addListItem() {
    setListItems((prev) => {
      const id = nextListIdRef.current++
      return [...prev, { id, label: `row #${prev.length + 1}` }]
    })
  }

  return (
    <article className={styles.card}>
      <h2>SFC</h2>

      <section className={`${styles.demoBlock} ${styles.demoBlockFirst}`}>
        <h3 className={styles.demoTitle}>Text</h3>
        <label className={styles.field}>
          <span>Message</span>
          <input  onChange={(e) => setMessage(e.target.value)} type="text" />
        </label>
        <p className={styles.preview}>{message}</p>
      </section>

      <section className={styles.demoBlock}>
        <h3 className={styles.demoTitle}>Toggle</h3>
        <div className={styles.toggleControls}>
          <label className={styles.checkRow}>
            <input type="checkbox" checked={highlight} onChange={(e) => setHighlight(e.target.checked)} />
            <span>v-if: mount/unmount panel</span>
          </label>
          <label className={styles.checkRow}>
            <input
              type="checkbox"
              checked={keepMountedVisible}
              onChange={(e) => setKeepMountedVisible(e.target.checked)}
            />
            <span>v-show: keep mounted, toggle display</span>
          </label>
        </div>
        {highlight ? (
          <div className={styles.hintBox}>
            <p className={styles.hintNote}>v-if panel: type below, hide, then show again (input resets)</p>
            <input className={styles.hintInput} type="text" placeholder="Type something in v-if panel" />
          </div>
        ) : null}
        <div className={styles.hintBox} style={{ display: keepMountedVisible ? 'block' : 'none' }}>
          <p className={styles.hintNote}>v-show panel: type below, hide, then show again (input stays)</p>
          <input className={styles.hintInput} type="text" placeholder="Type something in v-show panel" />
        </div>
      </section>

      <section className={styles.demoBlock}>
        <h3 className={styles.demoTitle}>Counter</h3>
        <div className={styles.counterRow}>
          <button type="button" className={styles.counterBtn} onClick={() => setCount((c) => c - 1)}>
            −
          </button>
          <span className={styles.counterValue}>{count}</span>
          <button type="button" className={styles.counterBtn} onClick={() => setCount((c) => c + 1)}>
            +
          </button>
          <button type="button" className={styles.counterReset} onClick={() => setCount(0)}>
            Reset
          </button>
        </div>
      </section>

      <section className={styles.demoBlock}>
        <h3 className={styles.demoTitle}>
          List <span className={styles.listCount}>({listItems.length})</span>
        </h3>
        <ul className={styles.layerList}>
          {listItems.map((item) => (
            <li key={item.id} className={styles.layerItem}>
              <code className={styles.layerCode}>{item.label}</code>
            </li>
          ))}
        </ul>
        <button type="button" className={styles.listAdd} onClick={addListItem}>
          Add row
        </button>
      </section>
    </article>
  )
}
