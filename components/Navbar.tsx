'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import styles from './Navbar.module.css'

export default function Navbar() {
  const router = useRouter()

  return (
    <nav className={styles.nav}>
      <Link href="/" className={styles.logo}>
        بداية<span>X</span>
      </Link>
      <button
        className={styles.cta}
        onClick={() => router.push('/diagnostic')}
      >
        ابدأ التشخيص المجاني
      </button>
    </nav>
  )
}
