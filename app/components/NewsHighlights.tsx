'use client';

export default function NewsHighlights() {
  const news = [
    {
      title: 'Bupati Intan Jaya Resmikan Gedung Baru RSUD',
      excerpt: 'Pemerintah Kabupaten Intan Jaya meresmikan gedung baru Rumah Sakit Umum Daerah untuk meningkatkan pelayanan kesehatan masyarakat.',
      date: '5 Desember 2024',
      category: 'Kesehatan',
      image: 'hospital',
    },
    {
      title: 'Program Beasiswa Untuk Pelajar Berprestasi',
      excerpt: 'Pemkab Intan Jaya meluncurkan program beasiswa penuh bagi pelajar berprestasi untuk melanjutkan pendidikan ke jenjang yang lebih tinggi.',
      date: '3 Desember 2024',
      category: 'Pendidikan',
      image: 'education',
    },
    {
      title: 'Pembangunan Jalan Trans Papua Tahap 3',
      excerpt: 'Pembangunan infrastruktur jalan Trans Papua di wilayah Intan Jaya memasuki tahap ketiga dengan target penyelesaian akhir tahun.',
      date: '1 Desember 2024',
      category: 'Infrastruktur',
      image: 'infrastructure',
    },
  ];

  return (
    <section className="section section-gray">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Berita Terkini</h2>
          <p className="section-subtitle">
            Informasi terbaru seputar kegiatan dan program Pemerintah Kabupaten Intan Jaya
          </p>
        </div>

        <div className="news-grid">
          {news.map((item, index) => (
            <article key={index} className="news-card">
              <div className="news-image">
                <div className={`news-placeholder news-${item.image}`}>
                  <svg width="64" height="64" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8.5 11.5a.5.5 0 0 1-1 0V7.707L6.354 8.854a.5.5 0 1 1-.708-.708l2-2a.5.5 0 0 1 .708 0l2 2a.5.5 0 0 1-.708.708L8.5 7.707V11.5z" />
                    <path d="M14 14V4.5L9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2zM9.5 3A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h5.5v2z" />
                  </svg>
                </div>
                <div className="news-category">{item.category}</div>
              </div>
              <div className="news-content">
                <div className="news-date">
                  <svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z" />
                  </svg>
                  {item.date}
                </div>
                <h3 className="news-title">{item.title}</h3>
                <p className="news-excerpt">{item.excerpt}</p>
                <a
                  href="https://berita.intanjayakab.go.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-link"
                >
                  Baca Selengkapnya
                  <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="news-cta">
          <a
            href="https://berita.intanjayakab.go.id"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
              <path d="M0 2.5A1.5 1.5 0 0 1 1.5 1h11A1.5 1.5 0 0 1 14 2.5v10.528c0 .3-.05.654-.238.972h.738a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 1 1 0v9a1.5 1.5 0 0 1-1.5 1.5H1.497A1.497 1.497 0 0 1 0 13.5v-11zM12 14c.37 0 .654-.211.853-.441.092-.106.147-.279.147-.531V2.5a.5.5 0 0 0-.5-.5h-11a.5.5 0 0 0-.5.5v11c0 .278.223.5.497.5H12z" />
              <path d="M2 3h10v2H2V3zm0 3h4v3H2V6zm0 4h4v1H2v-1zm0 2h4v1H2v-1zm5-6h2v1H7V6zm3 0h2v1h-2V6zM7 8h2v1H7V8zm3 0h2v1h-2V8zm-3 2h2v1H7v-1zm3 0h2v1h-2v-1zm-3 2h2v1H7v-1zm3 0h2v1h-2v-1z" />
            </svg>
            Kunjungi Portal Berita
          </a>
        </div>
      </div>

      <style jsx>{`
        .news-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2rem;
        }

        .news-card {
          background-color: var(--color-white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-base);
          transition: var(--transition-base);
          display: flex;
          flex-direction: column;
        }

        .news-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
        }

        .news-image {
          position: relative;
          height: 200px;
          overflow: hidden;
        }

        .news-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: rgba(255, 255, 255, 0.8);
        }

        .news-hospital {
          background: linear-gradient(135deg, #059669 0%, #047857 100%);
        }

        .news-education {
          background: linear-gradient(135deg, #1e40af 0%, #1e3a8a 100%);
        }

        .news-infrastructure {
          background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%);
        }

        .news-category {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background-color: var(--color-accent);
          color: var(--color-white);
          padding: 0.375rem 0.875rem;
          border-radius: var(--radius-base);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.025em;
        }

        .news-content {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          flex: 1;
        }

        .news-date {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: var(--color-gray-500);
        }

        .news-title {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--color-gray-900);
          line-height: 1.3;
          margin: 0;
        }

        .news-excerpt {
          color: var(--color-gray-600);
          font-size: 0.9375rem;
          line-height: 1.6;
          margin: 0;
          flex: 1;
        }

        .news-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-primary);
          font-weight: 600;
          font-size: 0.9375rem;
          transition: var(--transition-base);
          align-self: flex-start;
        }

        .news-link:hover {
          gap: 0.75rem;
        }

        .news-cta {
          margin-top: 3rem;
          text-align: center;
        }

        @media (max-width: 768px) {
          .news-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .news-image {
            height: 180px;
          }
        }
      `}</style>
    </section>
  );
}
