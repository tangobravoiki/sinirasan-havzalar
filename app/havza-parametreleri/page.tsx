export default function HavzaParametreleriPage() {
  const havzalar = [
    {
      isim: 'Fırat-Dicle Havzası',
      ulkeler: 'Türkiye, Suriye, Irak, İran',
      alan: '765,831 km²',
      nufus: '~30 milyon',
      anlasmalar: 'OSP-1987, Protokol-1989',
      risk: 'Yüksek'
    },
    {
      isim: 'Nil Havzası',
      ulkeler: '11 ülke (Mısır, Sudan, Etiyopya dahil)',
      alan: '3,349,000 km²',
      nufus: '~500 milyon',
      anlasmalar: 'NBI-1999, CFA-2010',
      risk: 'Kritik'
    },
    {
      isim: 'Mekong Havzası',
      ulkeler: 'Çin, Myanmar, Laos, Tayland, Kamboçya, Vietnam',
      alan: '795,000 km²',
      nufus: '~70 milyon',
      anlasmalar: 'MRC-1995',
      risk: 'Orta-Yüksek'
    },
  ]

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 2rem' }}>
      <div style={{ borderLeft: '4px solid #3b82f6', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>HAVZA PARAMETRELERİ</h1>
        <p style={{ color: '#9ca3af' }}>Temel havza göstergeleri ve kıyaslama tablosu</p>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#0d1a2e', borderBottom: '2px solid #1e3a5f' }}>
              {['Havza', 'Ülkeler', 'Alan', 'Nüfus', 'Antlaşmalar', 'Risk'].map(h => (
                <th key={h} style={{ padding: '0.75rem', textAlign: 'left', color: '#60a5fa', fontSize: '0.85rem' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {havzalar.map((h, i) => (
              <tr key={i} style={{ borderBottom: '1px solid #1e3a5f', background: i % 2 === 0 ? '#0d1a2e' : 'transparent' }}>
                <td style={{ padding: '0.75rem', fontWeight: 'bold', color: '#e5e7eb' }}>{h.isim}</td>
                <td style={{ padding: '0.75rem', color: '#9ca3af', fontSize: '0.85rem' }}>{h.ulkeler}</td>
                <td style={{ padding: '0.75rem', color: '#9ca3af' }}>{h.alan}</td>
                <td style={{ padding: '0.75rem', color: '#9ca3af' }}>{h.nufus}</td>
                <td style={{ padding: '0.75rem', color: '#9ca3af', fontSize: '0.85rem' }}>{h.anlasmalar}</td>
                <td style={{ padding: '0.75rem', color: h.risk === 'Kritik' ? '#ef4444' : h.risk === 'Yüksek' ? '#f59e0b' : '#10b981' }}>{h.risk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}