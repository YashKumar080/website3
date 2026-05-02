import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-off-white/90 backdrop-blur-md px-6 py-4 lg:px-12">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-1 font-syne text-2xl tracking-tighter z-50 relative">
          <span className="font-bold text-near-black">BLOOM</span>
          <span className="font-bold text-electric-purple">STUDIO</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8 font-inter text-sm font-medium text-near-black/80 hover:text-near-black">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="hover:text-electric-purple transition-colors duration-300">
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="bg-electric-purple text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-electric-purple/90 transition-all duration-300 transform hover:scale-105"
          >
            Start a Project
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-near-black z-50 relative p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-off-white flex flex-col items-center justify-center min-h-screen pt-20"
          >
            <ul className="flex flex-col items-center gap-8 font-syne text-4xl font-bold">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-electric-purple transition-colors duration-300"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-12 bg-electric-purple text-white px-8 py-4 rounded-full text-lg font-semibold w-64 text-center hover:bg-electric-purple/90 transition-all duration-300"
            >
              Start a Project
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
