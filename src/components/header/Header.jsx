import React from "react";
import { NavLink } from "react-router-dom";

export const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark"
      style={{ background: "linear-gradient(90deg,#0f172a,#0b3d91)", padding: "0.6rem 0" }}>
      <div className="container">
        <NavLink to="/" className="navbar-brand fw-bold" style={{ fontSize: "1.25rem", letterSpacing: ".3px" }}>
          📚 Book Management Library
        </NavLink>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <NavLink to="/" className="nav-link" end>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/add-book" className="nav-link">Add Book</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/book-list" className="nav-link">Book List</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about-us" className="nav-link">About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact-us" className="nav-link">Feedback</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};
