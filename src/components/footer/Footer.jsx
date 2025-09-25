import React from "react";

export const Footer = () => {
  return (
    <footer className="text-white" style={{ background: "#071240", padding: "22px 0", marginTop: "30px" }}>
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <div style={{ fontSize: "0.95rem" }}>
          © {new Date().getFullYear()} Book Management Library — Built with ❤️
        </div>
        <div style={{ marginTop: "10px" }}>
          <a href="/about-us" className="text-white text-decoration-none me-3">About</a>
          <a href="/contact-us" className="text-white text-decoration-none me-3">Feedback</a>
          <a href="#" className="text-white text-decoration-none">Privacy</a>
        </div>
      </div>
    </footer>
  );
};
