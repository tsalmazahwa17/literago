import Link from "next/link";
import Logo from "@/components/Logo";

export default function LandingPage() {
  return (
    <main className="page-shell">
      <section className="hero-grid">
        <div>
          <Logo />
          <div style={{ marginTop: 28 }} className="kicker">
            Aplikasi Peminjaman Buku Digital
          </div>
          <h1 className="hero-title">
            Temukan perpustakaan terdekat dan pinjam buku lebih <span>mudah</span>.
          </h1>
          <p className="hero-copy">
            LiteraGo membantu pengguna memilih perpustakaan berdasarkan lokasi, mencari buku sesuai kategori,
            menyimpan buku yang belum tersedia ke Wishlist, hingga menyelesaikan peminjaman melalui payment gateway
            simulasi.
          </p>
          <div className="hero-actions">
            <Link href="/login" className="primary-btn">
              Masuk Aplikasi
            </Link>
            <Link href="/register" className="secondary-btn">
              Register
            </Link>
            <Link href="/home" className="ghost-btn">
              Lihat Demo MVP
            </Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-phone">
            <div className="phone-top">
              <span>Hi User!</span>
              <span>🔔 🛒</span>
            </div>
            <div className="mock-search">Pilih perpustakaan dari lokasi terdekat...</div>
            <div className="mock-banner">Temukan Perpustakaan, Pinjam Buku Lebih Mudah!</div>
            <div className="mock-cards">
              <div className="mock-book">📘</div>
              <div className="mock-book">📙</div>
              <div className="mock-book">📗</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-title">Fitur utama <span>MVP</span></h2>
        <p className="section-lead">
          Versi ini sudah fokus ke alur peminjaman: login/register, pilih perpustakaan, kategori buku, keranjang,
          payment gateway, invoice, halaman peminjaman, Wishlist, notifikasi, dan bantuan.
        </p>
        <div className="stats-grid">
          <div className="stat-card">
            <strong>12+</strong>
            <span>Halaman aplikasi siap pakai</span>
          </div>
          <div className="stat-card">
            <strong>CRUD</strong>
            <span>Simulasi cart, wishlist, profile, peminjaman via localStorage</span>
          </div>
        </div>
      </section>
    </main>
  );
}
