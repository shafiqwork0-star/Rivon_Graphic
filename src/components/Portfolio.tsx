import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Maximize2, X } from 'lucide-react';

const CATEGORIES = ['All', 'Packaging', 'Logo Design', 'Marketing', 'Social Media', 'Branding'];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const filteredProjects = filter === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="badge mb-6">
              <span className="badge-dot"></span>
              <span>Our Portfolio</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold pb-4 tracking-tight">Our Latest Work</h2>
            <p className="text-lg text-text-muted">A selection of premium projects we've recently launched for exceptional brands.</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                  filter === cat 
                    ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                    : 'bg-white/5 border border-white/10 text-text-muted hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={project.id}
                className="group relative rounded-3xl overflow-hidden cursor-pointer border border-white/5"
                onClick={() => setSelectedImg(project.imageUrl)}
              >
                <div className="aspect-auto bg-surface">
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[10px] text-accent font-bold uppercase tracking-wider mb-1">{project.category}</span>
                  <h3 className="text-xl font-bold text-white flex justify-between items-center">
                    {project.title}
                    <Maximize2 size={20} className="opacity-0 group-hover:opacity-100 transition-opacity delay-100" />
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal image preview */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-12"
            onClick={() => setSelectedImg(null)}
          >
            <button className="absolute top-6 right-6 p-2 glass rounded-full hover:bg-white/10 transition-colors">
              <X size={24} />
            </button>
            <img 
              src={selectedImg} 
              alt="Project preview" 
              className="max-w-full max-h-full rounded-lg shadow-2xl object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
