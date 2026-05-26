import React, { useState, useEffect } from "react";
import { Menu, X, Terminal } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import "./Header.css";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="navbar-container">
        <a href="#" className="logo">
          <Terminal size={22} className="logo-icon" />
          <span>Harsimran<span className="logo-dot">.</span></span>
        </a>

        {/* Desktop Menu */}
        <div className="nav-links">
          <a href="#about" className="nav-item">About</a>
          <a href="#projects" className="nav-item">Projects</a>
          <a href="#skills" className="nav-item">Skills</a>
          <a href="#experience" className="nav-item">Experience</a>
        </div>

        {/* Social Icons */}
        <div className="nav-socials">
          <a href="https://github.com/harsimranahuja" target="_blank" rel="noopener noreferrer" title="GitHub">
            <GithubIcon size={20} />
          </a>
          <a href="https://linkedin.com/in/harsimranahuja" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <LinkedinIcon size={20} />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-drawer ${isOpen ? "open" : ""}`}>
        <a href="#about" className="mobile-link" onClick={toggleMenu}>About</a>
        <a href="#projects" className="mobile-link" onClick={toggleMenu}>Projects</a>
        <a href="#skills" className="mobile-link" onClick={toggleMenu}>Skills</a>
        <a href="#experience" className="mobile-link" onClick={toggleMenu}>Experience</a>
      </div>
    </nav>
  );
}
