import { GraduationCap, BookOpen, Award, Code } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'Your University Name',
      period: '2021 - Present',
      description: 'Pursuing a comprehensive Computer Science degree with focus on software engineering, algorithms, and system design.',
      achievements: [
        'GPA: 3.8/4.0',
        "Dean's List - Multiple Semesters",
        'Active member of CS Club',
      ],
    },
  ];

  const courses = [
    'Data Structures & Algorithms',
    'Web Development',
    'Database Systems',
    'Object-Oriented Programming',
    'Software Engineering',
    'Computer Networks',
    'Operating Systems',
    'Artificial Intelligence',
  ];

  const certifications = [
    {
      title: 'Full Stack Web Development',
      issuer: 'Online Platform',
      year: '2024',
      icon: Code,
    },
    {
      title: 'Advanced React & TypeScript',
      issuer: 'Online Platform',
      year: '2023',
      icon: Award,
    },
    {
      title: 'Cloud Computing Fundamentals',
      issuer: 'Cloud Provider',
      year: '2023',
      icon: BookOpen,
    },
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Education & Learning
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Continuous learning is at the heart of my journey. Here's my academic background
            and ongoing education.
          </p>
        </div>

        <div className="mb-16">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-pink-50 to-rose-50 p-8 md:p-10 rounded-3xl border border-pink-100 shadow-sm"
            >
              <div className="flex items-start gap-6">
                <div className="flex-shrink-0 bg-gradient-to-br from-pink-500 to-rose-500 p-4 rounded-2xl">
                  <GraduationCap className="text-white" size={32} />
                </div>
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                        {edu.degree}
                      </h3>
                      <p className="text-lg text-gray-700 font-medium">{edu.school}</p>
                    </div>
                    <span className="inline-block mt-2 md:mt-0 px-4 py-2 bg-white rounded-full text-sm font-medium text-pink-600 shadow-sm">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {edu.description}
                  </p>
                  <div className="space-y-2">
                    {edu.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full"></div>
                        <span className="text-gray-700">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <BookOpen className="text-pink-500" size={28} />
              Relevant Coursework
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {courses.map((course, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-pink-50 to-rose-50 px-4 py-3 rounded-xl border border-pink-100 hover:shadow-md transition-all"
                >
                  <span className="text-sm font-medium text-gray-700">{course}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
              <Award className="text-pink-500" size={28} />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => {
                const Icon = cert.icon;
                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 bg-gradient-to-br from-pink-50 to-rose-50 p-4 rounded-xl border border-pink-100 hover:shadow-md transition-all"
                  >
                    <div className="flex-shrink-0 bg-white p-2 rounded-lg">
                      <Icon className="text-pink-500" size={20} />
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-semibold text-gray-900 mb-1">{cert.title}</h4>
                      <p className="text-sm text-gray-600">{cert.issuer}</p>
                    </div>
                    <span className="text-sm font-medium text-pink-600">{cert.year}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-500 to-rose-500 p-8 md:p-10 rounded-3xl text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Always Learning, Always Growing
          </h3>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Beyond formal education, I regularly engage with online courses, tech blogs, and
            open-source projects to stay current with the latest developments in technology.
          </p>
        </div>
      </div>
    </section>
  );
}
