import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    num: '01',
    title: 'Brand Identity',
    description: 'Logos, color systems, typography, and the full visual language that makes your brand recognisable anywhere.',
  },
  {
    num: '02',
    title: 'Web Design & Development',
    description: 'Beautiful, fast websites that convert visitors into customers. Built to perform, designed to impress.',
  },
  {
    num: '03',
    title: 'Motion & Animation',
    description: 'Bring your brand to life with scroll animations, video intros, and interactive experiences.',
  },
  {
    num: '04',
    title: 'Strategy & Positioning',
    description: 'We help you figure out who you are, who you\'re for, and how to say it in a way that sticks.',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 lg:py-40 bg-near-black px-6 lg:px-12 text-white">
      <div className="max-w-screen-2xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-syne text-5xl md:text-7xl lg:text-8xl font-bold mb-16 lg:mb-24"
        >
          What We Do
        </motion.h2>

        <div className="flex flex-col border-t border-white/10">
          {services.map((service, index) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col md:flex-row gap-6 md:gap-12 lg:gap-24 py-12 md:py-16 border-b border-white/10 hover:bg-white/5 transition-colors duration-500 px-4 md:px-8 -mx-4 md:-mx-8"
            >
              <div className="flex items-start md:w-1/3 gap-8">
                <span className="font-syne text-xl md:text-2xl font-bold text-electric-purple mt-1 md:mt-2">
                  {service.num}
                </span>
                <h3 className="font-syne text-3xl md:text-4xl lg:text-5xl font-bold">
                  {service.title}
                </h3>
              </div>
              <div className="md:w-2/3 flex items-center">
                <p className="font-inter text-gray-400 text-lg lg:text-xl leading-relaxed max-w-2xl group-hover:text-gray-300 transition-colors duration-500">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
