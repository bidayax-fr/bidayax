'use client'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Suspense } from 'react'
import styles from './page.module.css'

function getResult(pct: number) {
  if (pct <= 35) {
    return {
      level: 'مستوى خفيف',
      title: 'بداية طيبة',
      desc: 'إدمانك في مرحلة مبكرة وهذا هو الوقت المثالي للتدخل قبل أن تتعمق جذور العادة.',
      meaning: 'الإدمان في مرحلته الأولى يعني أن الدوائر العصبية لم تترسّخ بعد بشكل كامل. التدخل الآن يعطيك أعلى نسبة نجاح.',
      next: 'برنامج بداية إكس الأساسي مناسب جداً لمستواك لتنهي هذه العادة نهائياً قبل أن تتفاقم.',
    }
  } else if (pct <= 60) {
    return {
      level: 'مستوى متوسط',
      title: 'تحتاج تدخلاً الآن',
      desc: 'الإدمان بدأ يترك أثراً واضحاً في حياتك. التدخل الآن يمنع التفاقم ويفتح طريق التعافي.',
      meaning: 'في هذه المرحلة تكون قوة الإرادة وحدها غير كافية. أنت تحتاج منهجية متكاملة ومتابعة شخصية.',
      next: 'المعسكر المكثف 30 يوماً مصمم تحديداً لهذه المرحلة. يمكنك البدء فوراً والرؤية الأولى خلال الأسبوع الأول.',
    }
  } else {
    return {
      level: 'مستوى مرتفع',
      title: 'وقت التغيير الجدي',
      desc: 'الإدمان أصبح جزءاً من روتينك اليومي. لكن هذا لا يعني أن التغيير مستحيل — بل يعني أنك تحتاج الأدوات الصحيحة.',
      meaning: 'في هذه المرحلة تكون الأنماط العصبية راسخة لكنها قابلة للتغيير تماماً مع المنهجية الصحيحة والمرافقة الاحترافية.',
      next: 'المعسكر المكثف 30 يوماً مع الخطة الشخصية والمتابعة المكثفة هو الخيار الأنسب لمستواك.',
    }
  }
}

function ResultContent() {
  const params = useSearchParams()
  const scoreStr = params.get('score')
  const pct = parseInt(scoreStr || '50', 10)
  const result = getResult(pct)

  return (
    <div className={styles.wrapper}>
      <p className={styles.level}>{result.level}</p>
      <div className={styles.circle}>
        <span className={styles.circleNum}>{pct}%</span>
      </div>
      <h1 className={styles.title}>{result.title}</h1>
      <p className={styles.desc}>{result.desc}</p>

      <div className={styles.box}>
        <h3 className={styles.boxTitle}>ماذا يعني هذا؟</h3>
        <p className={styles.boxText}>{result.meaning}</p>
      </div>

      <div className={styles.box}>
        <h3 className={styles.boxTitle}>الخطوة التالية الموصى بها</h3>
        <p className={styles.boxText}>{result.next}</p>
      </div>

      <div className={styles.guarantee}>
        <span className={styles.guarIcon}>🛡️</span>
        <div>
          <strong className={styles.guarTitle}>ضمان التعافي</strong>
          <p className={styles.guarText}>
            المعسكر المكثف مصمم خصيصاً لمستواك مع متابعة شخصية طوال 30 يوماً وضمان استرداد كامل خلال 7 أيام.
          </p>
        </div>
      </div>

      <Link href="/campus" style={{ display: 'block' }}>
        <button className={styles.btnPrimary}>اكتشف المعسكر المكثف — 30 يوماً ←</button>
      </Link>
      <Link href="/diagnostic" style={{ display: 'block', marginTop: '12px' }}>
        <button className={styles.btnOutline}>← إعادة التشخيص</button>
      </Link>

      <footer className={styles.footer}>
        <Link href="/" className={styles.footerLogo}>بداية<span>X</span></Link>
        <p className={styles.footerText}>© 2025 بداية إكس</p>
      </footer>
    </div>
  )
}

export default function ResultPage() {
  return (
    <Suspense fallback={<div style={{ padding: '120px 5%', textAlign: 'center', color: '#6b8080' }}>جارٍ تحميل النتيجة...</div>}>
      <ResultContent />
    </Suspense>
  )
}
