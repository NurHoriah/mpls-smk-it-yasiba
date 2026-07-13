import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { teachers } from '../data/teachers';

export const ProgramLeadersSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter for IDs 4, 5, 6
  const leaders = teachers.filter(t => ['4', '5', '6'].includes(t.id));

  const getInitials = (name: string) => {
    return name
      .replace(/[,.].*$/, '') 
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-[80vh] flex flex-col items-center justify-center py-24 px-6 md:px-12 lg:px-24"
    >
      <div className="w-full max-w-7xl mx-auto flex flex-col items-center z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16 flex flex-col items-center"
        >
          <div className="mb-6 px-4 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/5 backdrop-blur-md">
            <h2 className="text-xs md:text-sm tracking-[0.3em] text-blue-400 uppercase font-medium">
              Ketua Program
            </h2>
          </div>
          <h3 className="text-4xl md:text-5xl font-semibold tracking-tight text-white mb-4">
            Penggerak Kompetensi
          </h3>
          <p className="text-white/50 text-lg font-light max-w-2xl">
            Membimbing program keahlian menuju inovasi dan keunggulan.
          </p>
        </motion.div>

        <div className="w-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.1 }}
              className="grid grid-cols-3 gap-8 w-full"
            >
              {leaders.map((leader) => (
                <motion.div 
                  key={leader.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group relative rounded-[32px] p-[1px] overflow-hidden bg-gradient-to-b from-white/10 to-transparent hover:from-blue-500/30 hover:to-transparent transition-all duration-500 cursor-default"
                >
                  {/* Glow Effect behind card on hover */}
                  <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/10 blur-xl transition-all duration-500 z-0" />
                  
                  <div className="relative z-10 bg-[#060D1A]/90 backdrop-blur-2xl rounded-[31px] h-full flex flex-col overflow-hidden">
                    
                    {/* Portrait Area */}
                    <div className="relative w-full aspect-[4/5] overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A] via-transparent to-transparent z-10" />
                      
                      {leader.image ? (
                        <img 
                          src={leader.image} 
                          alt={leader.name} 
                          className="absolute inset-0 w-full h-full object-cover filter contrast-110 brightness-90 saturate-50 transition-transform duration-700 ease-out group-hover:scale-110 group-hover:saturate-100"
                          loading="lazy"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0F172A] to-[#1E3A8A]">
                          <span className="text-5xl font-bold text-white/30 tracking-tighter">
                            {getInitials(leader.name)}
                          </span>
                        </div>
                      )}

                      {/* Floating Badge on Image */}
                      <div className="absolute top-5 right-5 z-20 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <span className="text-[10px] uppercase tracking-wider text-white/80 font-medium">
                          {leader.position}
                        </span>
                      </div>
                    </div>
                    
                    {/* Content Area */}
                    <div className="p-8 flex flex-col flex-grow bg-gradient-to-b from-transparent to-[#060D1A]">
                      <h4 className="text-2xl font-semibold text-white tracking-tight mb-2 group-hover:text-blue-300 transition-colors duration-300">
                        {leader.name}
                        {leader.degree && (
                          <span className="text-sm ml-2 font-normal text-white/40">
                            {leader.degree}
                          </span>
                        )}
                      </h4>
                      
                      <p className="text-blue-400/80 font-medium text-sm mb-4">
                        {leader.subject}
                      </p>

                      {leader.address && (
                        <div className="flex items-start gap-2 mb-4">
                          <MapPin size={14} className="text-blue-400/60 mt-0.5 shrink-0" />
                          <p className="text-xs text-white/60 font-light leading-relaxed">
                            {leader.address}
                          </p>
                        </div>
                      )}

                      {leader.motto && (
                        <div className="mt-auto pt-6 border-t border-white/5">
                          <p className="text-sm text-white/50 italic leading-relaxed">
                            "{leader.motto}"
                          </p>
                        </div>
                      )}
                    </div>

                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
