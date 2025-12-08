'use client';

export default function ProfilPage() {
  return (
    <>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <h1>Profil Kabupaten Intan Jaya</h1>
          <p>Mengenal lebih dekat Kabupaten Intan Jaya, Papua Tengah</p>
        </div>
      </section>

      {/* Sejarah */}
      <section id="sejarah" className="section">
        <div className="container">
          <div className="content-wrapper">
            <div className="content-header">
              <h2 className="section-title">Sejarah</h2>
            </div>
            <div className="content-body">
              <p>
                Kabupaten Intan Jaya merupakan salah satu kabupaten yang ada di Provinsi Papua Tengah.
                Kabupaten ini dibentuk berdasarkan Undang-Undang Nomor 26 Tahun 2008 tentang Pembentukan
                Kabupaten Intan Jaya di Provinsi Papua.
              </p>
              <p>
                Pemekaran Kabupaten Intan Jaya dari Kabupaten Paniai bertujuan untuk meningkatkan
                pelayanan kepada masyarakat, mempercepat pembangunan ekonomi, meningkatkan pelayanan
                sosial kemasyarakatan, dan memelihara kerukunan kehidupan bermasyarakat.
              </p>
              <p>
                Nama "Intan Jaya" memiliki makna filosofis yang dalam. "Intan" melambangkan sumber daya
                alam yang melimpah dan berharga, sedangkan "Jaya" bermakna kejayaan dan kemakmuran yang
                diharapkan bagi masyarakat Kabupaten Intan Jaya.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section id="visi-misi" className="section section-gray">
        <div className="container">
          <div className="content-wrapper">
            <div className="content-header">
              <h2 className="section-title">Visi & Misi</h2>
            </div>

            <div className="visi-misi-container">
              <div className="visi-card">
                <h3>Visi</h3>
                <p className="visi-text">
                  "Terwujudnya Kabupaten Intan Jaya yang Maju, Sejahtera, dan Berkeadilan
                  Berdasarkan Iman dan Takwa kepada Tuhan Yang Maha Esa"
                </p>
              </div>

              <div className="misi-card">
                <h3>Misi</h3>
                <ol className="misi-list">
                  <li>
                    Meningkatkan kualitas sumber daya manusia melalui pendidikan dan kesehatan yang berkualitas
                  </li>
                  <li>
                    Mengembangkan infrastruktur dasar untuk mendukung pertumbuhan ekonomi masyarakat
                  </li>
                  <li>
                    Memberdayakan ekonomi kerakyatan berbasis potensi lokal dan kearifan budaya
                  </li>
                  <li>
                    Meningkatkan tata kelola pemerintahan yang baik, bersih, dan melayani
                  </li>
                  <li>
                    Melestarikan lingkungan hidup dan keanekaragaman hayati untuk generasi mendatang
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Geografi */}
      <section id="geografi" className="section">
        <div className="container">
          <div className="content-wrapper">
            <div className="content-header">
              <h2 className="section-title">Geografi</h2>
            </div>

            <div className="grid grid-2">
              <div className="content-body">
                <h3>Letak dan Luas Wilayah</h3>
                <p>
                  Kabupaten Intan Jaya terletak di bagian tengah Provinsi Papua Tengah dengan luas
                  wilayah mencapai ±3.528 km². Wilayah ini didominasi oleh dataran tinggi dan
                  pegunungan dengan topografi yang berbukit-bukit.
                </p>
                <h3>Batas Wilayah</h3>
                <ul>
                  <li><strong>Utara:</strong> Kabupaten Yahukimo dan Kabupaten Tolikara</li>
                  <li><strong>Selatan:</strong> Kabupaten Paniai</li>
                  <li><strong>Timur:</strong> Kabupaten Puncak</li>
                  <li><strong>Barat:</strong> Kabupaten Paniai</li>
                </ul>
              </div>

              <div className="stats-box">
                <h3>Data Geografis</h3>
                <div className="stat-row">
                  <span className="stat-label">Luas Wilayah</span>
                  <span className="stat-value">3,528 km²</span>
                </div>
                <div className="stat-row">
                  <span className="stat-label">Jumlah Distrik</span>
                  <span className="stat-value">5 Distrik</span>
                </div>
                <div className="stat-row">
                  <span className="stat-label">Jumlah Kampung</span>
                  <span className="stat-value">78 Kampung</span>
                </div>
                <div className="stat-row">
                  <span className="stat-label">Ibu Kota</span>
                  <span className="stat-value">Sugapa</span>
                </div>
                <div className="stat-row">
                  <span className="stat-label">Ketinggian</span>
                  <span className="stat-value">1,500 - 2,000 mdpl</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Demografi */}
      <section id="demografi" className="section section-gray">
        <div className="container">
          <div className="content-wrapper">
            <div className="content-header">
              <h2 className="section-title">Demografi</h2>
            </div>

            <div className="content-body">
              <p>
                Kabupaten Intan Jaya memiliki populasi yang terus berkembang dengan mayoritas
                penduduk adalah suku asli Papua, khususnya suku Moni.
              </p>

              <div className="demo-grid">
                <div className="demo-card">
                  <div className="demo-icon">
                    <svg width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H7zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
                      <path fillRule="evenodd" d="M5.216 14A2.238 2.238 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.325 6.325 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1h4.216z" />
                      <path d="M4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                    </svg>
                  </div>
                  <h4>Jumlah Penduduk</h4>
                  <p className="demo-value">~50,000 Jiwa</p>
                  <p className="demo-desc">Berdasarkan data tahun 2024</p>
                </div>

                <div className="demo-card">
                  <div className="demo-icon">
                    <svg width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
                      <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1z" />
                    </svg>
                  </div>
                  <h4>Kepadatan</h4>
                  <p className="demo-value">~14 Jiwa/km²</p>
                  <p className="demo-desc">Kepadatan penduduk per kilometer persegi</p>
                </div>

                <div className="demo-card">
                  <div className="demo-icon">
                    <svg width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
                      <path d="M7 2a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 5a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zM7 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm-3 3a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm3 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z" />
                    </svg>
                  </div>
                  <h4>Suku Dominan</h4>
                  <p className="demo-value">Suku Moni</p>
                  <p className="demo-desc">Suku asli Papua Pegunungan Tengah</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .page-header {
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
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

        .content-wrapper {
          max-width: 900px;
          margin: 0 auto;
        }

        .content-header {
          margin-bottom: 2.5rem;
        }

        .content-body p {
          font-size: 1.0625rem;
          line-height: 1.8;
          color: var(--color-gray-700);
          margin-bottom: 1.5rem;
        }

        .content-body h3 {
          margin-top: 2rem;
          margin-bottom: 1rem;
          color: var(--color-gray-900);
        }

        .content-body ul, .content-body ol {
          margin-left: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .content-body li {
          margin-bottom: 0.75rem;
          line-height: 1.7;
        }

        .visi-misi-container {
          display: grid;
          gap: 2rem;
        }

        .visi-card, .misi-card {
          background-color: var(--color-white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          box-shadow: var(--shadow-md);
        }

        .visi-card h3, .misi-card h3 {
          color: var(--color-primary);
          margin-bottom: 1.5rem;
          font-size: 1.5rem;
        }

        .visi-text {
          font-size: 1.25rem;
          font-weight: 500;
          line-height: 1.7;
          color: var(--color-gray-800);
          text-align: center;
          padding: 1rem;
          background-color: var(--color-gray-50);
          border-radius: var(--radius-base);
          border-left: 4px solid var(--color-primary);
        }

        .misi-list {
          list-style: none;
          counter-reset: misi-counter;
          margin: 0;
        }

        .misi-list li {
          counter-increment: misi-counter;
          position: relative;
          padding-left: 3.5rem;
          margin-bottom: 1.5rem;
          font-size: 1.0625rem;
          line-height: 1.7;
        }

        .misi-list li::before {
          content: counter(misi-counter);
          position: absolute;
          left: 0;
          top: 0;
          width: 2.5rem;
          height: 2.5rem;
          background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
          color: var(--color-white);
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 1.125rem;
        }

        .stats-box {
          background-color: var(--color-white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          box-shadow: var(--shadow-base);
          border: 2px solid var(--color-primary);
        }

        .stats-box h3 {
          color: var(--color-primary);
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .stat-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 0;
          border-bottom: 1px solid var(--color-gray-200);
        }

        .stat-row:last-child {
          border-bottom: none;
        }

        .stat-label {
          font-weight: 600;
          color: var(--color-gray-700);
        }

        .stat-value {
          font-weight: 700;
          color: var(--color-primary);
          font-size: 1.125rem;
        }

        .demo-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }

        .demo-card {
          background-color: var(--color-white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          text-align: center;
          box-shadow: var(--shadow-base);
          transition: var(--transition-base);
        }

        .demo-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .demo-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark));
          color: var(--color-white);
          border-radius: var(--radius-lg);
        }

        .demo-card h4 {
          color: var(--color-gray-900);
          margin-bottom: 0.75rem;
        }

        .demo-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-primary);
          margin-bottom: 0.5rem;
        }

        .demo-desc {
          font-size: 0.875rem;
          color: var(--color-gray-600);
        }

        @media (max-width: 768px) {
          .page-header {
            padding: 3rem 0 2rem;
          }

          .grid-2 {
            grid-template-columns: 1fr;
          }

          .visi-text {
            font-size: 1.125rem;
          }

          .misi-list li {
            padding-left: 3rem;
          }

          .demo-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
