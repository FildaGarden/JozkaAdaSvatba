import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { VENUE_NAME, VENUE_ADDRESS } from '../constants/weddingData';

const Venue = () => {
    return (
        <motion.section
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center py-24 px-6"
            id="venue"
        >
            <MapPin className="w-12 h-12 text-gold mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-serif mb-8 italic">Místo konání</h2>
            <p className="text-2xl font-semibold mb-2">{VENUE_NAME}</p>
            <p className="text-slate-600 mb-12 text-lg">{VENUE_ADDRESS}</p>
            <div className="aspect-video w-full rounded-3xl overflow-hidden bg-slate-100 shadow-xl border border-slate-200 group relative">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d743.4402034112727!2d16.781099561730713!3d49.20320693322434!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4712ed0006c8cc7f%3A0x55e780c97750a3b3!2zS3VsdHVybsOtIGTFr20!5e0!3m2!1scs!2scz!4v1776194285755!5m2!1scs!2scz"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <div className="absolute bottom-4 right-4">
                </div>
            </div>
        </motion.section>
    );
};

export default Venue;
