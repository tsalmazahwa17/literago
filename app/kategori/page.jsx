"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import BookCard from "@/components/BookCard";
import PageShell from "@/components/PageShell";
import Toast from "@/components/Toast";
import { getSelectedLibrary, initializeLiteraGo } from "@/lib/client-store";
import { categories } from "@/lib/data";
import { supabase } from "@/lib/supabase/client";

export default function CategoryPage() {
  const [library, setLibrary] = useState(null);
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [toast, setToast] = useState("");

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const query = searchParams.get("q") || "";
  const activeType = searchParams.get("type") || "Buku";
  const activeCategory = searchParams.get("category") || "Semua";

  useEffect(() => {
    initializeLiteraGo();
    setLibrary(getSelectedLibrary());
  }, []);

  useEffect(() => {
    async function fetchBooks() {
      setIsLoading(true);

      const { data, error } = await supabase
        .from("books")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Gagal mengambil data buku:", error.message);
        setBooks([]);
      } else {
        setBooks(data || []);
      }

      setIsLoading(false);
    }

    fetchBooks();
  }, []);

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  }

  function updateSearchParam(key, value) {
    const params = new URLSearchParams(searchParams);

    if (!value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    replace(`${pathname}?${params.toString()}`);
  }

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      // Sementara dimatikan dulu karena data Supabase kemungkinan belum punya libraryIds.
      const inLibrary = true;

      const byType = activeType === "Semua" ? true : book.type === activeType;

      const byCategory =
        activeCategory === "Semua" ? true : book.category === activeCategory;

      const byQuery = [
        book.title,
        book.author,
        book.year,
        book.category,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase());

      return inLibrary && byType && byCategory && byQuery;
    });
  }, [books, activeType, activeCategory, query]);

  const novelRecommendations = filteredBooks
    .filter((book) => ["Novel", "Fiksi"].includes(book.category))
    .slice(0, 3);

  const comicRecommendations = filteredBooks
    .filter((book) => book.category === "Komik")
    .slice(0, 3);

  return (
    <PageShell>
      <section className="section-block" style={{ marginTop: 0 }}>
        <span className="kicker">Kategori</span>

        <h1 className="section-title">
          Cari berdasarkan judul, nama penulis, <span>tahun</span>
        </h1>

        <p className="section-lead">
          Perpustakaan aktif:{" "}
          <strong>{library?.name || "Perpustakaan FMIPA UNESA"}</strong>. Kamu
          bisa ganti melalui halaman Cari Perpustakaan.
        </p>

        <input
          className="input"
          value={query}
          onChange={(event) => updateSearchParam("q", event.target.value)}
          placeholder="Cari berdasarkan judul, nama penulis, tahun"
        />

        <div className="tabs">
          {["Buku", "Majalah", "Koran", "Semua"].map((type) => (
            <button
              key={type}
              className={`tab-btn ${activeType === type ? "active" : ""}`}
              onClick={() => updateSearchParam("type", type)}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="section-header">
          <h2>Kategori Buku</h2>
          <button
            className="chip-btn"
            onClick={() => updateSearchParam("category", "Semua")}
          >
            Lihat Semua
          </button>
        </div>

        <div className="filter-bar">
          <button
            className={`chip-btn ${
              activeCategory === "Semua" ? "active" : ""
            }`}
            onClick={() => updateSearchParam("category", "Semua")}
          >
            Semua
          </button>

          {categories.slice(0, 6).map((category) => (
            <button
              key={category}
              className={`chip-btn ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => updateSearchParam("category", category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <div className="section-header">
        <h2>Hasil Pencarian</h2>
        <span>
          {isLoading ? "Memuat..." : `${filteredBooks.length} koleksi`}
        </span>
      </div>

      {isLoading ? (
        <p>Sedang memuat data buku dari Supabase...</p>
      ) : filteredBooks.length === 0 ? (
        <p>Tidak ada buku yang sesuai dengan pencarian.</p>
      ) : (
        <div className="book-grid">
          {filteredBooks.slice(0, 6).map((book) => (
            <BookCard key={book.id} book={book} onToast={showToast} />
          ))}
        </div>
      )}

      <div className="section-header">
        <h2>Novel Rekomendasi</h2>
        <button className="chip-btn">Lihat Semua</button>
      </div>

      <div className="book-grid">
        {novelRecommendations.map((book) => (
          <BookCard key={book.id} book={book} onToast={showToast} />
        ))}
      </div>

      <div className="section-header">
        <h2>Komik Rekomendasi</h2>
        <button className="chip-btn">Lihat Semua</button>
      </div>

      <div className="book-grid">
        {comicRecommendations.map((book) => (
          <BookCard key={book.id} book={book} onToast={showToast} />
        ))}
      </div>

      <Toast message={toast} />
    </PageShell>
  );
}