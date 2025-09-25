import React, { useState } from "react";
import axios from "axios";

export const Addbook = () => {
  const [book, setBook] = useState({
    book_name: "", book_author: "", book_edition: "", book_page_number: "", book_price: "", book_description: ""
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handler = (e) => setBook({...book, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!book.book_name || !book.book_author) { setMsg("Title & Author required"); return; }
    try {
      setLoading(true);
      const res = await axios.post("http://localhost:4004/api/books", book);
      if (res.status === 201 || res.status === 200) {
        setMsg("Book added successfully ✔️");
        setBook({ book_name: "", book_author: "", book_edition: "", book_page_number: "", book_price: "", book_description: "" });
      } else setMsg("Failed to add book");
    } catch (err) {
      console.error(err);
      setMsg("Server error");
    } finally { setLoading(false); }
  };

  return (
    <div className="container" style={{ padding: "36px 0" }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        <div style={{ background: "#fff", padding: 20, borderRadius: 12, boxShadow: "0 6px 30px rgba(10,25,60,0.06)" }}>
          <h3 style={{ marginBottom: 6 }}>➕ Add New Book</h3>
          <p style={{ color: "#666" }}>Add new records to your library. Fields marked * are required.</p>

          {msg && <div style={{ marginBottom: 12, color: msg.startsWith("Book") ? "green" : "crimson" }}>{msg}</div>}

          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-6 mb-3">
                <input name="book_name" value={book.book_name} onChange={handler} className="form-control" placeholder="Book Name *" />
              </div>
              <div className="col-md-6 mb-3">
                <input name="book_author" value={book.book_author} onChange={handler} className="form-control" placeholder="Author *" />
              </div>
              <div className="col-md-4 mb-3">
                <input name="book_edition" value={book.book_edition} onChange={handler} className="form-control" placeholder="Edition" />
              </div>
              <div className="col-md-4 mb-3">
                <input name="book_page_number" value={book.book_page_number} onChange={handler} className="form-control" placeholder="Pages" type="number" />
              </div>
              <div className="col-md-4 mb-3">
                <input name="book_price" value={book.book_price} onChange={handler} className="form-control" placeholder="Price (₹)" type="number" />
              </div>
              <div className="col-12 mb-3">
                <textarea name="book_description" value={book.book_description} onChange={handler} className="form-control" placeholder="Short description" rows={3} />
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? "Saving..." : "Add Book"}</button>
              <button type="button" className="btn btn-outline-secondary" onClick={() => setBook({ book_name: "", book_author: "", book_edition: "", book_page_number: "", book_price: "", book_description: "" })}>Reset</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
