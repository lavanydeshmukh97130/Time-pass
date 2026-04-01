import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="topbar">
      <div className="container nav">
        <a href="#home" className="logo">
          Shivay <span>Residency</span>
        </a>
        <button className="menu-btn" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          ☰
        </button>
        <nav className={open ? "open" : ""}>
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#brochure" onClick={() => setOpen(false)}>Brochure</a>
          <a href="#amenities" onClick={() => setOpen(false)}>Amenities</a>
          <a href="#plots" onClick={() => setOpen(false)}>Plot Sizes</a>
          <a href="#location" onClick={() => setOpen(false)}>Location</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
