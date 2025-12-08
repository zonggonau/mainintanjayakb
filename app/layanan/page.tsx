'use client';

import { useState } from 'react';

export default function LayananPage() {
    const [formData, setFormData] = useState({
        nama: '',
        email: '',
        telepon: '',
        jenis: 'pengaduan',
        pesan: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Form pengaduan berhasil dikirim! (Demo)');
        setFormData({ nama: '', email: '', telepon: '', jenis: 'pengaduan', pesan: '' });
    };

    return (
        <>
            <section className="page-header">
                <div className="container">
                    <h1>Layanan Publik</h1>
                    <p>Layanan terpadu untuk masyarakat Kabupaten Intan Jaya</p>
                </div>
            </section>

            {/* Layanan Online */}
            <section className="section">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Layanan Online</h2>
                    </div>

                    <div className="layanan-grid">
                        <div className="layanan-card">
                            <div className="layanan-icon">📄</div>
                            <h3>Administrasi Kependudukan</h3>
                            <p>Pembuatan KTP, KK, Akta Kelahiran, dan dokumen kependudukan lainnya</p>
                            <button className="btn btn-primary">Akses Layanan</button>
                        </div>

                        <div className="layanan-card">
                            <div className="layanan-icon">🔒</div>
                            <h3>Perizinan Usaha</h3>
                            <p>Permohonan izin usaha, IMB, SIUP, dan perizinan lainnya</p>
                            <button className="btn btn-primary">Akses Layanan</button>
                        </div>

                        <div className="layanan-card">
                            <div className="layanan-icon">🏥</div>
                            <h3>Layanan Kesehatan</h3>
                            <p>Informasi puskesmas, rumah sakit, dan program kesehatan</p>
                            <button className="btn btn-primary">Akses Layanan</button>
                        </div>

                        <div className="layanan-card">
                            <div className="layanan-icon">🎓</div>
                            <h3>Layanan Pendidikan</h3>
                            <p>Informasi sekolah, beasiswa, dan program pendidikan</p>
                            <button className="btn btn-primary">Akses Layanan</button>
                        </div>

                        <div className="layanan-card">
                            <div className="layanan-icon">💼</div>
                            <h3>E-Procurement</h3>
                            <p>Sistem pengadaan barang dan jasa pemerintah</p>
                            <button className="btn btn-primary">Akses Layanan</button>
                        </div>

                        <div className="layanan-card">
                            <div className="layanan-icon">📊</div>
                            <h3>Data & Statistik</h3>
                            <p>Akses data dan informasi statistik daerah</p>
                            <button className="btn btn-primary">Akses Layanan</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Pengaduan Masyarakat */}
            <section className="section section-gray">
                <div className="container">
                    <div className="section-header">
                        <h2 className="section-title">Pengaduan Masyarakat</h2>
                        <p className="section-subtitle">
                            Sampaikan aspirasi, keluhan, atau laporan Anda
                        </p>
                    </div>

                    <div className="form-container">
                        <form onSubmit={handleSubmit} className="pengaduan-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="nama">Nama Lengkap *</label>
                                    <input
                                        type="text"
                                        id="nama"
                                        value={formData.nama}
                                        onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                                        required
                                        placeholder="Masukkan nama lengkap"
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
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="telepon">Nomor Telepon *</label>
                                    <input
                                        type="tel"
                                        id="telepon"
                                        value={formData.telepon}
                                        onChange={(e) => setFormData({ ...formData, telepon: e.target.value })}
                                        required
                                        placeholder="08xx-xxxx-xxxx"
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="jenis">Jenis Pengaduan *</label>
                                    <select
                                        id="jenis"
                                        value={formData.jenis}
                                        onChange={(e) => setFormData({ ...formData, jenis: e.target.value })}
                                        required
                                    >
                                        <option value="pengaduan">Pengaduan</option>
                                        <option value="aspirasi">Aspirasi</option>
                                        <option value="saran">Saran</option>
                                        <option value="informasi">Permintaan Informasi</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="pesan">Pesan/Isi Pengaduan *</label>
                                <textarea
                                    id="pesan"
                                    rows={6}
                                    value={formData.pesan}
                                    onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                                    required
                                    placeholder="Tuliskan pesan atau pengaduan Anda secara detail..."
                                />
                            </div>

                            <button type="submit" className="btn btn-primary btn-large">
                                Kirim Pengaduan
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            <style jsx>{`
        .page-header {
          background: linear-gradient(135deg, #059669 0%, #047857 100%);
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

        .layanan-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .layanan-card {
          background-color: var(--color-white);
          border-radius: var(--radius-xl);
          padding: 2.5rem 2rem;
          text-align: center;
          box-shadow: var(--shadow-base);
          transition: var(--transition-base);
          border-top: 4px solid var(--color-primary);
        }

        .layanan-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-xl);
        }

        .layanan-icon {
          font-size: 4rem;
          margin-bottom: 1.5rem;
        }

        .layanan-card h3 {
          color: var(--color-gray-900);
          margin-bottom: 1rem;
          font-size: 1.25rem;
        }

        .layanan-card p {
          color: var(--color-gray-600);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .form-container {
          max-width: 800px;
          margin: 0 auto;
        }

        .pengaduan-form {
          background-color: var(--color-white);
          border-radius: var(--radius-xl);
          padding: 3rem;
          box-shadow: var(--shadow-lg);
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 1.5rem;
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
        .form-group select,
        .form-group textarea {
          padding: 0.875rem 1rem;
          border: 2px solid var(--color-gray-200);
          border-radius: var(--radius-base);
          font-family: var(--font-body);
          font-size: 1rem;
          transition: var(--transition-base);
          background-color: var(--color-white);
        }

        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
        }

        .btn-large {
          width: 100%;
          padding: 1rem 2rem;
          font-size: 1.0625rem;
          margin-top: 1rem;
        }

        @media (max-width: 768px) {
          .layanan-grid {
            grid-template-columns: 1fr;
          }

          .pengaduan-form {
            padding: 2rem 1.5rem;
          }

          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </>
    );
}
