import React from "react";
import { NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";

export default function Header() {
  const active = ({ isActive }) => (isActive ? "nav-link active" : "nav-link");
  return (
    <header className="header">
      <nav className="nav">
        <NavLink to="/" className={active} end>Головна</NavLink>
        <NavLink to="/contacts" className={active}>Контакти</NavLink>
        <NavLink to="/about" className={active}>Про мене</NavLink>
      </nav>
      <ThemeToggle />
    </header>
  );
}
