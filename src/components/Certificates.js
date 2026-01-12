import React from 'react';

const Certificates = () => {
  const certificates = [
    {
      title: 'Full Stack Web Development',
      issuingPlatform: 'freeCodeCamp',
      year: '2023',
      credentialId: 'FCC-123456789',
      image: '🏆',
      description: 'Comprehensive certification covering HTML, CSS, JavaScript, React, Node.js, and MongoDB.',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'MongoDB']
    },
    {
      title: 'React - The Complete Guide',
      issuingPlatform: 'Udemy',
      year: '2023',
      credentialId: 'UC-987654321',
      image: '⚛️',
      description: 'In-depth React course including hooks, Redux, Next.js, and deployment strategies.',
      skills: ['React', 'Redux', 'Next.js', 'Hooks', 'State Management']
    },
    {
      title: 'AWS Certified Cloud Practitioner',
      issuingPlatform: 'Amazon Web Services',
      year: '2022',
      credentialId: 'AWS-CCP-456789',
      image: '☁️',
      description: 'Foundational certification demonstrating understanding of AWS cloud services.',
      skills: ['AWS', 'Cloud Computing', 'Security', 'Networking', 'Storage']
    },
    {
      title: 'MongoDB Certified Developer',
      issuingPlatform: 'MongoDB University',
      year: '2022',
      credentialId: 'MDB-DEV-789012',
      image: '🍃',
      description: 'Professional certification for MongoDB database development and administration.',
      skills: ['MongoDB', 'NoSQL', 'Database Design', 'Indexing', 'Aggregation']
    },
    {
      title: 'JavaScript Algorithms and Data Structures',
      issuingPlatform: 'freeCodeCamp',
      year: '2022',
      credentialId: 'FCC-456789123',
      image: '🧮',
      description: 'Certification covering essential algorithms, data structures, and problem-solving.',
      skills: ['Algorithms', 'Data Structures', 'Problem Solving', 'Big O Notation']
    },
    {
      title: 'Google UX Design Professional Certificate',
      issuingPlatform: 'Google',
      year: '2021',
      credentialId: 'GOOG-UX-345678',
      image: '🎨',
      description: 'Professional certificate covering user experience design principles and practices.',
      skills: ['UX Design', 'User Research', 'Wireframing', 'Prototyping', 'Figma']
    }
  ];

  return (
    <section id="certificates" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            <span className="golden-gradient">Certificates</span>
          </h2>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto font-sans">
            Professional certifications that validate my expertise and commitment to continuous learning
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div key={index} className="group">
              {/* Glass Card */}
              <div className="glass rounded-2xl p-8 h-full glass-hover transition-all duration-300 relative overflow-hidden">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-golden rounded-full opacity-5 blur-2xl group-hover:opacity-10 transition-opacity duration-300"></div>
                
                {/* Certificate Icon */}
                <div className="flex items-center justify-center w-20 h-20 bg-golden bg-opacity-10 rounded-2xl mb-6 group-hover:bg-opacity-20 transition-all duration-300">
                  <span className="text-4xl">{cert.image}</span>
                </div>

                {/* Certificate Title */}
                <h3 className="text-xl font-serif font-bold text-white mb-3 group-hover:text-golden transition-colors duration-300">
                  {cert.title}
                </h3>

                {/* Issuing Platform */}
                <p className="golden-text font-sans font-semibold text-lg mb-2">
                  {cert.issuingPlatform}
                </p>

                {/* Year and Credential ID */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400 font-sans text-sm">{cert.year}</span>
                  <span className="text-gray-500 font-sans text-xs">ID: {cert.credentialId}</span>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm font-sans leading-relaxed mb-6">
                  {cert.description}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-2 py-1 bg-golden bg-opacity-10 text-golden rounded text-xs font-sans border border-golden border-opacity-20 group-hover:bg-opacity-20 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Verify Button */}
                <div className="mt-6 pt-6 border-t border-gray-700">
                  <button className="w-full py-2 px-4 border border-golden text-golden rounded-lg font-sans text-sm font-medium hover:bg-golden hover:text-navy transition-all duration-300">
                    Verify Certificate
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Certifications */}
        <div className="mt-16">
          <div className="glass rounded-2xl p-8">
            <h3 className="text-2xl font-serif font-bold text-white mb-6 text-center">
              Additional <span className="golden-gradient">Credentials</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: 'GitHub Student Developer Pack',
                  platform: 'GitHub',
                  year: '2019 - Present',
                  description: 'Access to developer tools, cloud services, and educational resources.'
                },
                {
                  title: 'Microsoft Learn Student Ambassador',
                  platform: 'Microsoft',
                  year: '2020 - 2021',
                  description: 'Community leadership and technical advocacy for Microsoft technologies.'
                },
                {
                  title: 'Digital Marketing Certified',
                  platform: 'Google Digital Garage',
                  year: '2021',
                  description: 'Fundamentals of digital marketing and online business strategies.'
                },
                {
                  title: 'Python for Data Science',
                  platform: 'IBM',
                  year: '2022',
                  description: 'Data analysis, visualization, and machine learning basics with Python.'
                }
              ].map((cred, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-navy-light hover:bg-opacity-30 transition-all duration-300">
                  <div className="w-12 h-12 bg-golden bg-opacity-10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-golden text-xl">📜</span>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold font-sans mb-1">{cred.title}</h4>
                    <p className="golden-text text-sm font-sans mb-2">{cred.platform} • {cred.year}</p>
                    <p className="text-gray-400 text-sm font-sans">{cred.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 font-sans mb-4">
            Continuously expanding my knowledge and staying current with industry standards
          </p>
          <a
            href="#contact"
            className="inline-block glass glass-hover px-8 py-3 rounded-lg text-golden font-sans font-medium transition-all duration-300 hover:scale-105"
          >
            Discuss My Qualifications
          </a>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
