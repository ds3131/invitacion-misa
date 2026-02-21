import React from 'react'
import { MapPin, Calendar, Clock, ExternalLink } from 'lucide-react'
import { motion } from 'framer-motion'
import luisaPhoto from './assets/luisa.jpg'
import invitationBg from './assets/invitation_bg.jpg'
import doveImage from './assets/dove.png'

const Cloud = ({ delay, duration, top, size, opacity }) => (
  <motion.div
    initial={{ x: '-120%' }}
    animate={{ x: '120vw' }}
    transition={{
      duration: duration,
      repeat: Infinity,
      delay: delay,
      ease: "linear"
    }}
    className="absolute pointer-events-none"
    style={{ top: `${top}%` }}
  >
    <div className="relative" style={{ width: `${size}px`, height: `${size * 0.5}px` }}>
      {/* Multiple overlapping circles to form a cloud shape */}
      <div
        className="absolute bg-white rounded-full blur-2xl"
        style={{ width: '60%', height: '80%', left: '0', top: '20%', opacity: opacity }}
      />
      <div
        className="absolute bg-white rounded-full blur-2xl"
        style={{ width: '70%', height: '90%', left: '20%', top: '0', opacity: opacity + 0.1 }}
      />
      <div
        className="absolute bg-white rounded-full blur-2xl"
        style={{ width: '60%', height: '80%', left: '40%', top: '20%', opacity: opacity }}
      />
    </div>
  </motion.div>
)

function App() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden sky-gradient flex items-center justify-center p-4">
      {/* Animated Clouds Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Cloud delay={0} duration={80} top={5} size={350} opacity={0.5} />
        <Cloud delay={20} duration={100} top={15} size={500} opacity={0.3} />
        <Cloud delay={40} duration={70} top={40} size={300} opacity={0.4} />
        <Cloud delay={10} duration={120} top={65} size={550} opacity={0.2} />
        <Cloud delay={30} duration={90} top={80} size={400} opacity={0.5} />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-lg glass rounded-[2.5rem] p-8 md:p-12 shadow-2xl overflow-hidden"
      >
        {/* Decorative background image overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-10 mix-blend-overlay">
          <img src={invitationBg} alt="" className="w-full h-full object-cover" />
        </div>

        <div className="relative z-10 text-center">
          {/* Profile Image */}
          <div className="flex justify-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
              className="relative"
            >
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-full border-[2px] border-[#D4AF37]/60 p-1.5 shadow-xl bg-white/50 backdrop-blur-sm">
                <img
                  src={luisaPhoto}
                  alt="Luisa Otazú Dávila"
                  className="w-full h-full object-cover rounded-full grayscale-[20%] sepia-[10%] hover:grayscale-0 transition-all duration-700"
                />
              </div>
              {/* Golden glow */}
              <div className="absolute -inset-4 rounded-full bg-[#D4AF37]/5 animate-pulse blur-2xl -z-10"></div>
            </motion.div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <header>
              <h2 className="text-sm md:text-base uppercase tracking-[0.2em] text-gray-500 font-bungee mb-2">
                Misa de Honras
              </h2>
              <p className="text-gray-400 font-light italic text-sm">6 Meses de tu partida</p>
              <div className="h-px w-20 bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent mx-auto mt-4"></div>
            </header>

            <main className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-serif text-gray-800 leading-tight">
                Luisa Otazú Dávila
              </h1>

              <p className="text-gray-600 max-w-sm mx-auto text-xl md:text-2xl font-cursive leading-relaxed">
                "Seis meses han pasado desde que tu luz se mudó al cielo, pero tu recuerdo sigue fluyendo en nosotros como una brisa eterna. Te extrañamos y te honramos, Abuela Luisa."
              </p>

              <div className="grid grid-cols-1 gap-5 pt-4">
                <div className="flex items-center justify-center space-x-3 text-gray-700 group">
                  <Calendar size={18} className="text-[#D4AF37] opacity-80 group-hover:scale-110 transition-transform" />
                  <span className="font-bold tracking-wide">3 de marzo de 2026</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-gray-700 group">
                  <Clock size={18} className="text-[#D4AF37] opacity-80 group-hover:scale-110 transition-transform" />
                  <span className="font-bold tracking-wide">7:00 PM</span>
                </div>
                <div className="flex items-center justify-center space-x-3 text-gray-700 group">
                  <MapPin size={18} className="text-[#D4AF37] opacity-80 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-balance px-4 tracking-tight">
                    Templo Parroquial <br /> Nuestra Señora de las Victorias
                  </span>
                </div>
              </div>
            </main>

            <footer className="pt-8 relative flex items-center justify-center">
              <motion.a
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.9)" }}
                whileTap={{ scale: 0.95 }}
                href="https://maps.app.goo.gl/Gw53K8zm4W3rKeUKA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-white/70 border border-[#D4AF37]/20 text-gray-700 px-10 py-3.5 rounded-full transition-all duration-300 shadow-sm hover:shadow-lg group relative z-10"
              >
                <span className="font-light tracking-widest text-sm">UBICACIÓN</span>
                <ExternalLink size={14} className="text-[#D4AF37] opacity-70 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.a>

              {/* Dove image next to the button */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
                transition={{
                  opacity: { duration: 1 },
                  x: { duration: 1 },
                  y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute left-[calc(50%+100px)] md:left-[calc(50%+120px)] w-16 h-16 md:w-20 md:h-20 pointer-events-none"
              >
                <img src={doveImage} alt="Paloma de la paz" className="w-full h-full object-contain drop-shadow-md" />
              </motion.div>
            </footer>
          </div>
        </div>

        {/* Floating cross icon from background or decoration */}
        <div className="absolute top-6 right-8 opacity-10 rotate-12">
          <svg width="40" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-[#D4AF37]">
            <path d="M12 2v20M5 7h14" />
          </svg>
        </div>
      </motion.div>
    </div>
  )
}

export default App
