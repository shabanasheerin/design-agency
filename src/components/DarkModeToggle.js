"use client";

import { useState, useEffect } from "react";

export default function DarkModeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="fixed top-4 right-4 z-50 bg-gray-800 text-white dark:bg-yellow-400 dark:text-gray-900 px-4 py-2 rounded-full shadow-md font-semibold text-sm"
    >
      {darkMode ? "Light Mode" : "Dark Mode"}
    </button>
  );
}
