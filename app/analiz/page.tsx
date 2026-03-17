export default function AnalizPage() {
  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 2rem' }}>
      <div style={{ borderLeft: '4px solid #3b82f6', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>ANALİZ</h1>
        <p style={{ color: '#9ca3af' }}>Hidro-hegemonya teorileri ve akademik sentez</p>
      </div>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#60a5fa', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 'bold' }}>1. Hidro-Hegemonya Teorisi</h2>
        <p style={{ lineHeight: '1.8', color: '#d1d5db' }}>
          Zeitoun ve Warner (2006) tarafından geliştirilen hidro-hegemonya çerçevesi, sınıraşan su sistemlerinde
          güç asimetrisini analiz eder. Bu çerçeve; fiziksel kontrol, ekonomik güç, sosyal meruiyet ve
          müzakere kapasitesi olmak üzüre dört boyutu kapsamaktadır.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#60a5fa', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 'bold' }}>2. Fayda Paylaşımı Modeli</h2>
        <p style={{ lineHeight: '1.8', color: '#d1d5db' }}>
          Sifatanul-Islam ve Sultana (2020), fayda paylaşımı modelinin sıfır-toplamdan pozitif-toplam oyuna
          geçişi mümkün kıldığını ortaya koymaktadır. Su hacmi yerine ekonomik, ekolojik ve sosyal
          faydaların paylaşımı, çok taraflı kazanım sağlar.
        </p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2 style={{ color: '#60a5fa', marginBottom: '1rem', fontSize: '1.2rem', fontWeight: 'bold' }}>3. İklim Değişikliği Etkisi</h2>
        <p style={{ lineHeight: '1.8', color: '#d1d5db' }}>
          IPCC AR6 (2021) projeksiyonlarına göre, hidrolojik değişkenlik artışı mevcut antlaşma çerçevelerini
          zorlamaktadır. Uyarlanabilir yönetişim modelleri ve dinamik tahsis mekanizmaları bu
          uyumsuzlukları gidermek için önerilmektedir.
        </p>
      </section>

      <div style={{ background: '#0d1a2e', border: '1px solid #1e3a5f', borderRadius: '8px', padding: '1.5rem' }}>
        <h3 style={{ color: '#60a5fa', marginBottom: '0.5rem' }}>Kaynaklar</h3>
        <ul style={{ color: '#9ca3af', listStyle: 'none', padding: 0 }}>
          <li>Zeitoun, M., &amp; Warner, J. (2006). Hydro-hegemony. <em>Water Policy</em>, 8(5), 435–460.</li>
          <li>IPCC. (2021). <em>AR6 Climate Change: Impacts, Adaptation and Vulnerability</em>. Cambridge University Press.</li>
        </ul>
      </div>
    </div>
  )
}