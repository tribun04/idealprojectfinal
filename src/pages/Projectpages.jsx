import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, MapPin, ArrowRight } from 'lucide-react';

// 1. IMPORTATION DES 16 IMAGES DEPUIS SRC/ASSETS
import img1 from '../assets/1.jpeg';
import img2 from '../assets/2.jpeg';
import img3 from '../assets/3.jpeg';
import img4 from '../assets/4.jpeg';
import img5 from '../assets/5.jpeg';
import img6 from '../assets/6.jpeg';
import img7 from '../assets/7.jpeg';
import img8 from '../assets/8.jpeg';
import img9 from '../assets/9.jpeg';
import img10 from '../assets/10.jpeg';
import img11 from '../assets/11.jpeg';
import img12 from '../assets/12.jpeg';
import img13 from '../assets/13.jpeg';
import img14 from '../assets/14.jpeg';
import img15 from '../assets/15.jpeg';
import img16 from '../assets/16.jpeg';

const Projects = () => {
  const [filter, setFilter] = useState('Tous');

  const categories = ['Tous', 'Construction', 'Rénovation', 'Aménagement', 'Éco-Responsable', 'Industriel'];

  // 2. BASE DE DONNÉES DES PROJETS (Utilisant les 16 images)
  const projects = [
    { id: 1, title: "Villa Horizon", category: "Construction", location: "Annecy, France", image: img1 },
    { id: 2, title: "Chalet L'Alpage", category: "Rénovation", location: "Megève, France", image: img2 },
    { id: 3, title: "Loft Manufacture", category: "Aménagement", location: "Lyon, France", image: img3 },
    { id: 4, title: "Éco-Résidence Bois", category: "Éco-Responsable", location: "Chamonix, France", image: img4 },
    { id: 5, title: "Extension Verrière", category: "Construction", location: "Genève, Suisse", image: img5 },
    { id: 6, title: "Hôtel Le Sommet", category: "Rénovation", location: "Courchevel, France", image: img6 },
    { id: 7, title: "Siège Energenius", category: "Industriel", location: "Paris, France", image: img7 },
    { id: 8, title: "Villa Méditerranée", category: "Construction", location: "Cannes, France", image: img8 },
    { id: 9, title: "Appartement Haussmann", category: "Rénovation", location: "Bordeaux, France", image: img9 },
    { id: 10, title: "Bureau Design", category: "Aménagement", location: "Nantes, France", image: img10 },
    { id: 11, title: "Pavillon Durable", category: "Éco-Responsable", location: "Grenoble, France", image: img11 },
    { id: 12, title: "Usine Technopole", category: "Industriel", location: "Toulouse, France", image: img12 },
    { id: 13, title: "Domaine des Sens", category: "Construction", location: "Evian, France", image: img13 },
    { id: 14, title: "Refuge Moderne", category: "Rénovation", location: "Saint-Moritz, Suisse", image: img14 },
    { id: 15, title: "Penthouse Quartz", category: "Aménagement", location: "Monaco", image: img15 },
    { id: 16, title: "Campus Green", category: "Éco-Responsable", location: "Montpellier, France", image: img16 },
  ];

  const filteredProjects = filter === 'Tous' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <main className="bg-white min-h-screen overflow-x-hidden font-sans">
      
      {/* ── HEADER SECTION (IMMERSIVE) ── */}
      <section className="relative h-[85vh] w-full flex items-center mb-24 overflow-hidden bg-black">
        <motion.div 
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{ backgroundImage: `url(${img4})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-white" />

        <div className="relative z-10 container mx-auto px-6 lg:px-24 flex flex-col justify-center h-full">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-[#8B0000] font-bold tracking-[0.5em] uppercase text-[10px] md:text-xs mb-8"
          >
            Portfolio d'Excellence Ingénierie
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="text-6xl md:text-[9rem] font-light leading-[0.8] tracking-tighter text-white mb-8"
          >
            Nos <br />
            <span className="font-serif italic font-bold text-[#8B0000]">Réalisations.</span>
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="max-w-md border-l-2 border-[#8B0000] pl-8"
          >
            <p className="text-white/70 italic text-lg leading-relaxed font-light">
              "L'architecture est le témoin invisible de l'histoire et de l'innovation technique."
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── FILTERS SECTION ── */}
      <section className="container mx-auto px-6 lg:px-24 mb-20">
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 border-b border-gray-100 pb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-[11px] font-bold uppercase tracking-[0.25em] transition-all relative pb-4 ${
                filter === cat ? 'text-[#8B0000]' : 'text-gray-400 hover:text-black'
              }`}
            >
              {cat}
              {filter === cat && (
                <motion.div 
                  layoutId="activeFilter" 
                  className="absolute bottom-0 left-0 w-full h-[3px] bg-[#8B0000]" 
                />
              )}
            </button>
          ))}
        </div>
      </section>

      {/* ── PROJECTS GRID ── */}
      <section className="container mx-auto px-6 lg:px-24 mb-40">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-24">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.7, ease: [0.43, 0.13, 0.23, 0.96] }}
                className="group cursor-pointer"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-[1.5s] grayscale group-hover:grayscale-0 group-hover:scale-110"
                  />
                  
                  {/* Hover Elements */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  
                  <div className="absolute top-8 left-8">
                    <span className="bg-white text-black text-[9px] font-bold uppercase tracking-[0.2em] px-5 py-3 block group-hover:bg-[#8B0000] group-hover:text-white transition-colors duration-300">
                      {project.category}
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-10 group-hover:translate-y-0">
                    <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                      <Plus className="text-white" size={32} strokeWidth={1} />
                    </div>
                  </div>
                </div>

                {/* Text Content */}
                <div className="mt-10 flex justify-between items-start border-b border-gray-100 pb-8 group-hover:border-[#8B0000] transition-colors duration-500">
                  <div>
                    <h3 className="text-4xl font-serif italic font-bold text-gray-900 mb-3 group-hover:text-[#8B0000] transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center text-gray-400 gap-3">
                      <MapPin size={14} className="text-[#8B0000]" />
                      <span className="text-[11px] uppercase tracking-[0.2em] font-bold">{project.location}</span>
                    </div>
                  </div>
                  <div className="mt-2 w-14 h-14 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-[#8B0000] group-hover:text-white group-hover:border-[#8B0000] transition-all duration-500">
                    <ArrowUpRight size={24} strokeWidth={1.5} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ── FINAL CALL TO ACTION ── */}
      <section className="bg-[#0a0a0a] py-32 relative overflow-hidden">
        {/* Background Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25vw] font-black text-white/[0.02] pointer-events-none uppercase">
          Idéal
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white text-5xl md:text-7xl font-serif italic mb-10 leading-tight">
              Prêt à concevoir votre <br />
              <span className="text-[#8B0000] not-italic font-bold">Chef-d'œuvre ?</span>
            </h2>
            <p className="text-white/40 max-w-2xl mx-auto mb-16 uppercase tracking-[0.2em] text-[10px] md:text-xs font-bold leading-loose">
              De l'étude de sol à la remise des clés, bénéficiez d'un accompagnement sur-mesure et d'une expertise technique de premier ordre.
            </p>
            <button className="group bg-white text-black px-12 py-6 font-bold text-[11px] uppercase tracking-[0.4em] hover:bg-[#8B0000] hover:text-white transition-all flex items-center mx-auto shadow-2xl">
              Démarrer un projet <ArrowRight className="ml-4 group-hover:translate-x-3 transition-transform" size={20} />
            </button>
          </motion.div>
        </div>
      </section>

    </main>
  );
};

export default Projects;