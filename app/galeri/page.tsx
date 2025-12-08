'use client';

export default function GaleriPage() {
    const photos = [
        { title: 'Gedung Kantor Bupati', category: 'Infrastruktur' },
        { title: 'Kegiatan Upacara HUT RI', category: 'Acara' },
        { title: 'Pembangunan Jalan', category: 'Infrastruktur' },
        { title: 'Pelayanan Kesehatan', category: 'Kesehatan' },
        { title: 'Kegiatan Pendidikan', category: 'Pendidikan' },
        { title: 'Festival Budaya', category: 'Budaya' },
        { title: 'Pembangunan Sekolah', category: 'Pendidikan' },
        { title: 'Kegiatan Olahraga', category: 'Olahraga' },
    ];

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1>Galeri Foto & Video</h1>
                    <p>Dokumentasi kegiatan Pemerintah Kabupaten Intan Jaya</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="gallery-filter">
                        <button className="filter-btn active">Semua</button>
                        <button className="filter-btn">Infrastruktur</button>
                        <button className="filter-btn">Acara</button>
                        <button className="filter-btn">Pendidikan</button>
                        <button className="filter-btn">Kesehatan</button>
                    </div>

                    <div className="gallery-grid">
                        {photos.map((photo, index) => (
                            <div key={index} className="gallery-item">
                                <div className="gallery-image">
                                    <svg width="80" height="80" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                                        <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1h12z" />
                                    </svg>
                                </div>
                                <div className="gallery-overlay">
                                    <h3>{photo.title}</h3>
                                    <span className="gallery-category">{photo.category}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <style jsx>{`
        .page-header {
          background: linear-gradient(135deg, #d97706 0%, #92400e 100%);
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

        .gallery-filter {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: 3rem;
        }

        .filter-btn {
          padding: 0.75rem 1.5rem;
          border: 2px solid var(--color-gray-300);
          background-color: var(--color-white);
          color: var(--color-gray-700);
          border-radius: var(--radius-base);
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-base);
        }

        .filter-btn:hover,
        .filter-btn.active {
          background-color: var(--color-primary);
          color: var(--color-white);
          border-color: var(--color-primary);
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 2rem;
        }

        .gallery-item {
          position: relative;
          aspect-ratio: 4/3;
          border-radius: var(--radius-lg);
          overflow: hidden;
          cursor: pointer;
          box-shadow: var(--shadow-base);
          transition: var(--transition-base);
        }

        .gallery-item:hover {
          transform: scale(1.05);
          box-shadow: var(--shadow-xl);
        }

        .gallery-image {
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, var(--color-gray-200), var(--color-gray-300));
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-gray-500);
        }

        .gallery-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
          color: var(--color-white);
          padding: 2rem 1.5rem 1.5rem;
          transform: translateY(100%);
          transition: var(--transition-base);
        }

        .gallery-item:hover .gallery-overlay {
          transform: translateY(0);
        }

        .gallery-overlay h3 {
          color: var(--color-white);
          font-size: 1.125rem;
          margin-bottom: 0.5rem;
        }

        .gallery-category {
          display: inline-block;
          background-color: var(--color-accent);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-base);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
        }

        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
            gap: 1.5rem;
          }

          .filter-btn {
            padding: 0.625rem 1.25rem;
            font-size: 0.875rem;
          }
        }
      `}</style>
        </>
    );
}
