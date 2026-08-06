import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Destinos', href: '#destinos' },
    { name: 'Sobre Nós', href: '#sobre' },
    { name: 'Depoimentos', href: '#depoimentos' },
  ];

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex-shrink-0 flex items-center">
            <img src="/logodinho.png" alt="Dinho Tour Logo" className="h-16 w-auto drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] transition-transform duration-300 hover:scale-105" />
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={cn(
                  'text-sm font-bold uppercase tracking-wider transition-colors',
                  isScrolled 
                    ? 'text-dinho-blue hover:text-dinho-orange' 
                    : 'text-white hover:text-dinho-orange'
                )}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a 
              href="#contato"
              className={cn(
                "px-6 py-2.5 rounded-full font-bold text-sm uppercase tracking-wide transition-all transform hover:scale-105",
                isScrolled
                  ? "bg-dinho-orange text-white hover:bg-dinho-orange-dark shadow-lg shadow-dinho-orange/20"
                  : "bg-white text-dinho-blue hover:bg-gray-100 shadow-lg"
              )}
            >
              Fale Conosco
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={cn("h-6 w-6", isScrolled ? "text-dinho-blue" : "text-white")} />
            ) : (
              <Menu className={cn("h-6 w-6", isScrolled ? "text-dinho-blue" : "text-white")} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-3 text-base font-bold text-dinho-blue hover:text-dinho-orange hover:bg-gray-50 rounded-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a 
                  href="#contato"
                  className="block w-full text-center px-6 py-3 rounded-full font-bold text-white bg-dinho-orange hover:bg-dinho-orange-dark shadow-md"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Fale Conosco
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
