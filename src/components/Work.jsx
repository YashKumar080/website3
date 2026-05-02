import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'Nova Rebrand',
    category: 'Brand Identity',
    watermark: 'NOVA',
  },
  {
    id: 2,
    title: 'Pulse Campaign',
    category: 'Digital Marketing',
    watermark: 'PULSE',
  },
  {
    id: 3,
    title: 'Kira Co Website',
    category: 'Web Design',
    watermark: 'KIRA',
  },
  {
    id: 4,
    title: 'Drift Motion',
    category: 'Motion Design',
    watermark: 'DRIFT',
  },
];

const Work = () => {
  return (
    <section id="work" className="py-24 lg:py-40 bg-off-white px-6 lg:px-12">
      <div className="max-w-screen-2xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-syne text-5xl md:text-7xl lg:text-8xl font-bold text-near-black mb-16 lg:mb-24"
        >
          Selected Work
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col gap-6"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] bg-near-black overflow-hidden flex items-center justify-center">
                {/* Watermark Placeholder */}
                <span className="font-syne text-6xl md:text-8xl lg:text-[120px] font-bold text-white/10 select-none">
                  {project.watermark}
                </span>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-electric-purple/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <span className="font-syne text-white text-2xl lg:text-3xl font-bold flex items-center gap-2">
                      View Project <span className="text-3xl group-hover:translate-x-2 transition-transform duration-300">→</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="flex flex-col gap-2">
                <h3 className="font-syne text-2xl lg:text-3xl font-bold text-near-black group-hover:text-electric-purple transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="font-inter text-gray-500 text-sm lg:text-base font-medium tracking-wide uppercase">
                  {project.category}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
