import { motion } from 'framer-motion';
import { Heart, Calendar, Camera } from 'lucide-react';
import { SCHEDULE } from '../constants/weddingData';

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'heart': return <Heart className="w-8 h-8" />;
    case 'calendar': return <Calendar className="w-8 h-8" />;
    case 'camera': return <Camera className="w-8 h-8" />;
    default: return <Heart className="w-8 h-8" />;
  }
};

const Schedule = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="bg-slate-50 py-24 px-6" id="schedule">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-16 italic">Program dne</h2>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-12"
        >
          {SCHEDULE.map((item, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 text-center transition-shadow hover:shadow-md"
            >
              <div className="text-gold flex justify-center mb-4">{getIcon(item.icon)}</div>
              <h3 className="text-xl font-semibold mb-2">{item.time}</h3>
              <p className="text-slate-500 font-medium uppercase tracking-widest text-sm">{item.event}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Schedule;
