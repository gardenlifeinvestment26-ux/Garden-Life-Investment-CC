import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { useState, useEffect } from "react";

const LuxuryNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Creative", path: "/creative" },
    { name: "IT Solutions", path: "/it-solutions" },
    { name: "Music Education", path: "/music-education" },
    { name: "Recording", path: "/recording" },
    { name: "Store", path: "/store" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 md:px-12 py-4 ${
        isScrolled ? "glass py-3" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center luxury-shadow group-hover:scale-110 transition-transform duration-500">
            <span className="text-black font-bold text-sm">GLI</span>
          </div>
          <span className="font-serif font-bold text-xl tracking-tight text-white">
            Garden Life <span className="text-gold">Investment</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium uppercase tracking-widest transition-colors duration-300 nav-link-underline py-1 ${
                location.pathname === link.path ? "text-gold" : "text-white/70 hover:text-white"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          to="/contact"
          className="hidden md:block px-6 py-2 border border-gold text-gold rounded-full text-xs font-bold uppercase tracking-widest hover:bg-gold hover:text-black transition-all duration-500"
        >
          Book Consultation
        </Link>
        
        {/* Mobile menu button could go here if needed, but keeping it minimal for now */}
      </div>
    </nav>
  );
};

export default LuxuryNavbar;
