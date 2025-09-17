import React from "react";
import { useTheme } from "../themeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button className="toggle" onClick={toggleTheme}>
      {theme === "light" ? "🌙 Темна" : "☀️ Світла"}
    </button>
  );
}
