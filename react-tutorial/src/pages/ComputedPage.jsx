import { useMemo, useState } from 'react'
import styles from './ComputedPage.module.css'

export default function ComputedPage() {
  const [firstName, setFirstName] = useState('Ada')
  const [lastName, setLastName] = useState('Lovelace')

  const fullName = useMemo(
    () => `${firstName.trim()} ${lastName.trim()}`.trim(),
    [firstName, lastName]
  )

  return (
    <article className={styles.card}>
      <h2>Computed</h2>

      <div className={styles.row}>
        <label>
          First name
          <input value={firstName} onChange={(e) => setFirstName(e.target.value)} type="text" />
        </label>
        <label>
          Last name
          <input value={lastName} onChange={(e) => setLastName(e.target.value)} type="text" />
        </label>
      </div>

      <p className={styles.result}>{fullName}</p>
    </article>
  )
}
