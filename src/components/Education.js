import React from 'react';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of Technology',
      location: 'Boston, MA',
      period: '2015 - 2019',
      gpa: '3.8/4.0',
      description: 'Comprehensive computer science education with focus on software engineering, algorithms, and web development.',
      coursework: [
        'Data Structures & Algorithms',
        'Web Development & Design',
        'Database Management Systems',
        'Software Engineering Principles',
        'Computer Networks',
        'Artificial Intelligence'
      ],
      achievements: [
        'Dean\'s List (6 semesters)',
        'Computer Science Society President',
        'Hackathon Winner (2018)',
        'Teaching Assistant for Web Development'
      ]
    },
    {
      degree: 'Full Stack Web Development Bootcamp',
      school: 'Tech Academy',
      location: 'Online',
      period: '2019',
      hours: '480 hours',
      description: 'Intensive bootcamp focused on modern web development technologies and real-world project building.',
      coursework: [
        'React.js & Redux',
        'Node.js & Express',
        'MongoDB & SQL Databases',
        'RESTful APIs & GraphQL',
        'Authentication & Security',
        'Cloud Deployment (AWS, Heroku)'
      ],
      achievements: [
        'Final Project: E-commerce Platform',
        'Perfect Attendance Award',
        'Peer Mentor Recognition',
        'Certificate of Excellence'
      ]
    }
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-light-navy bg-opacity-50">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
            <span className="golden-gradient">Education</span>
          </h2>
          <div className="w-24 h-1 bg-golden mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto font-sans">
            My academic background and continuous learning journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <div key={index} className="glass rounded-2xl p-8 glass-hover">
              {/* Header */}
              <div className="mb-6">
                <h3 className="text-2xl font-serif font-bold text-white mb-2">
                  {edu.degree}
                </h3>
                <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-gray-400 font-sans mb-2">
                  <span className="golden-text font-medium text-lg">{edu.school}</span>
                  <span className="hidden sm:inline">•</span>
                  <span>{edu.location}</span>
                </div>
                <div className="flex items-center space-x-4 text-gray-400 font-sans text-sm">
                  <span>{edu.period}</span>
                  {edu.gpa && <span>• GPA: {edu.gpa}</span>}
                  {edu.hours && <span>• {edu.hours}</span>}
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-300 mb-6 font-sans leading-relaxed">
                {edu.description}
              </p>

              {/* Coursework */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-golden mb-3 font-sans">
                  Relevant Coursework:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {edu.coursework.map((course, courseIndex) => (
                    <div key={courseIndex} className="flex items-center space-x-2">
                      <span className="golden-text text-sm">▸</span>
                      <span className="text-gray-400 text-sm font-sans">{course}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="text-lg font-semibold text-golden mb-3 font-sans">
                  Achievements:
                </h4>
                <div className="space-y-2">
                  {edu.achievements.map((achievement, achIndex) => (
                    <div key={achIndex} className="flex items-center space-x-2">
                      <span className="golden-text">🏆</span>
                      <span className="text-gray-400 text-sm font-sans">{achievement}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Online Courses & Certifications */}
        <div className="mt-16">
          <h3 className="text-2xl font-serif font-bold text-white mb-8 text-center">
            Online <span className="golden-gradient">Learning</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                platform: 'Coursera',
                course: 'Advanced React and Redux',
                instructor: 'Meta',
                year: '2023',
                icon: '🎓'
              },
              {
                platform: 'Udemy',
                course: 'Node.js - The Complete Guide',
                instructor: 'Maximilian Schwarzmüller',
                year: '2022',
                icon: '📚'
              },
              {
                platform: 'edX',
                course: 'CS50\'s Web Programming',
                instructor: 'Harvard University',
                year: '2021',
                icon: '🎯'
              },
              {
                platform: 'Pluralsight',
                course: 'MongoDB Fundamentals',
                instructor: 'Pluralsight',
                year: '2022',
                icon: '💻'
              },
              {
                platform: 'LinkedIn Learning',
                course: 'AWS for Developers',
                instructor: 'LinkedIn Learning',
                year: '2023',
                icon: '☁️'
              },
              {
                platform: 'freeCodeCamp',
                course: 'Data Structures and Algorithms',
                instructor: 'freeCodeCamp',
                year: '2021',
                icon: '🆓'
              }
            ].map((course, index) => (
              <div key={index} className="glass rounded-xl p-6 glass-hover text-center">
                <div className="text-3xl mb-4">{course.icon}</div>
                <h4 className="text-lg font-semibold text-white mb-2 font-sans">
                  {course.course}
                </h4>
                <p className="text-golden text-sm font-sans mb-1">{course.platform}</p>
                <p className="text-gray-400 text-sm font-sans">{course.instructor}</p>
                <p className="text-gray-500 text-xs font-sans mt-2">{course.year}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
