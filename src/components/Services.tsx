import { SERVICES } from '../data';
import * as Icons from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge mb-6">
            <span className="badge-dot"></span>
            <span>Our Expertise</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold pb-4 tracking-tight">Services we provide</h2>
          <p className="text-lg text-text-muted">We deliver end-to-end design solutions that elevate your brand across every touchpoint.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((item, index) => {
            // @ts-ignore
            const Icon = Icons[item.iconName] || Icons.Code;
            
            return (
              <div key={item.id} className="glass-card p-8 group">
                <div className={`w-14 h-14 rounded-2xl mb-6 flex items-center justify-center bg-gradient-to-tr ${index % 2 === 0 ? 'from-primary to-secondary' : 'from-accent to-primary'}`}>
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {item.description}
                </p>
                <div className="mt-6 flex items-center text-sm font-semibold text-white/50 group-hover:text-primary transition-colors cursor-pointer">
                  Learn more <Icons.ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
