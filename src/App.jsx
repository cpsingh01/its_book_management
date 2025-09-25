import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/header/Header";
import { Footer } from "./components/footer/Footer";
import { Slider } from "./components/dashboard/Slider";
import { Addbook } from "./components/addbook/Addbook";
import { Booklist } from "./components/booklist/Booklist";
import { Edit } from "./components/edit/Edit";
import { Contact } from "./components/contact/Contact";
import { About } from "./components/about/About";
import { Pagenotfound } from "./components/pagenotfound/Pagenotfound";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <main style={{ minHeight: "calc(100vh - 200px)" }}>
        <Routes>
          <Route path="/" element={<Slider />} />
          <Route path="/add-book" element={<Addbook />} />
          <Route path="/book-list" element={<Booklist />} />
          <Route path="/edit/:id" element={<Edit />} />
          <Route path="/contact-us" element={<Contact />} />
          <Route path="/about-us" element={<About />} />
          <Route path="*" element={<Pagenotfound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
