import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.eyebrow}>
          <span className={styles.dot} />
          منصة متخصصة في التعافي
        </div>
        <h1 className={styles.h1}>
          وداعاً لإدمان العادة<br />السرية والإباحية
        </h1>
        <p className={styles.sub}>
          بداية إكس منصة متخصصة في مساعدة الأشخاص على التخلص من الإدمان من خلال منهجية واضحة،
          تشخيص دقيق ومرافقة احترافية.
        </p>
        <div className={styles.ctas}>
          <Link href="/diagnostic">
            <button className={styles.btnPrimary}>← ابدأ التشخيص المجاني</button>
          </Link>
          <Link href="/campus">
            <button className={styles.btnOutline}>اكتشف المعسكر المكثف</button>
          </Link>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>+3000</span>
            <span className={styles.statLabel}>شخص استفاد</span>
          </div>
          <div className={styles.statDiv} />
          <div className={styles.stat}>
            <span className={styles.statNum}>30</span>
            <span className={styles.statLabel}>يوم للتحوّل</span>
          </div>
          <div className={styles.statDiv} />
          <div className={styles.stat}>
            <span className={styles.statNum}>%89</span>
            <span className={styles.statLabel}>نسبة التحسّن</span>
          </div>
        </div>
      </section>

      <div className={styles.divider} />

      {/* WHY */}
      <section className={styles.section}>
        <p className={styles.tag}>لماذا بداية إكس؟</p>
        <h2 className={styles.h2}>الإرادة وحدها لا تكفي</h2>
        <p className={styles.lead}>
          كثير من الأشخاص يحاولون التخلص مراراً وتكراراً، لكن سرعان ما يقعون في الانتكاسة.
          نحن نؤمن أن التغيير الحقيقي يبدأ بفهم الأسباب الجذرية واتباع خطة واضحة.
        </p>
        <div className={styles.grid}>
          {[
            { icon: '🔍', title: 'تشخيص دقيق', desc: 'نحدد مستوى الإدمان والأسباب الحقيقية وراءه قبل أي خطوة علاجية.' },
            { icon: '🗺️', title: 'خطة واضحة', desc: 'منهجية مبنية على علم النفس السلوكي وتجارب آلاف المتعافين.' },
            { icon: '🛡️', title: 'مرافقة احترافية', desc: 'لست وحدك في هذا الطريق. نرافقك خطوة بخطوة حتى تستعيد حياتك.' },
            { icon: '⚡', title: 'نتائج حقيقية', desc: 'برنامج يقيس التقدم بأدوات ملموسة لا بوعود فارغة.' },
          ].map((card) => (
            <div key={card.title} className={styles.card}>
              <div className={styles.cardIcon}>{card.icon}</div>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDesc}>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className={styles.divider} />

      {/* DIAGNOSTIC CTA */}
      <section className={styles.diagSection}>
        <p className={styles.tag}>التشخيص المجاني</p>
        <h2 className={styles.h2}>اعرف مستواك الآن</h2>
        <p className={styles.lead}>
          أجب عن 5 أسئلة قصيرة للحصول على تقييم أولي لمستوى إدمانك ثم نحدد الخطوة التالية المناسبة لك.
        </p>
        <Link href="/diagnostic">
          <button className={styles.btnPrimary}>← ابدأ التشخيص الآن — مجاني</button>
        </Link>
        <p className={styles.micro}>لا يتطلب إنشاء حساب · لا بريد إلكتروني · نتيجة فورية</p>
      </section>

      <div className={styles.divider} />

      {/* CAMPUS TEASER */}
      <section className={styles.section} style={{ textAlign: 'center' }}>
        <p className={styles.tag}>المعسكر المكثف</p>
        <h2 className={styles.h2}>30 يوماً تغيّر كل شيء</h2>
        <p className={styles.lead} style={{ margin: '0 auto 36px' }}>
          معسكر بداية إكس المكثف برنامج عملي لمساعدة المشاركين على التخلص من الإدمان وبناء الانضباط
          واستعادة السيطرة على حياتهم.
        </p>
        <Link href="/campus">
          <button className={styles.btnPrimary}>اكتشف المعسكر المكثف ←</button>
        </Link>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerLogo}>بداية<span>X</span></div>
        <p className={styles.footerText}>© 2025 بداية إكس · منصة التعافي المتخصصة</p>
      </footer>
    </>
  )
}
