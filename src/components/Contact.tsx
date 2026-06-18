import { Send, Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative z-10 overflow-hidden w-full">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-secondary opacity-10 blur-[150px] rounded-full pointer-events-none -translate-y-1/2" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="badge mb-6">
            <span className="badge-dot"></span>
            <span>Let's Talk</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold pb-4 tracking-tight">Ready to start your project?</h2>
          <p className="text-lg text-text-muted">Tell us about your goals and we'll get back to you with a custom proposal within 24 hours.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 glass-card p-8 md:p-12 border border-white/10 shadow-2xl relative">
          
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-3xl font-bold mb-2">Get in Touch</h3>
              <p className="text-text-muted">We love discussing new projects and creative challenges.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center shrink-0 border border-primary/30">
                  <Mail className="text-primary" size={20} />
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">Email us at</p>
                  <a href="mailto:hello@rivon.agency" className="text-lg font-bold hover:text-primary transition-colors">hello@rivon.agency</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center shrink-0 border border-secondary/30">
                  <Phone className="text-secondary" size={20} />
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">Call us</p>
                  <a href="tel:+15551234567" className="text-lg font-bold hover:text-secondary transition-colors">+1 (555) 123-4567</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center shrink-0 border border-accent/30">
                  <MapPin className="text-accent" size={20} />
                </div>
                <div>
                  <p className="text-sm text-text-muted mb-1">Visit our studio</p>
                  <p className="text-lg font-bold">100 Creative Way<br/>San Francisco, CA 94103</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-text-muted mb-2">First Name</label>
                  <input type="text" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary shadow-inner" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-text-muted mb-2">Last Name</label>
                  <input type="text" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary shadow-inner" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-text-muted mb-2">Email Address</label>
                <input type="email" className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary shadow-inner" placeholder="john@company.com" />
              </div>

              <div>
                <label className="block text-sm font-bold text-text-muted mb-2">Project Interests</label>
                <select className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white appearance-none focus:outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary shadow-inner">
                  <option>Brand Identity</option>
                  <option>Packaging Design</option>
                  <option>Website Design</option>
                  <option>Marketing Materials</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-text-muted mb-2">Project Details</label>
                <textarea rows={4} className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none focus:ring-1 focus:ring-primary shadow-inner" placeholder="Tell us about your project..." />
              </div>

              <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
