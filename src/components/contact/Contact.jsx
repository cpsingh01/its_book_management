import React, { useState } from "react";
import axios from "axios";

export const Contact = () => {
  const [feedback, setFeedback] = useState({ username: "", email_id: "", rating: 5, feedbackcontent: "" });
  const [submitted, setSubmitted] = useState(false);

  const handler = (e) => setFeedback({...feedback, [e.target.name]: e.target.value});

  const handleFeedback = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:4004/api/feedback", feedback);
      setSubmitted(true);
      setFeedback({ username: "", email_id: "", rating: 5, feedbackcontent: "" });
    } catch (err) {
      console.error(err);
      alert("Error submitting feedback");
    }
  };

  if (submitted) return (
    <div className="container py-5">
      <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center" }}>
        <div style={{ background: "#eafff2", padding: 24, borderRadius: 10 }}>
          <h4>Thank you!</h4>
          <p>We received your feedback. ❤️</p>
          <button className="btn btn-outline-primary" onClick={() => setSubmitted(false)}>Send another</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="container py-5">
      <div style={{ maxWidth: 680, margin: "0 auto" }}>
        <h4 style={{ marginBottom: 12 }}>📨 Feedback</h4>
        <form onSubmit={handleFeedback}>
          <div className="mb-3">
            <input name="username" className="form-control" placeholder="Full name" value={feedback.username} onChange={handler} required />
          </div>
          <div className="mb-3">
            <input name="email_id" type="email" className="form-control" placeholder="Email" value={feedback.email_id} onChange={handler} required />
          </div>
          <div className="mb-3">
            <select name="rating" className="form-select" value={feedback.rating} onChange={handler}>
              <option value={5}>5 - Excellent</option>
              <option value={4}>4 - Good</option>
              <option value={3}>3 - Average</option>
              <option value={2}>2 - Poor</option>
              <option value={1}>1 - Very Bad</option>
            </select>
          </div>
          <div className="mb-3">
            <textarea name="feedbackcontent" className="form-control" rows={4} placeholder="Your feedback" value={feedback.feedbackcontent} onChange={handler} required />
          </div>
          <button className="btn btn-success">Submit Feedback</button>
        </form>
      </div>
    </div>
  );
};
