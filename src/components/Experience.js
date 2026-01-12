import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'Tech Company Inc.',
      location: 'San Francisco, CA',
      period: 'Jan 2022 - Present',
      description: 'Lead development of enterprise-scale web applications using React, Node.js, and cloud technologies. Mentored junior developers and implemented best practices for code quality and performance.',
      achievements: [
        'Increased application performance by 40%',
        'Led a team of 5 developers',
        'Implemented CI/CD pipelines reducing deployment time by 60%',
        'Architected scalable microservices infrastructure'
      ],
      technologies: ['React.js', 'Node.js', 'MongoDB', 'AWS', 'Docker', 'GraphQL']
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      location: 'New York, NY',
      period: 'Jun 2020 - Dec 2021',
      description: 'Developed and maintained multiple client projects using modern JavaScript frameworks. Collaborated with design teams to implement pixel-perfect UIs and seamless user experiences.',
      achievements: [
        'Delivered 10+ client projects on time',
        'Improved code maintainability by 35%',
        'Integrated third-party APIs and payment systems',
        'Optimized database queries reducing response time by 50%'
      ],
      technologies: ['JavaScript', 'React', 'Express.js', 'PostgreSQL', 'Tailwind CSS', 'REST APIs']
    },
    {
      title: 'Junior Frontend Developer',
      company: 'StartUp Hub',
      location: 'Austin, TX',
      period: 'Jan 2019 - May 2020',
      description: 'Started my professional journey building responsive web applications. Gained hands-on experience with modern frontend frameworks and agile development methodologies.',
      achievements: [
        'Contributed to 5 major product releases',
        'Implemented responsive designs for mobile and desktop',
        'Participated in code reviews and agile ceremonies',
        'Learned and applied React best practices'
      ],
      technologies: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Git', 'Bootstrap']
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            Work <span className="golden-gradient">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto font-sans">
            My professional journey and the roles that shaped my expertise
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="glass rounded-2xl p-8 glass-hover relative">
              {/* Timeline dot */}
              <div className="absolute left-4 top-8 w-4 h-4 bg-golden rounded-full border-4 border-navy"></div>
              
              {/* Content */}
              <div className="ml-8">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-white mb-2">
                      {exp.title}
                    </h3>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-gray-400 font-sans">
                      <span className="golden-text font-medium">{exp.company}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>{exp.location}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 mb-6 font-sans leading-relaxed">
                  {exp.description}
                </p>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-golden mb-3 font-sans">
                    Key Achievements:
                  </h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start space-x-2">
                        <span className="golden-text mt-1 flex-shrink-0">▸</span>
                        <span className="text-gray-400 font-sans text-sm">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-lg font-semibold text-golden mb-3 font-sans">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-golden bg-opacity-20 text-golden rounded-full text-sm font-sans border border-golden border-opacity-30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-serif font-bold text-white mb-4">
              Interested in my <span className="golden-gradient">background?</span>
            </h3>
            <p className="text-gray-400 mb-6 font-sans">
              I'm always open to discussing new opportunities and challenging projects.
            </p>
            <a
              href="#contact"
              className="inline-block glass glass-hover px-8 py-3 rounded-lg text-golden font-sans font-medium transition-all duration-300 hover:scale-105"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
