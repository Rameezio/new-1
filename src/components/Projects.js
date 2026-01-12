import React, { useState } from 'react';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with user authentication, payment processing, and admin dashboard.',
      image: '🛒',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Stripe API', 'Redux'],
      category: 'fullstack',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: true,
      highlights: ['Real-time inventory', 'Secure payments', 'Admin analytics', 'Mobile responsive']
    },
    {
      title: 'Task Management App',
      description: 'Collaborative project management tool with real-time updates, drag-and-drop interface, and team collaboration features.',
      image: '📋',
      technologies: ['React', 'Express.js', 'Socket.io', 'PostgreSQL', 'Tailwind CSS'],
      category: 'fullstack',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: true,
      highlights: ['Real-time collaboration', 'Drag & drop', 'Team chat', 'Progress tracking']
    },
    {
      title: 'Weather Dashboard',
      description: 'Beautiful weather application with location-based forecasts, interactive maps, and detailed meteorological data.',
      image: '🌤️',
      technologies: ['React.js', 'OpenWeather API', 'Chart.js', 'Geolocation API'],
      category: 'frontend',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: false,
      highlights: ['5-day forecast', 'Interactive maps', 'Weather alerts', 'Location search']
    },
    {
      title: 'Social Media Analytics',
      description: 'Analytics dashboard for social media metrics with data visualization, reporting, and insights generation.',
      image: '📊',
      technologies: ['Node.js', 'Express', 'MongoDB', 'D3.js', 'REST APIs'],
      category: 'backend',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: false,
      highlights: ['Data visualization', 'Custom reports', 'API integration', 'Export features']
    },
    {
      title: 'Portfolio Website',
      description: 'Modern portfolio website with glassmorphism design, smooth animations, and optimized performance.',
      image: '🎨',
      technologies: ['React.js', 'Tailwind CSS', 'Framer Motion', 'EmailJS'],
      category: 'frontend',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: false,
      highlights: ['Glassmorphism UI', 'Smooth animations', 'Contact form', 'SEO optimized']
    },
    {
      title: 'Blog Platform',
      description: 'Content management system for bloggers with rich text editor, SEO optimization, and social sharing features.',
      image: '📝',
      technologies: ['Next.js', 'MongoDB', 'MDX', 'Tailwind CSS', 'Vercel'],
      category: 'fullstack',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com',
      featured: false,
      highlights: ['Rich text editor', 'SEO friendly', 'Social sharing', 'Comment system']
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'featured', name: 'Featured' },
    { id: 'fullstack', name: 'Full Stack' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'backend', name: 'Backend' }
  ];

  const filteredProjects = projects.filter(project => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'featured') return project.featured;
    return project.category === activeFilter;
  });

  const ProjectCard = ({ project }) => (
    <div className="glass rounded-2xl overflow-hidden glass-hover transition-all duration-300 group">
      {/* Project Header */}
      <div className="p-6 bg-gradient-to-br from-navy to-light-navy">
        <div className="flex items-center justify-between mb-4">
          <div className="w-16 h-16 bg-golden bg-opacity-20 rounded-xl flex items-center justify-center group-hover:bg-opacity-30 transition-all duration-300">
            <span className="text-3xl">{project.image}</span>
          </div>
          {project.featured && (
            <span className="px-3 py-1 bg-golden bg-opacity-20 text-golden rounded-full text-xs font-sans font-semibold border border-golden border-opacity-30">
              Featured
            </span>
          )}
        </div>
        <h3 className="text-xl font-serif font-bold text-white mb-2 group-hover:text-golden transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm font-sans leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Technologies */}
      <div className="px-6 py-4 border-t border-gray-700">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-golden bg-opacity-10 text-golden rounded text-xs font-sans border border-golden border-opacity-20"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Highlights */}
      <div className="px-6 py-4 border-t border-gray-700">
        <div className="grid grid-cols-2 gap-2">
          {project.highlights.slice(0, 4).map((highlight, index) => (
            <div key={index} className="flex items-center space-x-2">
              <span className="golden-text text-xs">✓</span>
              <span className="text-gray-400 text-xs font-sans">{highlight}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 py-4 border-t border-gray-700 flex space-x-3">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-2 px-4 bg-golden bg-opacity-20 text-golden rounded-lg font-sans text-sm font-medium hover:bg-opacity-30 transition-all duration-300 border border-golden border-opacity-30"
        >
          Live Demo
        </a>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-2 px-4 border border-golden text-golden rounded-lg font-sans text-sm font-medium hover:bg-golden hover:text-navy transition-all duration-300"
        >
          Source Code
        </a>
      </div>
    </div>
  );

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-light-navy bg-opacity-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            Featured <span className="golden-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto font-sans">
            Explore my recent work and side projects showcasing my skills and creativity
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-2 rounded-full font-sans text-sm font-medium transition-all duration-300 ${
                activeFilter === category.id
                  ? 'bg-golden text-navy'
                  : 'glass text-golden hover:bg-golden hover:bg-opacity-20'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </div>

        {/* No Projects Message */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 font-sans">
              No projects found in this category.
            </p>
          </div>
        )}

        {/* GitHub Stats */}
        <div className="mt-16">
          <div className="glass rounded-2xl p-8">
            <h3 className="text-2xl font-serif font-bold text-white mb-6 text-center">
              GitHub <span className="golden-gradient">Statistics</span>
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { label: 'Repositories', value: '50+', icon: '📦' },
                { label: 'Contributions', value: '1,200+', icon: '🔥' },
                { label: 'Stars', value: '200+', icon: '⭐' },
                { label: 'Followers', value: '150+', icon: '👥' }
              ].map((stat, index) => (
                <div key={index} className="group">
                  <div className="w-16 h-16 bg-golden bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-opacity-20 transition-all duration-300">
                    <span className="text-2xl">{stat.icon}</span>
                  </div>
                  <div className="text-2xl font-bold text-golden mb-1 font-sans">{stat.value}</div>
                  <div className="text-gray-400 text-sm font-sans">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-6 py-3 border border-golden text-golden rounded-lg font-sans font-medium hover:bg-golden hover:text-navy transition-all duration-300"
              >
                <span>View on GitHub</span>
                <span>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
