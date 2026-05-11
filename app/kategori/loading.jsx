export default function Loading() {
  return (
    <main className="page">
      <section className="section-block" style={{ marginTop: 0 }}>
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-line" />
        <div className="skeleton skeleton-search" />
      </section>

      <div className="book-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <article className="book-card skeleton-card" key={index}>
            <div className="skeleton skeleton-cover" />
            <div className="skeleton skeleton-line" />
            <div className="skeleton skeleton-line short" />
          </article>
        ))}
      </div>
    </main>
  );
}