import React, { useState } from "react";
import images from "../../assets/image";
import { Link } from "react-router-dom";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header>
      <nav className="sticky top-0 z-40 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">

          {/* Logo */}
          <Link
            to="/#hero"
            className="h-24 sm:h-20 w-28 sm:w-40 flex items-center justify-center"
          >
            <img
              src={images.logo}
              className="h-40 w-40 p-3 object-cover"
              alt="Logo"
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
            <li><Link to="/#hero" className="hover:text-red-600 transition">About</Link></li>
            <li><Link to="/#menu" className="hover:text-red-600 transition">Menu</Link></li>
            <li><Link to="/#location" className="hover:text-red-600 transition">Location</Link></li>
            <li><Link to="/contact" className="hover:text-red-600 transition">Contact</Link></li>
          </ul>

          {/* Desktop Buttons */}
          <div className="hidden md:flex gap-3">
            <Link
              to="/#book-table"
              className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Book a Table
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-white border-t shadow-sm">
            <ul className="flex flex-col text-center gap-5 py-6 text-gray-700 font-medium">
              <li><Link to="/#hero" onClick={() => setIsOpen(false)}>About</Link></li>
              <li><Link to="/#menu" onClick={() => setIsOpen(false)}>Menu</Link></li>
              <li><Link to="/#location" onClick={() => setIsOpen(false)}>Location</Link></li>
              <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;
