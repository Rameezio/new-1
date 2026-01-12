import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-light-navy"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-golden rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-golden rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse animation-delay-2000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Greeting */}
          <p className="text-golden text-lg sm:text-xl mb-4 font-sans font-medium animate-fade-in">
            Hi, my name is
          </p>
          
          {/* Name with golden typography */}
          <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-slide-up">
            <span className="golden-gradient">Your Name</span>
          </h1>
          
          {/* Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-gray-300 mb-8 font-sans font-light animate-slide-up animation-delay-200">
            Full Stack Developer
          </h2>
          
          {/* Description */}
          <p className="text-base sm:text-lg text-gray-400 mb-12 max-w-2xl mx-auto font-sans leading-relaxed animate-slide-up animation-delay-400">
            I create elegant, premium web experiences with modern technologies. 
            Specializing in React, Node.js, and beautiful, responsive designs that 
            leave lasting impressions.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up animation-delay-600">
            <a
              href="#projects"
              className="glass glass-hover px-8 py-4 rounded-lg text-golden font-sans font-medium transition-all duration-300 hover:scale-105"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="border border-golden px-8 py-4 rounded-lg text-golden font-sans font-medium transition-all duration-300 hover:bg-golden hover:text-navy"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-golden rounded-full flex justify-center">
          <div className="w-1 h-3 bg-golden rounded-full mt-2 animate-scroll"></div>
        </div>
      </div>

      {/* Custom animations */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scroll {
          0% { height: 12px; opacity: 1; }
          50% { height: 20px; opacity: 0.5; }
          100% { height: 12px; opacity: 1; }
        }
        
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out;
        }
        
        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
        
        .animation-delay-200 {
          animation-delay: 0.2s;
          animation-fill-mode: both;
        }
        
        .animation-delay-400 {
          animation-delay: 0.4s;
          animation-fill-mode: both;
        }
        
        .animation-delay-600 {
          animation-delay: 0.6s;
          animation-fill-mode: both;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
};

export default Hero;
