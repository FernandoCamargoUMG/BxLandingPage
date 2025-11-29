import { motion } from 'motion/react';
import { Instagram, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-primary/30">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <div className="flex items-center gap-3 mb-3 justify-center md:justify-start">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-900 to-primary flex items-center justify-center shadow-lg shadow-primary/50">
                <div className="w-6 h-6 rounded-full border-2 border-primary animate-spin" style={{ animationDuration: '3s' }}></div>
              </div>
              <span className="text-white uppercase tracking-wider">Los Bladers Guatemala y Deckbox.</span>
            </div>
            <p className="text-gray-400 text-sm">
                © Todos los derechos reservados.
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4"
          >
            <a
              href="https://www.instagram.com/losbladersguatemala?igsh=MXhqNXBoc2xucm93cA"
              className="w-12 h-12 rounded-full bg-gray-900 hover:bg-gradient-to-br hover:from-green-600 hover:to-primary hover:shadow-lg hover:shadow-primary/50 flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            >
              <Instagram className="w-6 h-6 text-white" />
            </a>
            <a
              href="https://www.facebook.com/share/g/17HzwXw68u/"
              className="w-12 h-12 rounded-full bg-gray-900 hover:bg-gradient-to-br hover:from-primary hover:to-green-400 hover:shadow-lg hover:shadow-primary/50 flex items-center justify-center transition-all duration-300 transform hover:scale-110"
            >
              <Facebook className="w-6 h-6 text-white" />
            </a>
          </motion.div>
        </div>

        {/* Bottom decorative line */}
        <div className="mt-8 h-1 w-full bg-gradient-to-r from-green-900 via-primary to-green-900 rounded-full opacity-50"></div>
      </div>
    </footer>
  );
}
