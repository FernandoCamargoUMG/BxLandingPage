import { useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-lg border-b border-yellow-400/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/50">
              <div className="w-6 h-6 rounded-full border-2 border-yellow-400 animate-spin" style={{ animationDuration: '3s' }}></div>
            </div>
            <span className="text-white uppercase tracking-wider">Los Bladers Guatemala</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection('reglas')}
              className="text-gray-300 hover:text-yellow-400 transition-colors uppercase tracking-wider"
            >
              Reglas
            </button>
            <button
              onClick={() => scrollToSection('informacion')}
              className="text-gray-300 hover:text-yellow-400 transition-colors uppercase tracking-wider"
            >
              Información
            </button>
            <button
              onClick={() => scrollToSection('eventos')}
              className="text-gray-300 hover:text-yellow-400 transition-colors uppercase tracking-wider"
            >
              Eventos
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden py-4 border-t border-yellow-400/30"
          >
            <button
              onClick={() => scrollToSection('reglas')}
              className="block w-full text-left px-4 py-2 text-gray-300 hover:text-yellow-400 hover:bg-gray-900/50 transition-colors uppercase tracking-wider"
            >
              Reglas
            </button>
            <button
              onClick={() => scrollToSection('informacion')}
              className="block w-full text-left px-4 py-2 text-gray-300 hover:text-yellow-400 hover:bg-gray-900/50 transition-colors uppercase tracking-wider"
            >
              Información
            </button>
            <button
              onClick={() => scrollToSection('eventos')}
              className="block w-full text-left px-4 py-2 text-gray-300 hover:text-yellow-400 hover:bg-gray-900/50 transition-colors uppercase tracking-wider"
            >
              Eventos
            </button>
          </motion.div>
        )}
      </div>
    </nav>
  );
}