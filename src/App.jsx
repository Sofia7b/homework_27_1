import React from "react";
import { Routes, Route } from "react-router-dom"; // ← ОБОВʼЯЗКОВО
import Header from "./components/Header";
import Home from "./pages/Home";
import Contacts from "./pages/Contacts";
import About from "./pages/About";

export default function App() {
  return (
    <div className="container">
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<div className="page"><h1>404 — Не знайдено</h1></div>} />
      </Routes>
    </div>
  );
}
