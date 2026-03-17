export default function HaberlerPage() {
  const haberler = [
    { tarih: '2025-01-15', baslik: 'Fırat-Dicle Havzasında Su Anlaşmazlığı Tırmanıyor', ozet: 'Türkiye, Suriye ve Irak arasında Fırat Nehri su payı konusunda yüksek düzeyli müzakereler devam ediyor.' },
    { tarih: '2025-01-10', baslik: 'BM Su Sözleşmesi Onay Süreci Hızlanıyor', ozet: '1997 BM Su Yolları Sözleşmesi’ne yeni imzalayan devletler katıldı, uluslararası su hukukunun etkinliği artıyor.' },
    { tarih: '2025-01-05', baslik: 'Nil Havzası İşbirliği Girişimi: Yeni Çerçeve', ozet: 'Mısır, Sudan ve Etiyopya arasında GERD barajı dolayısıyla yürütülen müzakereler kritik aşamaya geldi.' },
    { tarih: '2024-12-20', baslik: 'Mekong Komitesi İklim Raporu Yayımladı', ozet: 'Mekong Nehri Komisyonu’nun 2024 yılı raporu, iklim değişikliğinin alt havza ülkeleri üzerindeki asimetrik etkilerini belgeledi.' },
  ]

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 2rem' }}>
      <div style={{ borderLeft: '4px solid #3b82f6', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>HABERLER</h1>
        <p style={{ color: '#9ca3af' }}>Güncel hidropolitik gelişmeler ve havza haberleri</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {haberler.map((haber, i) => (
          <div key={i} style={{ background: '#0d1a2e', border: '1px solid #1e3a5f', borderRadius: '8px', padding: '1.5rem' }}>
            <div style={{ fontSize: '0.8rem', color: '#6b7280', marginBottom: '0.5rem' }}>{haber.tarih}</div>
            <h2 style={{ fontWeight: 'bold', color: '#e5e7eb', marginBottom: '0.5rem' }}>{haber.baslik}</h2>
            <p style={{ color: '#9ca3af', lineHeight: '1.6' }}>{haber.ozet}</p>
          </div>
        ))}
      </div>
    </div>
  )
}