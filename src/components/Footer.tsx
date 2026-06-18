import { NAV_LINKS } from '../data';
import { Twitter, Instagram, Linkedin, Dribbble } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-20 pt-20 pb-10 border-t border-white/5 bg-background/50 backdrop-blur-3xl overflow-hidden">
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-primary opacity-10 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center text-white font-bold text-xl">
                R
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">Rivon<span className="text-primary">Studio</span></span>
            </a>
            <p className="text-text-muted text-sm leading-relaxed mb-6">
              A premium graphic design agency crafting memorable identities, packaging, and digital experiences for ambitious brands.
            </p>
            <div className="flex items-center gap-4 text-text-muted">
              <a href="#" className="hover:text-primary transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-primary transition-colors"><Dribbble size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white text-lg">Services</h4>
            <ul className="space-y-3 text-sm text-text-muted">
              <li><a href="#" className="hover:text-primary transition-colors">Brand Identity</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Packaging Design</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Website UI/UX</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Social Media Assets</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Print & Editorial</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white text-lg">Company</h4>
            <ul className="space-y-3 text-sm text-text-muted">
              {NAV_LINKS.map(link => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-primary transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white text-lg">Newsletter</h4>
            <p className="text-sm text-text-muted mb-4">Subscribe to receive design insights and agency updates.</p>
            <div className="flex">
              <input type="email" placeholder="Your email address" className="w-full bg-white/5 border border-white/10 rounded-l-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary shadow-inner" />
              <button className="bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-r-xl text-sm font-bold transition-colors shadow-lg shadow-primary/20">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-text-muted">
          <p>© {new Date().getFullYear()} RivonStudio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
