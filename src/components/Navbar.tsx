import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X, Rocket } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      lastScrollY = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'Tracks', href: '#tracks' },
    { name: 'Timeline', href: '#timeline' },
    { name: 'Prizes', href: '#prizes' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-4' : 'py-6'
      } ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-transparent rounded-none px-6 py-3 flex items-center justify-between transition-all duration-300">
          
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-neon-cyan/10 flex items-center justify-center border border-neon-cyan/30">
              <Rocket className="w-5 h-5 text-neon-cyan" />
            </div>
            <span className="font-display font-bold text-xl tracking-wider text-[#d7e3fc]">
              ORBIT<span className="text-neon-cyan">X</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="cursor-target text-sm font-medium text-gray-300 hover:text-neon-cyan transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#register"
              className="cursor-target px-6 py-2 rounded-none bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/50 font-medium hover:bg-neon-cyan hover:text-space-dark transition-all duration-300 neon-glow"
            >
              Register Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="cursor-target md:hidden text-gray-300 hover:text-neon-cyan"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-4 right-4 mt-2 glass-panel rounded-none p-4 flex flex-col space-y-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="cursor-target text-gray-300 hover:text-neon-cyan font-medium px-4 py-2 rounded-none hover:bg-white/5"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#register"
            onClick={() => setIsMobileMenuOpen(false)}
            className="cursor-target text-center px-6 py-3 rounded-none bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/50 font-medium"
          >
            Register Now
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
