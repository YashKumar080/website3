import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-24 lg:py-40 bg-near-black px-6 lg:px-12 text-center text-white flex flex-col items-center justify-center">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="font-syne text-5xl md:text-7xl lg:text-8xl font-bold mb-6 lg:mb-8"
        >
          Got a project? <br className="hidden md:block" /> Let's talk.
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-inter text-lg lg:text-2xl text-gray-400 mb-12 lg:mb-16 max-w-2xl"
        >
          We take on a limited number of projects each month. Reach out early.
        </motion.p>

        <motion.a 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.4 }}
          href="mailto:hello@bloomstudio.com"
          className="bg-electric-purple text-white px-10 py-5 rounded-full font-syne text-xl lg:text-2xl font-bold flex items-center gap-3 hover:bg-electric-purple/90 transition-colors duration-300"
        >
          Start a Project <span>→</span>
        </motion.a>

        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-inter text-gray-500 mt-8 text-sm lg:text-base"
        >
          Or email us at{' '}
          <a href="mailto:hello@bloomstudio.com" className="text-white hover:text-electric-purple underline decoration-white/30 hover:decoration-electric-purple underline-offset-4 transition-all duration-300">
            hello@bloomstudio.com
          </a>
        </motion.p>
      </div>
    </section>
  );
};

export default Contact;
