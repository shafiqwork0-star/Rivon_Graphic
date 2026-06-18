import { motion } from 'motion/react';

const STEPS = [
  { num: '01', title: 'Discovery', desc: 'Understanding your brand, audience, and goals.' },
  { num: '02', title: 'Research', desc: 'Analyzing competitors and market trends.' },
  { num: '03', title: 'Design', desc: 'Crafting pixel-perfect, premium visual concepts.' },
  { num: '04', title: 'Feedback', desc: 'Iterating based on your strategic input.' },
  { num: '05', title: 'Delivery', desc: 'Handing over final assets and guidelines.' },
];

export default function Process() {
  return (
    <section id="process" className="py-24 border-y border-white/5 relative z-10 w-full overflow-hidden">
      {/* Background gradients for this section */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-primary opacity-10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="badge mb-6">
            <span className="badge-dot"></span>
            <span>How We Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold pb-4 tracking-tight">Our Streamlined Process</h2>
          <p className="text-lg text-text-muted">A transparent, collaborative workflow designed to produce extraordinary results without the headache.</p>
        </div>

        <div className="flex flex-col md:flex-row relative justify-between gap-8 md:gap-4">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-[45px] left-[10%] w-[80%] h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20" />
          
          {STEPS.map((step, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              key={step.num} 
              className="relative flex flex-col items-center text-center max-w-[200px] mx-auto z-10"
            >
              <div className="w-24 h-24 rounded-full glass flex items-center justify-center font-display text-2xl font-bold mb-6 border border-white/10 text-white shadow-2xl relative">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-secondary/20"></div>
                <span className="relative z-10">{step.num}</span>
              </div>
              <h4 className="text-xl font-bold mb-2">{step.title}</h4>
              <p className="text-sm text-text-muted">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
