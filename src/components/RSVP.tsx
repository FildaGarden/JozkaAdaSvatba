import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Mail, CheckCircle } from 'lucide-react';
import type { RSVPFormData } from '../types';
import { useState } from 'react';

const RSVP = () => {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<RSVPFormData>();

  const onSubmit = (data: RSVPFormData) => {
    console.log('Form data:', data);
    // Simulate API call
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="bg-[#0f172a] text-white py-24 px-6 min-h-[500px] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <CheckCircle className="w-16 h-16 text-gold mx-auto mb-6" />
          <h2 className="text-4xl font-serif mb-4 italic">Děkujeme!</h2>
          <p className="text-slate-300">Vaše potvrzení bylo úspěšně odesláno.</p>
          <button 
            onClick={() => setSubmitted(false)}
            className="mt-8 text-gold hover:underline"
          >
            Poslat další
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section className="bg-[#0f172a] text-white py-24 px-6" id="rsvp">
      <div className="max-w-2xl mx-auto text-center">
        <Mail className="w-12 h-12 text-gold mx-auto mb-6" />
        <h2 className="text-4xl md:text-5xl font-serif mb-8 italic">Potvrďte účast</h2>
        <p className="text-slate-300 mb-12">Prosíme o potvrzení účasti do konce června.</p>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 text-left">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="relative group">
              <label className="block text-xs font-semibold mb-2 uppercase tracking-[0.2em] text-slate-400 group-focus-within:text-gold transition-colors">
                Jméno a Příjmení
              </label>
              <input 
                {...register('name', { required: true })}
                type="text" 
                className={`w-full bg-transparent border-b ${errors.name ? 'border-red-500' : 'border-slate-700'} py-2 focus:border-gold outline-none transition-colors text-lg`}
                placeholder="Vaše jméno"
              />
              {errors.name && <span className="text-red-500 text-xs mt-1">Jméno je povinné</span>}
            </div>

            <div className="relative group">
              <label className="block text-xs font-semibold mb-2 uppercase tracking-[0.2em] text-slate-400 group-focus-within:text-gold transition-colors">
                Počet hostů
              </label>
              <select 
                {...register('guests')}
                className="w-full bg-transparent border-b border-slate-700 py-2 focus:border-gold outline-none transition-colors text-lg appearance-none cursor-pointer"
              >
                <option value="1" className="text-black">1 osoba</option>
                <option value="2" className="text-black">2 osoby</option>
                <option value="3" className="text-black">3+ osoby</option>
              </select>
            </div>
          </div>

          <div className="relative group">
            <label className="block text-xs font-semibold mb-2 uppercase tracking-[0.2em] text-slate-400 group-focus-within:text-gold transition-colors">
              Vzkaz (volitelné)
            </label>
            <textarea 
              {...register('message')}
              className="w-full bg-transparent border-b border-slate-700 py-2 focus:border-gold outline-none transition-colors h-24 resize-none text-lg" 
              placeholder="Např. dietní omezení nebo vzkaz pro nás"
            />
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-gold hover:bg-yellow-600 text-slate-900 font-bold py-5 rounded-full transition-all duration-300 shadow-lg shadow-gold/20 uppercase tracking-[0.3em] mt-8 text-sm"
          >
            Odeslat potvrzení
          </motion.button>
        </form>
      </div>
    </section>
  );
};

export default RSVP;
