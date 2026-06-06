import Link from 'next/link'
import styles from './page.module.css'

const modules = [
  { week: 'الأسبوع الأول', title: 'فهم الإدمان', desc: 'تشريح الدوائر العصبية وكيف يستعبدك الإدمان على المستوى البيولوجي.' },
  { week: 'الأسبوع الثاني', title: 'كسر الحلقة', desc: 'تقنيات علمية لكسر دورة المحفز والاستجابة والمكافأة.' },
  { week: 'الأسبوع الثالث', title: 'بناء الانضباط', desc: 'عادات يومية وبروتوكولات لاستعادة الطاقة والتركيز والثقة.' },
  { week: 'الأسبوع الرابع', title: 'الحرية الدائمة', desc: 'خطة استمرارية لمنع الانتكاسة وتثبيت التحوّل على المدى الطويل.' },
]

const features = [
  '30 يوماً من المحتوى العملي المكثف',
  'خطة شخصية مبنية على تشخيصك',
  'أدوات تتبع التقدم اليومي',
  'مرافقة متخصصة عبر المنصة',
  'وصول مدى الحياة للمحتوى والتحديثات',
]

export default function CampusPage() {
  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.badge}>⚡ المعسكر المكثف · 30 يوماً</div>
        <h1 className={styles.title}>استعد حياتك<br />خلال شهر واحد</h1>
        <p className={styles.sub}>
          برنامج عملي مكثف يجمع بين علم النفس السلوكي والتدريب الميداني لمساعدتك على التخلص من الإدمان
          وبناء الانضباط الحقيقي.
        </p>
      </section>

      {/* MODULES */}
      <div className={styles.modulesGrid}>
        {modules.map((m) => (
          <div key={m.week} className={styles.moduleCard}>
            <p className={styles.moduleWeek}>{m.week}</p>
            <h3 className={styles.moduleTitle}>{m.title}</h3>
            <p className={styles.moduleDesc}>{m.desc}</p>
          </div>
        ))}
      </div>

      {/* TESTIMONIALS */}
      <section className={styles.testimonialsSection}>
        <p className={styles.tag}>ماذا قالوا</p>
        <h2 className={styles.h2}>نتائج حقيقية من أشخاص حقيقيين</h2>
        <div className={styles.testimonials}>
          {[
            { text: 'بعد 3 سنوات من المحاولات الفاشلة، المعسكر غيّر تفكيري بالكامل. في الأسبوع الثالث شعرت بفرق حقيقي.', name: 'أحمد م.' },
            { text: 'لم أتوقع أن تكون المنهجية بهذا الوضوح والدقة. أخيراً فهمت لماذا كنت أفشل في كل مرة.', name: 'يوسف ع.' },
            { text: 'أفضل استثمار قمت به في حياتي. 30 يوماً مكثفة لكن النتيجة تستحق كل لحظة.', name: 'ك. م.' },
          ].map((t) => (
            <div key={t.name} className={styles.testimonial}>
              <p className={styles.testimonialText}>"{t.text}"</p>
              <p className={styles.testimonialName}>— {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section className={styles.pricingSection}>
        <div className={styles.priceCard}>
          <div className={styles.priceTag}>الأكثر شمولاً</div>
          <div className={styles.priceOld}>297 دولار</div>
          <div className={styles.priceNew}>197$</div>
          <p className={styles.pricePeriod}>دفعة واحدة · وصول مدى الحياة</p>

          <div className={styles.featuresList}>
            {features.map((f) => (
              <div key={f} className={styles.featureItem}>
                <span className={styles.check}>✓</span>
                <span>{f}</span>
              </div>
            ))}
          </div>

          <button className={styles.btnPrimary}>← سجّل الآن في المعسكر</button>
          <p className={styles.guarantee}>ضمان استرداد كامل خلال 7 أيام · بدون شروط</p>
        </div>

        <div className={styles.diagCta}>
          <div className={styles.diagCtaIcon}>💬</div>
          <div>
            <strong className={styles.diagCtaTitle}>هل أنت مستعد؟</strong>
            <p className={styles.diagCtaText}>أجرِ التشخيص المجاني أولاً لمعرفة ما إذا كان المعسكر مناسباً لمستواك.</p>
          </div>
        </div>
        <Link href="/diagnostic" style={{ display: 'block', maxWidth: '480px', margin: '0 auto' }}>
          <button className={styles.btnOutline}>← أجرِ التشخيص المجاني أولاً</button>
        </Link>
      </section>

      <footer className={styles.footer}>
        <Link href="/" className={styles.footerLogo}>بداية<span>X</span></Link>
        <p className={styles.footerText}>© 2025 بداية إكس · منصة التعافي المتخصصة</p>
      </footer>
    </>
  )
}
