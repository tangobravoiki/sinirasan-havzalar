import Link from 'next/link'

export default function Home() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 2rem' }}>
      <div style={{ borderLeft: '4px solid #3b82f6', paddingLeft: '1.5rem', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>SINIRAŞAN HAVZALAR EĞİTİM PORTALİ&apos;NA HOŞ GELDİNİZ</h1>
        <p style={{ color: '#9ca3af' }}>Sınıraşan Sular Eğitim ve Karar Destek Portalı — APA (2020)</p>
      </div>

      <p style={{ lineHeight: '1.8', marginBottom: '1.5rem', color: '#d1d5db' }}>
        Sınıraşan sular, birden fazla devletin siyasi sınırlarını aşan nehir havzaları, göller ve yeraltı su sistemleri
        olarak küresel su güvenliğinin en kritik omurgasını oluşturmaktadır. Dünya nüfusunun yaklaşık %40&apos;ı,
        küresel ölçekte 260&apos;ın üzerinde uluslararası nehir havzasında yaşamaktadır (McCaffrey, 2019).
      </p>

      <p style={{ lineHeight: '1.8', marginBottom: '2rem', color: '#d1d5db' }}>
        Misyonumuz; karar vericiler, akademisyenler ve su profesyonelleri için AB Su Çerçeve Direktifi,
        1997 BM Su Yolları Sözleşmesi ve SDG 6.5.2 göstergeleri gibi uluslararası normatif metinleri,
        güncel hidro-politik teorilerle sentezleyerek sunmaktır.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        {[{ href: '/haberler', title: 'HABERLER', desc: 'Güncel hidropolitik gelişmeler ve havza haberleri' },
          { href: '/analiz', title: 'ANALİZ', desc: 'Akademik sentez ve hidro-hegemonya teorileri' },
          { href: '/havza-parametreleri', title: 'HAVZA PARAMETRELERİ', desc: 'Fırat-Dicle, Nil, Mekong havza göstergeleri' }
        ].map(item => (
          <Link key={item.href} href={item.href} style={{ display: 'block', background: '#0d1a2e', border: '1px solid #1e3a5f', borderRadius: '8px', padding: '1.5rem', transition: 'border-color 0.2s' }}>
            <h3 style={{ fontWeight: 'bold', color: '#60a5fa', marginBottom: '0.5rem' }}>{item.title}</h3>
            <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>{item.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}