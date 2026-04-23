import { Heart } from 'lucide-react';
import { COUPLE_NAMES } from '../constants/weddingData';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-slate-100 text-center text-slate-400 text-sm tracking-[0.3em] uppercase bg-white">
      {COUPLE_NAMES} 2026 • S LÁSKOU <Heart className="inline w-3 h-3 text-red-400 mx-1" />
    </footer>
  );
};

export default Footer;
