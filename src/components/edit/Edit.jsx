import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const Edit = () => {
  const [state, setState] = useState({
    book_name: "", book_author: "", book_edition: "", book_page_number: "", book_price: "", book_descrition: ""
  });
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:4004/api/books/${id}`)
      .then(res => setState(res.data || {}))
      .catch(err => console.error(err));
  }, [id]);

  const handler = (e) => setState({...state, [e.target.name]: e.target.value});

  const updateData = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.put(`http://localhost:4004/api/books/${id}`, state);
      if (res.status === 200 || res.status === 201) navigate("/book-list");
    } catch (err) { console.error("update error", err); }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h4 className="card-title mb-3">Update Book</h4>
              <p className="text-muted small">Edit details for <strong>id: {id}</strong></p>

              <form onSubmit={updateData}>
                <div className="mb-3">
                  <label className="form-label">Book Name</label>
                  <input name="book_name" className="form-control" value={state.book_name || ""} onChange={handler} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Author</label>
                  <input name="book_author" className="form-control" value={state.book_author || ""} onChange={handler} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Edition</label>
                  <input name="book_edition" className="form-control" value={state.book_edition || ""} onChange={handler} />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Pages</label>
                    <input type="number" name="book_page_number" className="form-control" value={state.book_page_number || ""} onChange={handler} />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Price (₹)</label>
                    <input type="number" name="book_price" className="form-control" value={state.book_price || ""} onChange={handler} />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea name="book_descrition" className="form-control" rows={3} value={state.book_descrition || ""} onChange={handler} />
                </div>

                <div className="d-flex justify-content-between">
                  <button className="btn btn-primary" type="submit">Save Changes</button>
                  <button type="button" className="btn btn-outline-secondary" onClick={() => {
                    setState({ book_name: "", book_author: "", book_edition: "", book_page_number: "", book_price: "", book_descrition: ""});
                  }}>Reset</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
