import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <div className="badge mb-6">
            <span className="badge-dot"></span>
            <span>Knowledge Base</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold pb-4 tracking-tight">Frequently Asked Questions</h2>
          <p className="text-lg text-text-muted">Everything you need to know about working with us.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, index) => (
            <div key={index} className="glass-card overflow-hidden">
              <button 
                className="w-full text-left p-6 flex justify-between items-center bg-transparent appearance-none border-none outline-none focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-lg">{faq.question}</span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 shrink-0 ml-4 ${openIndex === index ? 'bg-primary text-white' : 'bg-surface text-text-muted'}`}>
                  <ChevronDown 
                    className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} 
                    size={16} 
                  />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-text-muted leading-relaxed text-sm">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
