import React from "react";

export const About = () => {
  const features = [
    "Add, update, and delete books easily",
    "Search and filter books by title, author, or edition",
    "Track book details such as pages, edition, and price",
    "Submit and view feedback for library improvements",
    "Clean and user-friendly interface for staff and users"
  ];

  const contact = {
    email: "cpsinghvisual0110@gmail.com",
    phone: "+91-9719132244"
  };

  return (
    <div style={{
      maxWidth: 900,
      margin: "40px auto",
      padding: "20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "#333",
      lineHeight: 1.6
    }}>
      <h2 style={{ textAlign: "center", marginBottom: 24, color: "#2c3e50" }}>
        About This Library
      </h2>

      <p style={{
        fontSize: 16,
        textAlign: "center",
        maxWidth: 700,
        margin: "0 auto 40px auto",
        color: "#555"
      }}>
        This library management system is designed to make managing books simple and efficient. 
        It allows library staff and users to add, update, delete, and search books quickly, 
        keeping all library information organized and accessible.
      </p>

      <h3 style={{ marginBottom: 16, color: "#2c3e50" }}>Key Features</h3>
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 20,
        justifyContent: "center"
      }}>
        {features.map((feature, index) => (
          <div key={index} style={{
            flex: "1 1 250px",
            background: "#fff",
            borderRadius: 12,
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
            padding: "20px",
            transition: "transform 0.3s, box-shadow 0.3s",
            cursor: "default",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 10px 30px rgba(0,0,0,0.12)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)";
          }}>
            <h4 style={{ marginBottom: 12, color: "#2980b9" }}>✔ Feature</h4>
            <p>{feature}</p>
          </div>
        ))}
      </div>

      <h3 style={{ marginTop: 40, marginBottom: 16, color: "#2c3e50" }}>Contact</h3>
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "#f9f9f9",
        padding: "20px",
        borderRadius: 12,
        boxShadow: "0 6px 20px rgba(0,0,0,0.05)"
      }}>
        <p><b>Email:</b> {contact.email}</p>
        <p><b>Phone:</b> {contact.phone}</p>
      </div>
    </div>
  );
};
