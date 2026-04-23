import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { STORY_TEXT } from '../constants/weddingData';

const Story = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-24 px-6 max-w-4xl mx-auto text-center"
      id="story"
    >
      <Heart className="w-12 h-12 text-gold mx-auto mb-6" />
      <h2 className="text-4xl md:text-5xl font-serif mb-8 italic">Náš příběh</h2>
      <p className="text-lg md:text-xl leading-relaxed text-slate-600 mb-6">
        {STORY_TEXT.intro}
      </p>
      <p className="text-lg md:text-xl leading-relaxed text-slate-600">
        {STORY_TEXT.conclusion}
      </p>
    </motion.section>
  );
};

export default Story;
