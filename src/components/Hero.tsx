import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-12 overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-primary opacity-20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-accent opacity-10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div className="badge w-fit">
              <span className="badge-dot"></span>
              <span>Premium Design Agency</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.1]">
              Transform Your Brand Into a <br/>
              <span className="text-gradient">Visual Masterpiece</span>
            </h1>

            <p className="text-lg sm:text-xl max-w-xl leading-relaxed">
              We create stunning designs that attract customers, build trust, and grow your business. Apple-level aesthetics for ambitious brands.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn-primary flex items-center gap-2">
                Start Your Project <ArrowRight size={20} />
              </a>
              <a href="#portfolio" className="btn-secondary">
                Proof Inside
              </a>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-3xl font-display font-bold">500+</h4>
                <p className="text-xs text-text-muted uppercase tracking-tighter mt-1">Projects Delivered</p>
              </div>
              <div className="w-px h-12 bg-white/10"></div>
              <div>
                <h4 className="text-3xl font-display font-bold">98%</h4>
                <p className="text-xs text-text-muted uppercase tracking-tighter mt-1">Satisfaction Rate</p>
              </div>
              <div className="w-px h-12 bg-white/10 hidden sm:block"></div>
              <div className="hidden sm:block">
                <div className="flex text-amber-400 mb-1">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-xs text-text-muted uppercase tracking-tighter mt-1">5-Star Reviews</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Using the provided logo/hero image as the main visual */}
            <div className="relative rounded-3xl overflow-hidden glass p-4 aspect-[4/3] transform rotate-3">
              <img 
                src="https://storage.googleapis.com/aistudio-user-content/2818505a-3245-4149-9111-1193bda3efad/8a1622fb-6d0c-4bc3-aece-9e054ba9e5cb.jpeg" 
                alt="Creative Agency Design" 
                className="w-full h-full object-cover rounded-2xl"
              />
              {/* Floating elements */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 glass-card p-4 rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                    <Star size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">Top Rated</p>
                    <p className="text-xs text-text-muted">Design Agency</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
