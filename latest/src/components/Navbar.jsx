import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Alphabets", path: "/alphabets" },
    { name: "Numbers", path: "/numbers" },
    { name: "Colors", path: "/colors" },
    { name: "Animals", path: "/animals" },
    { name: "Quiz", path: "/quiz" },
    // { name: "Dashboard", path: "/dashboard" },
  ];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120 }}
      className="bg-gradient-to-r from-pink-400 via-yellow-400 to-green-400 text-white shadow-lg p-4 flex justify-between items-center"
    >
      {/* Logo */}
      <motion.h1
        whileHover={{ scale: 1.1 }}
        className="text-2xl sm:text-3xl font-bold tracking-wider flex items-center justify-center"
        >
        🌈 Kids Learn<span style={{fontSize:'10px'}}>(MVS)</span>
      </motion.h1>
        

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6 text-lg font-semibold">
        {links.map((link) => (
          <motion.li
            key={link.name}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="hover:text-pink-100 transition-colors"
          >
            <Link to={link.path}>{link.name}</Link>
          </motion.li>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden focus:outline-none"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? (
          <motion.span
            initial={{ rotate: 0 }}
            animate={{ rotate: 180 }}
            className="text-3xl"
          >
            ✖️
          </motion.span>
        ) : (
          <motion.span
            initial={{ rotate: 180 }}
            animate={{ rotate: 0 }}
            className="text-3xl"
          >
            ☰
          </motion.span>
        )}
      </button>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: "spring", stiffness: 120 }}
            className="absolute top-16 left-0 w-full bg-gradient-to-r from-pink-400 via-yellow-400 to-green-400 text-center flex flex-col items-center gap-4 py-4 shadow-md md:hidden z-50"
          >
            {links.map((link) => (
              <motion.li
                key={link.name}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="text-lg font-semibold hover:text-yellow-100 transition"
                onClick={() => setMenuOpen(false)}
              >
                <Link to={link.path}>{link.name}</Link>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
