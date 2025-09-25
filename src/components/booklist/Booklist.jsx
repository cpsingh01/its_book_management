import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

export const Booklist = () => {
  const [bookstore, setBookstore] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:4004/api/books");
      setBookstore(res.data || []);
    } catch (err) { console.error("fetchBooks", err); }
    finally { setLoading(false); }
  };

  useEffect(() => {
    fetchBooks();
    const interval = setInterval(fetchBooks, 5000); // auto-refresh
    return () => clearInterval(interval);
  }, []);

  const deleteRecord = (id) => {
    Swal.fire({
      title: `Delete book?`,
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete"
    }).then(async (result) => {
      if (result.isConfirmed) {
        await axios.delete(`http://localhost:4004/api/books/${id}`);
        Swal.fire("Deleted!", "Book removed.", "success");
        fetchBooks();
      }
    });
  };

  const filtered = bookstore
    .filter(b => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (b.book_name || b.title || "").toLowerCase().includes(q) ||
        (b.book_author || b.author || "").toLowerCase().includes(q) ||
        (b.book_edition || "").toLowerCase().includes(q);
    })
    .sort((a,b) => {
      if (sortBy === "price") return (a.book_price || a.price || 0) - (b.book_price || b.price || 0);
      if (sortBy === "pages") return (a.book_page_number || a.pages || 0) - (b.book_page_number || b.pages || 0);
      if (sortBy === "title") return (a.book_name || a.title || "").localeCompare(b.book_name || b.title || "");
      return 0;
    });

  return (
    <div className="container py-4">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h4 style={{ margin: 0 }}>📚 Book List</h4>
        <div style={{ display: "flex", gap: 8 }}>
          <input className="form-control form-control-sm" style={{ minWidth: 220 }} placeholder="Search by name / author..." value={search} onChange={(e)=>setSearch(e.target.value)} />
          <select className="form-select form-select-sm" style={{ width: 140 }} value={sortBy} onChange={(e)=>setSortBy(e.target.value)}>
            <option value="">Sort</option>
            <option value="title">Title</option>
            <option value="price">Price</option>
            <option value="pages">Pages</option>
          </select>
        </div>
      </div>

      {loading ? <p>Loading...</p> : (
        filtered.length === 0 ? <p>No books found.</p> : (
          <div className="row">
            {filtered.map((item, i) => (
              <div key={item._id || item.id} className="col-md-4 mb-3">
                <div style={{ background:"#f3e9e9ff", padding:14, borderRadius:10, boxShadow:"0 6px 18px rgba(5,18,60,0.04)" }}>
                  <img src={item.image || "/gallery/default.png"} alt={item.book_name} style={{ width:"30%", height:80, objectFit:"cover", borderRadius:6 }} />
                  <h6 style={{ marginTop:10 }}>{item.book_name}</h6>
                  <p style={{ margin:0, color:"#555" }}>{item.book_author}</p>
                  <p style={{ marginTop:10, fontSize:13, color:"#666" }}>{item.book_descrition}</p>
                  <div style={{ display:"flex", gap:8, marginTop:12 }}>
                    <Link to={`/edit/${item._id || item.id}`} className="btn btn-sm btn-primary">Edit</Link>
                    <button className="btn btn-sm btn-outline-danger" onClick={()=>deleteRecord(item._id || item.id)}>Delete</button>
                    <span style={{ marginLeft:"auto", fontWeight:700, alignSelf:"center" }}>₹{item.book_price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}
    </div>
  );
};
