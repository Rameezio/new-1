import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            Get In <span className="golden-gradient">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto font-sans">
            I'm always interested in hearing about new projects and opportunities
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-serif font-bold text-white mb-6">
                Let's <span className="golden-gradient">Connect</span>
              </h3>
              <p className="text-gray-300 mb-8 font-sans leading-relaxed">
                Whether you have a question, want to discuss a project, or just want to say hello, 
                feel free to reach out. I'll do my best to get back to you as soon as possible.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-golden bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-golden text-xl">📧</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold font-sans mb-1">Email</h4>
                  <p className="text-gray-400 font-sans">your.email@example.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-golden bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-golden text-xl">📱</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold font-sans mb-1">Phone</h4>
                  <p className="text-gray-400 font-sans">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-golden bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-golden text-xl">📍</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold font-sans mb-1">Location</h4>
                  <p className="text-gray-400 font-sans">Your City, Country</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-white font-semibold font-sans mb-4">Find Me Online</h4>
              <div className="flex space-x-4">
                {[
                  { name: 'GitHub', icon: '🐙', url: 'https://github.com' },
                  { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com' },
                  { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' },
                  { name: 'Instagram', icon: '📷', url: 'https://instagram.com' }
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 glass rounded-lg flex items-center justify-center glass-hover group"
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform duration-300">
                      {social.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass rounded-2xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-golden font-sans font-medium mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-navy border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-golden transition-colors duration-300 font-sans"
                  placeholder="Your Name"
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-golden font-sans font-medium mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-navy border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-golden transition-colors duration-300 font-sans"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-golden font-sans font-medium mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-4 py-3 bg-navy border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-golden transition-colors duration-300 font-sans resize-none"
                  placeholder="Tell me about your project or just say hello..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3 px-6 rounded-lg font-sans font-medium transition-all duration-300 ${
                  isSubmitting
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-golden text-navy hover:bg-light-golden hover:scale-105'
                }`}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="p-4 bg-green-900 bg-opacity-50 border border-green-600 rounded-lg">
                  <p className="text-green-400 font-sans text-center">
                    ✅ Message sent successfully! I'll get back to you soon.
                  </p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-4 bg-red-900 bg-opacity-50 border border-red-600 rounded-lg">
                  <p className="text-red-400 font-sans text-center">
                    ❌ Failed to send message. Please try again later.
                  </p>
                </div>
              )}
            </form>

            {/* Additional Info */}
            <div className="mt-6 pt-6 border-t border-gray-700">
              <p className="text-gray-400 text-sm font-sans text-center">
                I typically respond within 24-48 hours. For urgent matters, 
                please mention it in your message.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">
              Ready to Start <span className="golden-gradient">Something Amazing?</span>
            </h3>
            <p className="text-gray-400 mb-6 font-sans">
              Let's collaborate and bring your ideas to life. I'm excited to work with you!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:your.email@example.com"
                className="glass glass-hover px-8 py-3 rounded-lg text-golden font-sans font-medium transition-all duration-300 hover:scale-105"
              >
                Email Me Directly
              </a>
              <a
                href="#projects"
                className="border border-golden px-8 py-3 rounded-lg text-golden font-sans font-medium transition-all duration-300 hover:bg-golden hover:text-navy"
              >
                View My Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
