'use client';

import { useState } from 'react';

export default function KontakPage() {
    const [formData, setFormData] = useState({
        nama: '',
        email: '',
        subjek: '',
        pesan: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Pesan berhasil dikirim! (Demo)');
        setFormData({ nama: '', email: '', subjek: '', pesan: '' });
    };

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1>Hubungi Kami</h1>
                    <p>Informasi kontak dan lokasi kantor Pemerintah Kabupaten Intan Jaya</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className="kontak-grid">
                        {/* Contact Info */}
                        <div className="kontak-info">
                            <h2>Informasi Kontak</h2>

                            <div className="info-item">
                                <div className="info-icon">
                                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
                                    </svg>
                                </div>
                                <div className="info-content">
                                    <h3>Alamat</h3>
                                    <p>Jalan Pemuda No. 1<br />Sugapa, Kabupaten Intan Jaya<br />Papua Tengah 98771, Indonesia</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.568 17.568 0 0 0 4.168 6.608 17.569 17.569 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.678.678 0 0 0-.58-.122l-2.19.547a1.745 1.745 0 0 1-1.657-.459L5.482 8.062a1.745 1.745 0 0 1-.46-1.657l.548-2.19a.678.678 0 0 0-.122-.58L3.654 1.328z" />
                                    </svg>
                                </div>
                                <div className="info-content">
                                    <h3>Telepon</h3>
                                    <p>
                                        (0651) 123-4567<br />
                                        Fax: (0651) 123-4568
                                    </p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2zm13 2.383-4.708 2.825L15 11.105V5.383zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741zM1 11.105l4.708-2.897L1 5.383v5.722z" />
                                    </svg>
                                </div>
                                <div className="info-content">
                                    <h3>Email</h3>
                                    <p>
                                        info@intanjayakab.go.id<br />
                                        humas@intanjayakab.go.id
                                    </p>
                                </div>
                            </div>

                            <div className="info-item">
                                <div className="info-icon">
                                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z" />
                                        <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z" />
                                    </svg>
                                </div>
                                <div className="info-content">
                                    <h3>Jam Kerja</h3>
                                    <p>
                                        Senin - Kamis: 08:00 - 16:00<br />
                                        Jumat: 08:00 - 16:30<br />
                                        Sabtu - Minggu: Tutup
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="kontak-form-container">
                            <h2>Kirim Pesan</h2>
                            <form onSubmit={handleSubmit} className="kontak-form">
                                <div className="form-group">
                                    <label htmlFor="nama">Nama Lengkap *</label>
                                    <input
                                        type="text"
                                        id="nama"
                                        value={formData.nama}
                                        onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                                        required
                                        placeholder="Nama Anda"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                        placeholder="nama@email.com"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subjek">Subjek *</label>
                                    <input
                                        type="text"
                                        id="subjek"
                                        value={formData.subjek}
                                        onChange={(e) => setFormData({ ...formData, subjek: e.target.value })}
                                        required
                                        placeholder="Subjek pesan"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="pesan">Pesan *</label>
                                    <textarea
                                        id="pesan"
                                        rows={5}
                                        value={formData.pesan}
                                        onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                                        required
                                        placeholder="Tuliskan pesan Anda..."
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary btn-large">
                                    Kirim Pesan
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="map-container">
                        <h2>Lokasi Kantor</h2>
                        <div className="map-placeholder">
                            <svg width="80" height="80" fill="currentColor" viewBox="0 0 16 16">
                                <path d="M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10zm0-7a3 3 0 1 1 0-6 3 3 0 0 1 0 6z" />
                            </svg>
                            <p>Kantor Bupati Intan Jaya<br />Sugapa, Papua Tengah</p>
                        </div>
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

        .kontak-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        .kontak-info h2,
        .kontak-form-container h2 {
          color: var(--color-gray-900);
          margin-bottom: 2rem;
          font-size: 1.75rem;
        }

        .info-item {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 2rem;
          padding: 1.5rem;
          background-color: var(--color-white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-base);
          transition: var(--transition-base);
        }

        .info-item:hover {
          box-shadow: var(--shadow-md);
          transform: translateX(4px);
        }

        .info-icon {
          width: 56px;
          height: 56px;
          flex-shrink: 0;
          background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
          color: var(--color-white);
          border-radius: var(--radius-base);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .info-content h3 {
          color: var(--color-gray-900);
          font-size: 1.125rem;
          margin-bottom: 0.5rem;
        }

        .info-content p {
          color: var(--color-gray-600);
          line-height: 1.7;
        }

        .kontak-form-container {
          background-color: var(--color-white);
          border-radius: var(--radius-xl);
          padding: 2.5rem;
          box-shadow: var(--shadow-lg);
        }

        .kontak-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-weight: 600;
          color: var(--color-gray-700);
          font-size: 0.9375rem;
        }

        .form-group input,
        .form-group textarea {
          padding: 0.875rem 1rem;
          border: 2px solid var(--color-gray-200);
          border-radius: var(--radius-base);
          font-family: var(--font-body);
          font-size: 1rem;
          transition: var(--transition-base);
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
        }

        .btn-large {
          width: 100%;
          padding: 1rem 2rem;
          font-size: 1.0625rem;
        }

        .map-container {
          margin-top: 4rem;
        }

        .map-container h2 {
          color: var(--color-gray-900);
          margin-bottom: 2rem;
          font-size: 1.75rem;
          text-align: center;
        }

        .map-placeholder {
          height: 400px;
          background: linear-gradient(135deg, var(--color-gray-100), var(--color-gray-200));
          border-radius: var(--radius-xl);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--color-gray-600);
          box-shadow: var(--shadow-base);
        }

        .map-placeholder p {
          margin-top: 1rem;
          text-align: center;
          font-weight: 600;
          line-height: 1.7;
        }

        @media (max-width: 768px) {
          .kontak-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .kontak-form-container {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
        </>
    );
}
