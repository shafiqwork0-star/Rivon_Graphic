import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-16">
          <div className="badge mb-6">
            <span className="badge-dot"></span>
            <span>Testimonials</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold pb-4 tracking-tight">What Our Clients Say</h2>
          <p className="text-lg text-text-muted">Don't just take our word for it.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              key={t.id} 
              className="glass-card p-8 flex flex-col h-full"
            >
              <Quote className="text-primary/20 mb-6" size={40} />
              
              <div className="flex text-amber-400 mb-4">
                {[...Array(t.rating)].map((_, idx) => <Star key={idx} size={16} fill="currentColor" />)}
              </div>
              
              <p className="text-lg leading-relaxed flex-grow mb-8 text-text-muted">"{t.content}"</p>
              
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg text-white bg-gradient-to-tr ${i % 2 === 0 ? 'from-primary to-accent' : 'from-accent to-secondary'}`}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold">{t.name}</h4>
                  <p className="text-sm text-text-muted">{t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
