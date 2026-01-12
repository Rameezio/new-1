import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            About <span className="golden-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <div className="space-y-6">
            <p className="text-gray-300 text-lg leading-relaxed font-sans">
              Hello! I'm a passionate <span className="golden-text font-semibold">Full Stack Developer</span> 
              with a keen eye for design and a love for creating exceptional digital experiences. 
              My journey in web development started with curiosity and has evolved into a career 
              that I'm truly passionate about.
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed font-sans">
              I specialize in building modern, responsive web applications using cutting-edge 
              technologies. My expertise spans from crafting beautiful user interfaces with React 
              to building robust backend systems with Node.js and MongoDB.
            </p>
            
            <p className="text-gray-300 text-lg leading-relaxed font-sans">
              When I'm not coding, you can find me exploring new technologies, contributing to 
              open-source projects, or continuously learning to stay updated with the latest 
              industry trends. I believe in writing clean, maintainable code and creating 
              solutions that make a real impact.
            </p>

            {/* Personal Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
              <div className="flex items-center space-x-3">
                <span className="golden-text">▸</span>
                <span className="text-gray-400"><span className="text-gray-300 font-medium">Location:</span> Your City, Country</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="golden-text">▸</span>
                <span className="text-gray-400"><span className="text-gray-300 font-medium">Email:</span> your.email@example.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="golden-text">▸</span>
                <span className="text-gray-400"><span className="text-gray-300 font-medium">Experience:</span> 3+ Years</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="golden-text">▸</span>
                <span className="text-gray-400"><span className="text-gray-300 font-medium">Available:</span> Freelance</span>
              </div>
            </div>
          </div>

          {/* About Image/Card */}
          <div className="relative">
            <div className="glass rounded-2xl p-8 glass-hover transition-all duration-300">
              <div className="aspect-square bg-gradient-to-br from-golden to-light-golden rounded-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-navy rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-4xl text-golden font-serif font-bold">YN</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-navy mb-2">Your Name</h3>
                  <p className="text-navy font-sans">Full Stack Developer</p>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-golden rounded-full opacity-20 blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-golden rounded-full opacity-10 blur-2xl"></div>
          </div>
        </div>

        {/* Key Strengths */}
        <div className="mt-16">
          <h3 className="text-2xl font-serif font-bold text-white mb-8 text-center">
            What I <span className="golden-gradient">Bring</span> to the Table
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass rounded-xl p-6 glass-hover text-center group">
              <div className="w-16 h-16 bg-golden bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-opacity-30 transition-all duration-300">
                <span className="text-2xl text-golden">🚀</span>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2 font-sans">Fast Learner</h4>
              <p className="text-gray-400 text-sm font-sans">
                Quickly adapt to new technologies and frameworks, staying current with industry best practices.
              </p>
            </div>

            <div className="glass rounded-xl p-6 glass-hover text-center group">
              <div className="w-16 h-16 bg-golden bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-opacity-30 transition-all duration-300">
                <span className="text-2xl text-golden">💡</span>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2 font-sans">Problem Solver</h4>
              <p className="text-gray-400 text-sm font-sans">
                Analytical approach to solving complex problems with efficient and scalable solutions.
              </p>
            </div>

            <div className="glass rounded-xl p-6 glass-hover text-center group">
              <div className="w-16 h-16 bg-golden bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-opacity-30 transition-all duration-300">
                <span className="text-2xl text-golden">🎨</span>
              </div>
              <h4 className="text-xl font-semibold text-white mb-2 font-sans">Design Focused</h4>
              <p className="text-gray-400 text-sm font-sans">
                Strong eye for design and user experience, creating interfaces that users love.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
