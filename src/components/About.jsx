import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '47+', label: 'Projects Completed' },
  { value: '100%', label: 'Client Retention' },
  { value: '4.9★', label: 'Average Rating' },
];

const About = () => {
  return (
    <section id="about" className="py-24 lg:py-40 bg-off-white px-6 lg:px-12">
      <div className="max-w-screen-2xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24">
        {/* Left Stats */}
        <div className="lg:w-1/2 flex flex-col gap-12 lg:gap-16">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col"
            >
              <span className="font-syne text-6xl md:text-7xl lg:text-[100px] font-bold text-near-black leading-none">
                {stat.value}
              </span>
              <span className="font-inter text-lg lg:text-xl text-gray-500 font-medium mt-2 md:mt-4">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Right Text */}
        <div className="lg:w-1/2 flex flex-col justify-center gap-8 lg:gap-12">
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="font-inter text-2xl md:text-3xl lg:text-4xl leading-tight md:leading-snug lg:leading-snug text-near-black font-medium"
          >
            We're a small studio that punches above our weight. We work with founders, brands, and teams who want to stand out — not blend in. Every project gets our full attention.
          </motion.p>
          <motion.a 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            href="#" 
            className="inline-flex items-center gap-2 text-electric-purple font-syne text-xl lg:text-2xl font-bold w-fit group"
          >
            <span className="relative overflow-hidden">
              <span className="block group-hover:-translate-y-full transition-transform duration-300 ease-in-out">
                Meet the Team
              </span>
              <span className="absolute inset-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out underline decoration-2 underline-offset-4">
                Meet the Team
              </span>
            </span>
            <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default About;
