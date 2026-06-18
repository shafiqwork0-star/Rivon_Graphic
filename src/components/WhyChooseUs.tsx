import { motion } from 'motion/react';
import { Target, Zap, RotateCcw, Headphones, TrendingUp, Gem } from 'lucide-react';

const REASONS = [
  { title: "Creative Excellence", icon: Gem, desc: "Award-winning quality that sets you apart." },
  { title: "Fast Delivery", icon: Zap, desc: "Agile processes ensuring rapid turnarounds." },
  { title: "Unlimited Revisions", icon: RotateCcw, desc: "We design until you are 100% satisfied." },
  { title: "Dedicated Support", icon: Headphones, desc: "Direct access to our senior design team." },
  { title: "Proven Conversions", icon: TrendingUp, desc: "Designs engineered to drive ROI." },
  { title: "Industry Expertise", icon: Target, desc: "Deep knowledge across diverse sectors." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative z-10 w-full overflow-hidden">
      {/* Background gradients for this section */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-secondary opacity-10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <div className="badge mb-6">
              <span className="badge-dot"></span>
              <span>The Advantage</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.1] mb-6">
              Why leading brands choose <span className="text-gradient">Rivon</span>
            </h2>
            <p className="text-lg text-text-muted mb-8 max-w-md">
              We aren't just order-takers. We are strategic partners invested in your growth, combining stunning aesthetics with conversion-focused design principles.
            </p>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-secondary to-primary p-0.5">
                <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                  <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-tr from-secondary to-primary">10+</span>
                </div>
              </div>
              <div>
                <p className="font-bold">Years of Experience</p>
                <p className="text-sm text-text-muted">Mastering the craft of design.</p>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {REASONS.map((reason, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="glass-card p-6"
              >
                <div className="w-10 h-10 mb-4 rounded-xl flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/5">
                  <reason.icon className="text-secondary" size={20} />
                </div>
                <h4 className="font-bold mb-2">{reason.title}</h4>
                <p className="text-sm text-text-muted">{reason.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
