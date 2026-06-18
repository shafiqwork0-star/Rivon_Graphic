import { motion } from 'motion/react';

const LOGOS = [
  "Acme Corp", "GlobalTech", "Nexus", "Stark Ind", "Wayne Ent", "CyberDyne", "Umbrella", "Massive Dev"
];

export default function TrustedBy() {
  return (
    <section className="py-12 border-y border-white/5 relative z-20">
      <div className="container mx-auto px-6 max-w-7xl mb-6 flex justify-center">
        <span className="text-[10px] font-bold tracking-widest text-text-muted uppercase">
          Trusted by Industry Leaders
        </span>
      </div>
      
      {/* Infinite Scroll Container */}
      <div className="flex whitespace-nowrap relative">
        {/* We duplicate the list to create a seamless loop */}
        <motion.div 
          className="flex items-center gap-16 px-8"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
        >
          {[...LOGOS, ...LOGOS, ...LOGOS].map((name, i) => (
            <div key={i} className="flex items-center justify-center opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
              <span className="font-display font-bold text-2xl text-white">{name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
