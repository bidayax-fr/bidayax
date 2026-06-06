import type { Metadata } from 'next'
import { Cairo, Tajawal } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'

const cairo = Cairo({
  subsets: ['arabic'],
  weight: ['300', '400', '600', '700', '900'],
  variable: '--font-cairo',
})

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['300', '400', '700', '900'],
  variable: '--font-tajawal',
})

export const metadata: Metadata = {
  title: 'بداية إكس | منصة التعافي المتخصصة',
  description: 'بداية إكس منصة متخصصة في مساعدة الأشخاص على التخلص من إدمان العادة السرية والإباحية من خلال منهجية واضحة، تشخيص دقيق ومرافقة احترافية.',
  keywords: 'التعافي، إدمان، بداية إكس، علاج، صحة نفسية',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${cairo.variable} ${tajawal.variable}`}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
