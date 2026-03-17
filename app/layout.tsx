import type { Metadata } from 'next'
import './globals.css'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'SINIRAŞAN HAVZALAR',
  description: 'Sınıraşan Sular Eğitim ve Karar Destek Portalı',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body style={{ background: '#0a0f1e', color: '#fff', minHeight: '100vh' }}>
        <nav style={{ background: '#0d1a2e', padding: '1rem 2rem', display: 'flex', alignItems: 'center', gap: '2rem', borderBottom: '1px solid #1e3a5f' }}>
          <Link href="/" style={{ fontWeight: 'bold', fontSize: '1.1rem', color: '#3b82f6' }}>SINIRAŞAN HAVZALAR</Link>
          <Link href="/">ANA SAYFA</Link>
          <Link href="/haberler">HABERLER</Link>
          <Link href="/analiz">ANALİZ</Link>
          <Link href="/havza-parametreleri">HAVZA PARAMETRELERİ</Link>
        </nav>
        <main>{children}</main>
        <footer style={{ textAlign: 'center', padding: '2rem', borderTop: '1px solid #1e3a5f', color: '#6b7280', marginTop: '4rem' }}>
          © 2026 SINIRAŞAN HAVZALAR KDS — APA (2020)
        </footer>
      </body>
    </html>
  )
}