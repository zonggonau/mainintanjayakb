'use client';

import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import NewsHighlights from './components/NewsHighlights';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <NewsHighlights />

      {/* Quick Links Section */}
      <section className="section section-primary">
        <div className="container">
          <div className="quick-links-grid">
            <div className="quick-link-card">
              <div className="quick-link-icon">
                <svg width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4zm-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10c-2.29 0-3.516.68-4.168 1.332-.678.678-.83 1.418-.832 1.664h10z" />
                </svg>
              </div>
              <h3>Profil Kabupaten</h3>
              <p>Informasi lengkap tentang sejarah, visi misi, dan demografi Kabupaten Intan Jaya</p>
              <Link href="/profil" className="quick-link-btn">
                Selengkapnya →
              </Link>
            </div>

            <div className="quick-link-card">
              <div className="quick-link-icon">
                <svg width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M3 2.5a2.5 2.5 0 0 1 5 0 2.5 2.5 0 0 1 5 0v.006c0 .07 0 .27-.038.494H15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1v7.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 1 14.5V7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h2.038A2.968 2.968 0 0 1 3 2.506V2.5zm1.068.5H7v-.5a1.5 1.5 0 1 0-3 0c0 .085.002.274.045.43a.522.522 0 0 0 .023.07zM9 3h2.932a.56.56 0 0 0 .023-.07c.043-.156.045-.345.045-.43a1.5 1.5 0 0 0-3 0V3zM1 4v2h6V4H1zm8 0v2h6V4H9zm5 3H9v8h4.5a.5.5 0 0 0 .5-.5V7zm-7 8V7H2v7.5a.5.5 0 0 0 .5.5H7z" />
                </svg>
              </div>
              <h3>Struktur Pemerintahan</h3>
              <p>Informasi tentang Bupati, Wakil Bupati, dan struktur organisasi pemerintahan</p>
              <Link href="/pemerintahan" className="quick-link-btn">
                Selengkapnya →
              </Link>
            </div>

            <div className="quick-link-card">
              <div className="quick-link-icon">
                <svg width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z" />
                  <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1h12z" />
                </svg>
              </div>
              <h3>Galeri Foto & Video</h3>
              <p>Dokumentasi kegiatan dan momen penting Pemerintah Kabupaten Intan Jaya</p>
              <Link href="/galeri" className="quick-link-btn">
                Selengkapnya →
              </Link>
            </div>

            <div className="quick-link-card">
              <div className="quick-link-icon">
                <svg width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328z" />
                </svg>
              </div>
              <h3>Hubungi Kami</h3>
              <p>Alamat kantor, nomor telepon, email, dan informasi kontak pemerintah daerah</p>
              <Link href="/kontak" className="quick-link-btn">
                Selengkapnya →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .quick-links-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 2rem;
        }

        .quick-link-card {
          background-color: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: var(--radius-lg);
          padding: 2rem;
          text-align: center;
          transition: var(--transition-base);
        }

        .quick-link-card:hover {
          background-color: rgba(255, 255, 255, 0.15);
          transform: translateY(-4px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .quick-link-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: rgba(255, 255, 255, 0.2);
          border-radius: var(--radius-lg);
          color: var(--color-white);
        }

        .quick-link-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--color-white);
          margin-bottom: 0.75rem;
        }

        .quick-link-card p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.9375rem;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .quick-link-btn {
          display: inline-block;
          color: var(--color-white);
          font-weight: 600;
          font-size: 0.9375rem;
          padding: 0.625rem 1.5rem;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-radius: var(--radius-base);
          transition: var(--transition-base);
        }

        .quick-link-btn:hover {
          background-color: var(--color-white);
          color: var(--color-primary);
          border-color: var(--color-white);
        }

        @media (max-width: 768px) {
          .quick-links-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
      `}</style>
    </>
  );
}
