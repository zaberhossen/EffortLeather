"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#catalog", label: "Products" },
  { href: "#about", label: "About Us" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id], footer[id]");

    function onScroll() {
      const pos = window.scrollY + 120;
      let currentId = "home";
      sections.forEach((sec) => {
        if (sec.offsetTop <= pos) currentId = sec.id;
      });
      setActiveId(currentId);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-header">
      <div className="container">
        <nav className="nav" aria-label="Primary">
          <a href="#home" className="brand" aria-label="Effort Leather Company home">
            <img src="/images/effort_leather_logo.jpeg" alt="Effort Leather Company logo" />
            <span className="brand-text">
              <span className="brand-name">Effort Leather Company</span>
              <span className="brand-sub">Premier Provider of All Kinds of Leather</span>
            </span>
          </a>

          <ul className={`nav-links${open ? " open" : ""}`} id="navLinks">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={activeId === link.href.slice(1) ? "active" : ""}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            className={`nav-toggle${open ? " open" : ""}`}
            id="navToggle"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen((o) => !o)}
          >
            <span></span>
          </button>
        </nav>
      </div>
    </header>
  );
}
