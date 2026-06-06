'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

const questions = [
  {
    q: 'كم مرة في الأسبوع تقع في هذه العادة؟',
    opts: ['مرة واحدة أو أقل', '2 إلى 3 مرات', '4 إلى 6 مرات', 'يومياً أو أكثر'],
    scores: [1, 2, 3, 4],
  },
  {
    q: 'منذ متى وأنت تحاول التوقف دون نجاح؟',
    opts: ['أقل من شهر', 'من 1 إلى 6 أشهر', 'من 6 أشهر إلى سنة', 'أكثر من سنة'],
    scores: [1, 2, 3, 4],
  },
  {
    q: 'هل تؤثر هذه العادة على حياتك اليومية؟',
    opts: ['لا تأثير يُذكر', 'تأثير خفيف أحياناً', 'تأثير واضح على تركيزي', 'تأثير كبير على كل شيء'],
    scores: [1, 2, 3, 4],
  },
  {
    q: 'كيف تشعر بعد الوقوع في الانتكاسة؟',
    opts: ['لا أشعر بشيء خاص', 'ذنب خفيف يزول سريعاً', 'ذنب شديد وكآبة', 'يأس وإحساس بأنني لن أتوقف أبداً'],
    scores: [1, 2, 3, 4],
  },
  {
    q: 'هل سبق أن طلبت مساعدة متخصصة في هذا الموضوع؟',
    opts: ['نعم وحصلت على نتائج', 'حاولت لكن بدون نجاح', 'لم أجرؤ على طلب المساعدة', 'لا ولم أفكر في ذلك'],
    scores: [2, 3, 4, 1],
  },
]

export default function DiagnosticPage() {
  const [current, setCurrent] = useState(0)
  const [scores, setScores] = useState<number[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const router = useRouter()

  const progress = ((current + 1) / questions.length) * 100

  const handleSelect = (optIndex: number) => {
    setSelected(optIndex)
    const newScores = [...scores]
    newScores[current] = questions[current].scores[optIndex]

    setTimeout(() => {
      if (current < questions.length - 1) {
        setScores(newScores)
        setCurrent(current + 1)
        setSelected(null)
      } else {
        const total = newScores.reduce((a, b) => a + b, 0)
        const max = questions.length * 4
        const pct = Math.round((total / max) * 100)
        router.push(`/result?score=${pct}`)
      }
    }, 450)
  }

  const q = questions[current]

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <p className={styles.tag}>التشخيص المجاني</p>
        <h1 className={styles.title}>5 أسئلة — نتيجة فورية</h1>
      </div>

      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>

      <div className={styles.card}>
        <p className={styles.qNum}>السؤال {current + 1} من {questions.length}</p>
        <h2 className={styles.qText}>{q.q}</h2>
        <div className={styles.options}>
          {q.opts.map((opt, i) => (
            <button
              key={i}
              className={`${styles.option} ${selected === i ? styles.selected : ''}`}
              onClick={() => handleSelect(i)}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      <p className={styles.note}>إجاباتك سرية تماماً · لا يتم تخزين بياناتك</p>
    </div>
  )
}
