'use client';

export default function PemerintahanPage() {
  const leaders = [
    {
      name: 'Natalis Tabuni, S.Sos',
      position: 'Bupati Intan Jaya',
      period: '2024 - 2029',
    },
    {
      name: 'Apotnalogolik Lokobal, S.Pd',
      position: 'Wakil Bupati Intan Jaya',
      period: '2024 - 2029',
    },
  ];

  const skpd = [
    'Sekretariat Daerah',
    'Sekretariat DPRD',
    'Inspektorat',
    'Dinas Pendidikan dan Kebudayaan',
    'Dinas Kesehatan',
    'Dinas Pekerjaan Umum dan Penataan Ruang',
    'Dinas Sosial',
    'Dinas Perhubungan',
    'Dinas Kependudukan dan Pencatatan Sipil',
    'Dinas Pemberdayaan Masyarakat dan Kampung',
    'Dinas Lingkungan Hidup',
    'Dinas Pertanian dan Peternakan',
    'Badan Perencanaan Pembangunan Daerah',
    'Badan Pengelolaan Keuangan dan Aset Daerah',
    'Badan Kepegawaian dan Pengembangan SDM',
  ];

  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Pemerintahan</h1>
          <p>Struktur dan Organisasi Pemerintah Kabupaten Intan Jaya</p>
        </div>
      </section>

      {/* Kepala Daerah */}
      <section id="kepala-daerah" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Bupati & Wakil Bupati</h2>
            <p className="section-subtitle">Pimpinan Pemerintah Kabupaten Intan Jaya</p>
          </div>

          <div className="leaders-grid">
            {leaders.map((leader, index) => (
              <div key={index} className="leader-card">
                <div className="leader-photo">
                  <svg width="120" height="120" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                    <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z" />
                  </svg>
                </div>
                <div className="leader-info">
                  <h3>{leader.name}</h3>
                  <p className="leader-position">{leader.position}</p>
                  <p className="leader-period">Masa Jabatan: {leader.period}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Struktur Organisasi */}
      <section id="struktur" className="section section-gray">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Struktur Organisasi</h2>
            <p className="section-subtitle">Bagan organisasi Pemerintah Kabupaten Intan Jaya</p>
          </div>

          <div className="struktur-diagram">
            <div className="struktur-box struktur-top">
              <strong>BUPATI</strong>
              <small>Kepala Daerah</small>
            </div>
            <div className="struktur-line-down"></div>
            <div className="struktur-box struktur-wakil">
              <strong>WAKIL BUPATI</strong>
              <small>Wakil Kepala Daerah</small>
            </div>
            <div className="struktur-line-down"></div>
            <div className="struktur-grid">
              <div className="struktur-box">
                <strong>SEKRETARIAT DAERAH</strong>
                <small>Koordinasi Pemerintahan</small>
              </div>
              <div className="struktur-box">
                <strong>DPRD</strong>
                <small>Legislatif Daerah</small>
              </div>
              <div className="struktur-box">
                <strong>INSPEKTORAT</strong>
                <small>Pengawasan Internal</small>
              </div>
            </div>
            <div className="struktur-line-down"></div>
            <div className="struktur-info">
              <p>Dinas-Dinas Teknis dan Badan</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKPD */}
      <section id="skpd" className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Satuan Kerja Perangkat Daerah (SKPD)</h2>
            <p className="section-subtitle">Dinas dan Badan di lingkungan Pemerintah Kabupaten Intan Jaya</p>
          </div>

          <div className="skpd-grid">
            {skpd.map((item, index) => (
              <div key={index} className="skpd-card">
                <div className="skpd-number">{index + 1}</div>
                <div className="skpd-name">{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        .page-header {
          background: linear-gradient(135deg, var(--color-secondary) 0%, var(--color-secondary-dark) 100%);
          color: var(--color-white);
          padding: 4rem 0 3rem;
          text-align: center;
        }

        .page-header h1 {
          color: var(--color-white);
          margin-bottom: 1rem;
        }

        .page-header p {
          font-size: 1.125rem;
          color: rgba(255, 255, 255, 0.9);
        }

        .leaders-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 3rem;
          max-width: 900px;
          margin: 0 auto;
        }

        .leader-card {
          background-color: var(--color-white);
          border-radius: var(--radius-xl);
          padding: 3rem 2rem;
          text-align: center;
          box-shadow: var(--shadow-lg);
          border-top: 4px solid var(--color-primary);
        }

        .leader-photo {
          width: 160px;
          height: 160px;
          margin: 0 auto 2rem;
          background: linear-gradient(135deg, var(--color-gray-200), var(--color-gray-300));
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-gray-500);
          box-shadow: var(--shadow-base);
        }

        .leader-info h3 {
          color: var(--color-gray-900);
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .leader-position {
          color: var(--color-primary);
          font-size: 1.125rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
        }

        .leader-period {
          color: var(--color-gray-600);
          font-size: 0.9375rem;
        }

        .struktur-diagram {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem;
          background-color: var(--color-white);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-base);
        }

        .struktur-box {
          background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
          color: var(--color-white);
          padding: 1.5rem 2rem;
          border-radius: var(--radius-lg);
          text-align: center;
          box-shadow: var(--shadow-md);
        }

        .struktur-box strong {
          display: block;
          font-size: 1.125rem;
          margin-bottom: 0.25rem;
        }

        .struktur-box small {
          font-size: 0.875rem;
          opacity: 0.9;
        }

        .struktur-top {
          max-width: 300px;
          margin: 0 auto;
        }

        .struktur-wakil {
          max-width: 300px;
          margin: 0 auto;
          background: linear-gradient(135deg, var(--color-secondary), var(--color-secondary-dark));
        }

        .struktur-line-down {
          width: 2px;
          height: 40px;
          background-color: var(--color-gray-400);
          margin: 0 auto;
        }

        .struktur-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-top: 0;
        }

        .struktur-info {
          margin-top: 2rem;
          padding: 1.5rem;
          background-color: var(--color-gray-50);
          border-radius: var(--radius-base);
          text-align: center;
          color: var(--color-gray-700);
          font-weight: 500;
        }

        .skpd-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .skpd-card {
          background-color: var(--color-white);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
          box-shadow: var(--shadow-base);
          transition: var(--transition-base);
          border-left: 4px solid var(--color-primary);
        }

        .skpd-card:hover {
          transform: translateX(4px);
          box-shadow: var(--shadow-md);
        }

        .skpd-number {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
          color: var(--color-white);
          border-radius: var(--radius-base);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.25rem;
        }

        .skpd-name {
          font-weight: 600;
          color: var(--color-gray-800);
          line-height: 1.4;
        }

        @media (max-width: 768px) {
          .leaders-grid {
            grid-template-columns: 1fr;
          }

          .struktur-grid {
            grid-template-columns: 1fr;
          }

          .skpd-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
