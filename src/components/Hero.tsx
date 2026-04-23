import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { COUPLE_NAMES, WEDDING_DATE } from '../constants/weddingData';

const Hero = () => {
  const { scrollY } = useScroll();
  // Parallax effect: image moves 50% slower than scroll
  const y = useTransform(scrollY, [0, 500], [0, 250]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0.4]);

  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center text-white overflow-hidden">
      {/* Background Image with Parallax and Zoom */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat animate-subtle-zoom will-change-transform"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop')`,
          y,
          opacity
        }}
      >
        <div className="absolute inset-0 bg-slate-900/30 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-slate-900/20" />
      </motion.div>

      <div className="z-10 px-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <motion.span 
            initial={{ opacity: 0, letterSpacing: "0.2em" }}
            animate={{ opacity: 1, letterSpacing: "0.4em" }}
            transition={{ delay: 0.5, duration: 1.5 }}
            className="text-gold font-serif italic text-xl md:text-2xl mb-4 block uppercase"
          >
            Vítejte na naší svatbě
          </motion.span>
          
          <h1 className="text-6xl md:text-9xl font-serif mb-6 tracking-tighter drop-shadow-2xl">
            {COUPLE_NAMES}
          </h1>
          
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="w-12 h-px bg-gold/50" />
            <p className="text-lg md:text-xl font-light tracking-[0.4em] uppercase">
              {WEDDING_DATE}
            </p>
            <div className="w-12 h-px bg-gold/50" />
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer flex flex-col items-center gap-2 group pointer-events-auto"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] opacity-60 group-hover:opacity-100 transition-opacity">Scrollovat</span>
          <div className="animate-bounce">
            <ChevronDown className="w-5 h-5 text-gold" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
