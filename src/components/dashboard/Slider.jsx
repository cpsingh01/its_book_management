import React, { useEffect, useState } from "react";
import axios from "axios";

export const Slider = () => {
  const [books, setBooks] = useState([]);
  const [counts, setCounts] = useState({ total: 0, authors: 0 });
  const slides = [
    { id: 1, img: "/gallery/book4.jpg", title: "Explore Knowledge", subtitle: "Dive into worlds of imagination." },
    { id: 2, img: "/gallery/book5.jpg", title: "Unlock Stories", subtitle: "Every page is a new adventure." },
    { id: 3, img: "/gallery/book6.jpg", title: "Read & Grow", subtitle: "Books are doors to opportunity." }
  ];

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:4004/api/books");
      setBooks(res.data || []);
      // compute stats
      const authors = new Set((res.data || []).map(b => b.book_author || b.author).filter(Boolean));
      setCounts({ total: (res.data || []).length, authors: authors.size });
    } catch (err) {
      console.error("Slider: fetchBooks", err);
    }
  };

  useEffect(() => {
    fetchBooks();
    const timer = setInterval(fetchBooks, 7000); // refresh every 7s
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero */}
      <section style={{
        backgroundImage: "linear-gradient(120deg, rgba(6,12,34,0.85), rgba(8,57,125,0.75)), url('/gallery/hero.jpg')",
        backgroundSize: "cover", backgroundPosition: "center", color: "#fff", padding: "70px 0"
      }}>
        <div className="container text-center">
          <h1 style={{ fontSize: "2.6rem", fontWeight: 800, marginBottom: "12px" }}>Your Global Library — Anytime, Anywhere</h1>
          <p style={{ fontSize: "1.05rem", maxWidth: 900, margin: "0 auto 18px", opacity: .95 }}>
            Manage books, authors and feedback with an easy-to-use dashboard. Add books, edit records, and explore collections — powered by your MongoDB backend.
          </p>
          <div style={{ marginTop: 18 }}>
            <a href="/book-list" className="btn btn-lg" style={{ background: "linear-gradient(90deg,#ff7a18,#af002d)", color: "#fff", borderRadius: 8, padding: "10px 22px", marginRight: 10 }}>Browse Books</a>
            <a href="/add-book" className="btn btn-outline-light btn-lg" style={{ borderRadius: 8, padding: "10px 22px" }}>Add New Book</a>
          </div>

          {/* stats */}
          <div className="d-flex justify-content-center gap-4" style={{ marginTop: 28 }}>
            <div style={{ background: "rgba(255,255,255,0.08)", padding: "12px 18px", borderRadius: 10 }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{counts.total}</div>
              <div style={{ fontSize: 12, opacity: .9 }}>Total Books</div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.08)", padding: "12px 18px", borderRadius: 10 }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>{counts.authors}</div>
              <div style={{ fontSize: 12, opacity: .9 }}>Unique Authors</div>
            </div>
          </div>
        </div>
      </section>

      {/* Slider */}
      <section style={{ padding: "28px 0", background: "#f6f9ff" }}>
        <div className="container">
          <div id="sliderCarousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner rounded-3 overflow-hidden" style={{ boxShadow: "0 6px 30px rgba(12,20,60,0.08)" }}>
              {slides.map((s, idx) => (
                <div key={s.id} className={`carousel-item ${idx === 0 ? "active" : ""}`}>
                  <div style={{ display: "flex", gap: 20, alignItems: "center", padding: 24 }}>
                    <img src={s.img} alt={s.title} style={{ width: "240px", height: "160px", objectFit: "cover", borderRadius: 8 }} />
                    <div>
                      <h4 style={{ marginBottom: 6 }}>{s.title}</h4>
                      <p style={{ marginBottom: 8, color: "#333" }}>{s.subtitle}</p>
                      <a className="btn btn-sm btn-primary" href="/book-list">Explore Collection</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#sliderCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon"></span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#sliderCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: "28px 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 18 }}>
            {[
              { icon: "🔎", title: "Powerful Search", desc: "Search by title, author, edition or price instantly." },
              { icon: "⚡", title: "Fast CRUD", desc: "Add / Edit / Delete books with immediate updates." },
              { icon: "📈", title: "Analytics", desc: "See collection stats and author counts." },
              { icon: "🛡️", title: "Secure", desc: "Protect routes with JWT (optional) and sensible API." }
            ].map((f, i) => (
              <div key={i} style={{ padding: 18, borderRadius: 10, background: "#fff", boxShadow: "0 4px 18px rgba(11, 35, 85, 0.04)" }}>
                <div style={{ fontSize: 28 }}>{f.icon}</div>
                <h5 style={{ marginTop: 8 }}>{f.title}</h5>
                <p style={{ color: "#555" }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Gallery */}
      <section style={{ padding: "28px 0", background: "#fbfdff" }}>
        <div className="container">
          <h3 style={{ marginBottom: 18 }}>Featured Collection</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 16 }}>
            {books.slice(0, 12).map((b) => (
              <div key={b._id || b.id} style={{ background: "#fff", padding: 12, borderRadius: 8, textAlign: "center", boxShadow: "0 4px 14px rgba(2,12,35,0.04)" }}>
                <img src={b.image || "/gallery/default.png"} alt={b.book_name || b.title} style={{ width: "30%", height: 50, objectFit: "cover", borderRadius: 6 }} />
                <h6 style={{ marginTop: 8 }}>{b.book_name || b.title}</h6>
                <p style={{ marginBottom: 6, fontSize: 13, color: "#666" }}>{b.book_author || b.author}</p>
                <div style={{ display: "flex", justifyContent: "center", gap: 8 }}>
                  <a className="btn btn-sm btn-outline-primary" href={`/edit/${b._id || b.id}`}>Edit</a>
                  <a className="btn btn-sm btn-primary" href="/book-list">View</a>
                </div>
              </div>
            ))}
            {books.length === 0 && <div style={{ gridColumn: "1/-1", textAlign: "center", color: "#777" }}>No books yet — add first book from Add Book page.</div>}
          </div>
        </div>
      </section>
    </div>
  );
};
