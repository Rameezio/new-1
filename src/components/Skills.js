import React from 'react';

const Skills = () => {
  const frontendSkills = [
    { name: 'React.js', level: 90, icon: '⚛️' },
    { name: 'JavaScript', level: 95, icon: '🟨' },
    { name: 'HTML5', level: 90, icon: '🌐' },
    { name: 'CSS3', level: 85, icon: '🎨' },
    { name: 'Tailwind CSS', level: 88, icon: '🌊' },
    { name: 'Redux', level: 75, icon: '🔄' },
  ];

  const backendSkills = [
    { name: 'Node.js', level: 85, icon: '🟢' },
    { name: 'Express.js', level: 88, icon: '🚂' },
    { name: 'MongoDB', level: 80, icon: '🍃' },
    { name: 'REST APIs', level: 90, icon: '🔌' },
    { name: 'GraphQL', level: 70, icon: '🔷' },
    { name: 'SQL', level: 75, icon: '🗃️' },
  ];

  const toolsSkills = [
    { name: 'Git', level: 85, icon: '📦' },
    { name: 'VS Code', level: 90, icon: '💻' },
    { name: 'Figma', level: 70, icon: '🎨' },
    { name: 'Docker', level: 65, icon: '🐳' },
    { name: 'AWS', level: 60, icon: '☁️' },
    { name: 'Webpack', level: 70, icon: '📦' },
  ];

  const SkillBar = ({ skill }) => (
    <div className="mb-6 group">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center space-x-2">
          <span className="text-xl">{skill.icon}</span>
          <span className="text-gray-300 font-sans font-medium">{skill.name}</span>
        </div>
        <span className="text-golden font-sans font-semibold">{skill.level}%</span>
      </div>
      <div className="w-full bg-light-navy rounded-full h-2 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-golden to-light-golden rounded-full transition-all duration-1000 ease-out group-hover:scale-x-105 transform origin-left"
          style={{ width: `${skill.level}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-light-navy bg-opacity-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            Technical <span className="golden-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto font-sans">
            A comprehensive overview of my technical expertise and tools I work with
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Frontend Skills */}
          <div className="glass rounded-2xl p-8 glass-hover">
            <div className="flex items-center justify-center w-16 h-16 bg-golden bg-opacity-20 rounded-full mb-6 mx-auto">
              <span className="text-2xl">🎨</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-white mb-6 text-center">
              Frontend
            </h3>
            <div className="space-y-1">
              {frontendSkills.map((skill, index) => (
                <SkillBar key={index} skill={skill} />
              ))}
            </div>
          </div>

          {/* Backend Skills */}
          <div className="glass rounded-2xl p-8 glass-hover">
            <div className="flex items-center justify-center w-16 h-16 bg-golden bg-opacity-20 rounded-full mb-6 mx-auto">
              <span className="text-2xl">⚙️</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-white mb-6 text-center">
              Backend
            </h3>
            <div className="space-y-1">
              {backendSkills.map((skill, index) => (
                <SkillBar key={index} skill={skill} />
              ))}
            </div>
          </div>

          {/* Tools & Others */}
          <div className="glass rounded-2xl p-8 glass-hover">
            <div className="flex items-center justify-center w-16 h-16 bg-golden bg-opacity-20 rounded-full mb-6 mx-auto">
              <span className="text-2xl">🛠️</span>
            </div>
            <h3 className="text-2xl font-serif font-bold text-white mb-6 text-center">
              Tools & DevOps
            </h3>
            <div className="space-y-1">
              {toolsSkills.map((skill, index) => (
                <SkillBar key={index} skill={skill} />
              ))}
            </div>
          </div>
        </div>

        {/* Additional Skills Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-serif font-bold text-white mb-8 text-center">
            Other <span className="golden-gradient">Expertise</span>
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Responsive Design',
              'Cross-browser Compatibility',
              'Performance Optimization',
              'SEO Best Practices',
              'Agile/Scrum',
              'Unit Testing',
              'CI/CD',
              'Code Review',
            ].map((skill, index) => (
              <div key={index} className="glass rounded-lg p-4 text-center glass-hover">
                <span className="text-golden font-sans font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
