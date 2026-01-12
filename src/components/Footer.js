import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { name: 'GitHub', icon: '🐙', url: 'https://github.com' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' },
    { name: 'Instagram', icon: '📷', url: 'https://instagram.com' }
  ];

  const handleNavClick = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-light-navy border-t border-gray-700 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold golden-gradient mb-4">
              Your Name
            </h3>
            <p className="text-gray-400 font-sans leading-relaxed mb-4">
              Full Stack Developer creating elegant, premium web experiences with modern technologies.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass rounded-full flex items-center justify-center glass-hover group"
                  aria-label={social.name}
                >
                  <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 font-sans">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-gray-400 hover:text-golden transition-colors duration-300 font-sans"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 font-sans">
              Contact Info
            </h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <span className="golden-text">📧</span>
                <a
                  href="mailto:your.email@example.com"
                  className="text-gray-400 hover:text-golden transition-colors duration-300 font-sans"
                >
                  your.email@example.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <span className="golden-text">📱</span>
                <span className="text-gray-400 font-sans">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="golden-text">📍</span>
                <span className="text-gray-400 font-sans">Your City, Country</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-gray-400 font-sans text-sm">
              © {currentYear} Your Name. All rights reserved.
            </div>

            {/* Credits */}
            <div className="text-gray-400 font-sans text-sm text-center">
              Built with <span className="golden-text">♥</span> using React.js & Tailwind CSS
            </div>

            {/* Back to Top */}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="glass glass-hover px-4 py-2 rounded-lg text-golden font-sans text-sm font-medium transition-all duration-300 hover:scale-105"
            >
              Back to Top ↑
            </button>
          </div>
        </div>

        {/* Additional Footer Info */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-xs font-sans">
            This portfolio was designed and developed with attention to detail, 
            focusing on user experience and modern web standards.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
