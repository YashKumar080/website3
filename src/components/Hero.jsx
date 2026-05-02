import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.6, 0.05, -0.01, 0.9],
      },
    },
  };

  const marqueeText = "NOVA BRANDS  •  KIRA CO  •  PULSE MEDIA  •  TERRA  •  APEX STUDIO  •  DRIFT AGENCY  •  ";

  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden bg-off-white">
      <div className="max-w-screen-2xl mx-auto px-6 lg:px-12 w-full flex-grow flex flex-col justify-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-6"
        >
          <h1 className="font-syne tracking-tight leading-[1.05] flex flex-col">
            <motion.span variants={itemVariants} className="text-5xl md:text-7xl lg:text-[110px] font-light text-near-black">
              We Make
            </motion.span>
            <motion.span variants={itemVariants} className="text-6xl md:text-8xl lg:text-[130px] font-bold italic text-electric-purple -mt-2 lg:-mt-6">
              Brands
            </motion.span>
            <motion.span variants={itemVariants} className="text-5xl md:text-7xl lg:text-[110px] font-bold text-near-black -mt-2 lg:-mt-4">
              Unforgettable.
            </motion.span>
          </h1>

          <motion.p
            variants={itemVariants}
            className="font-inter text-sm md:text-base lg:text-lg text-gray-500 uppercase tracking-[0.3em] mt-4 lg:mt-8 font-medium"
          >
            Branding. Web. Motion. Strategy.
          </motion.p>

          <motion.a
            variants={itemVariants}
            href="#work"
            className="group flex items-center gap-2 mt-8 lg:mt-12 text-electric-purple font-syne text-xl lg:text-2xl font-bold"
          >
            <span className="relative overflow-hidden">
              <span className="block group-hover:-translate-y-full transition-transform duration-300 ease-in-out">
                See Our Work
              </span>
              <span className="absolute inset-0 block translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out underline decoration-2 underline-offset-4">
                See Our Work
              </span>
            </span>
            <span className="group-hover:translate-y-1 transition-transform duration-300">↓</span>
          </motion.a>
        </motion.div>
      </div>

      {/* Marquee Section */}
      <div className="absolute bottom-8 w-full overflow-hidden border-t border-near-black/10 pt-6">
        <div className="flex whitespace-nowrap animate-marquee">
          <div className="flex gap-16 font-inter text-sm md:text-base tracking-[0.2em] uppercase font-semibold text-near-black px-8">
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
