import { motion } from 'motion/react';
import reglasBg from '@/assets/reglass.jpg';
import infoBg from '@/assets/info.jpg';
import eventosBg from '@/assets/eventos.jpg';
import comprarBg from '@/assets/compra.jpg';
import '@/styles/InfoSections.css';

export function InfoSections() {
  return (
    <div className="relative py-20">
      <div className="container mx-auto px-4">
        {/* First Row - Reglas & Información */}
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {/* Reglas */}
          <motion.div
            id="reglas"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="info-section"
          >
            <img 
              src={reglasBg} 
              alt="Reglas" 
            />
            <div className="info-section-overlay"></div>
            <div className="relative h-full flex items-center justify-center">
              <h2 className="info-section-title">Reglas</h2>
            </div>
          </motion.div>

          {/* Información */}
          <motion.div
            id="informacion"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="info-section"
          >
            <img 
              src={infoBg} 
              alt="Información" 
            />
            <div className="info-section-overlay"></div>
            <div className="relative h-full flex items-center justify-center">
              <h2 className="info-section-title">Información</h2>
            </div>
          </motion.div>
        </div>

        {/* Second Row - Eventos & Donde Comprar */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Eventos */}
          <motion.div
            id="eventos"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="info-section"
          >
            <img 
              src={eventosBg} 
              alt="Eventos" 
            />
            <div className="info-section-overlay"></div>
            <div className="relative h-full flex items-center justify-center">
              <h2 className="info-section-title">Eventos</h2>
            </div>
          </motion.div>

          {/* Donde Comprar */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="info-section"
          >
            <img 
              src={comprarBg} 
              alt="Donde Comprar" 
            />
            <div className="info-section-overlay"></div>
            <div className="relative h-full flex items-center justify-center">
              <h2 className="info-section-title">¿Donde Comprar?</h2>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
