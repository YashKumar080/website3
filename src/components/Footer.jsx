import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-near-black text-white pt-12 pb-8 px-6 lg:px-12 border-t border-white/10">
      <div className="max-w-screen-2xl mx-auto flex flex-col items-center">
        {/* Large Logo */}
        <div className="font-syne text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter mb-12 text-center text-white/5 select-none relative">
          <span className="absolute inset-0 flex items-center justify-center text-white">BLOOM STUDIO</span>
          BLOOM STUDIO
        </div>

        {/* Social Icons */}
        <div className="flex gap-8 mb-16">
          <a href="#" className="text-white hover:text-electric-purple transition-colors duration-300" aria-label="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="#" className="text-white hover:text-electric-purple transition-colors duration-300" aria-label="Dribbble">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.64-.32-8.94 2.83-1.88 2.6-2.58 6.04-2.12 8.16"></path></svg>
          </a>
          <a href="#" className="text-white hover:text-electric-purple transition-colors duration-300" aria-label="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 font-inter text-sm md:text-base border-t border-white/10 pt-8">
          <p>© 2025 Bloom Studio. All rights reserved.</p>
          <p>
            Website by{' '}
            <a 
              href="https://yashkumar.netlify.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-white hover:text-electric-purple underline decoration-white/30 hover:decoration-electric-purple underline-offset-4 transition-all duration-300"
            >
              Yash Kumar
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
