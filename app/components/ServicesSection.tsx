'use client';

import Link from 'next/link';

export default function ServicesSection() {
    const services = [
        {
            title: 'Layanan Administrasi',
            description: 'Pelayanan administrasi kependudukan, KTP, KK, dan dokumen resmi lainnya.',
            icon: (
                <svg width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M14 4.5V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.5L14 4.5zm-3 0A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4.5h-2z" />
                </svg>
            ),
            link: '/layanan#administrasi',
        },
        {
            title: 'Perizinan Online',
            description: 'Permohonan izin usaha, IMB, dan berbagai perizinan lainnya secara online.',
            icon: (
                <svg width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z" />
                </svg>
            ),
            link: '/layanan#perizinan',
        },
        {
            title: 'Pengaduan Masyarakat',
            description: 'Sampaikan aspirasi, keluhan, atau laporan Anda kepada pemerintah daerah.',
            icon: (
                <svg width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zM8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4zm.002 6a1 1 0 1 0 0 2 1 1 0 0 0 0-2z" />
                </svg>
            ),
            link: '/layanan#pengaduan',
        },
        {
            title: 'Informasi Publik',
            description: 'Akses informasi dan data publik sesuai dengan keterbukaan informasi.',
            icon: (
                <svg width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                    <path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533L8.93 6.588zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
                </svg>
            ),
            link: '/layanan#informasi',
        },
        {
            title: 'E-Procurement',
            description: 'Sistem pengadaan barang dan jasa pemerintah secara elektronik.',
            icon: (
                <svg width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
                </svg>
            ),
            link: '/layanan#procurement',
        },
        {
            title: 'Data & Statistik',
            description: 'Data statistik dan informasi kependudukan Kabupaten Intan Jaya.',
            icon: (
                <svg width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M4 11H2v3h2v-3zm5-4H7v7h2V7zm5-5v12h-2V2h2zm-2-1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1h-2zM6 7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7zm-5 4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-3z" />
                </svg>
            ),
            link: '/layanan#data',
        },
    ];

    return (
        <section className="section">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Layanan Publik</h2>
                    <p className="section-subtitle">
                        Berbagai layanan yang tersedia untuk memudahkan masyarakat dalam mengakses
                        pelayanan pemerintah secara cepat dan efisien
                    </p>
                </div>

                <div className="services-grid">
                    {services.map((service, index) => (
                        <Link href={service.link} key={index} className="service-card">
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                            <div className="service-arrow">
                                <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                                    <path fillRule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z" />
                                </svg>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="services-cta">
                    <Link href="/layanan" className="btn btn-primary">
                        Lihat Semua Layanan
                    </Link>
                </div>
            </div>

            <style jsx>{`
        .services-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .service-card {
          position: relative;
          background-color: var(--color-white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          box-shadow: var(--shadow-base);
          transition: var(--transition-base);
          display: flex;
          flex-direction: column;
          gap: 1rem;
          overflow: hidden;
        }

        .service-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 0;
          background: linear-gradient(to bottom, var(--color-primary), var(--color-accent));
          transition: var(--transition-base);
        }

        .service-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateY(-4px);
        }

        .service-card:hover::before {
          height: 100%;
        }

        .service-card:hover .service-arrow {
          transform: translateX(4px);
        }

        .service-icon {
          width: 64px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
          color: var(--color-white);
          border-radius: var(--radius-md);
          flex-shrink: 0;
        }

        .service-title {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--color-gray-900);
          margin: 0;
        }

        .service-description {
          color: var(--color-gray-600);
          font-size: 0.9375rem;
          line-height: 1.6;
          margin: 0;
          flex: 1;
        }

        .service-arrow {
          color: var(--color-primary);
          transition: var(--transition-base);
          align-self: flex-start;
        }

        .services-cta {
          margin-top: 3rem;
          text-align: center;
        }

        @media (max-width: 768px) {
          .services-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .service-card {
            padding: 1.5rem;
          }
        }
      `}</style>
        </section>
    );
}
