import { Code2, Palette, Database, Globe, Smartphone, Cpu } from 'lucide-react';

export default function About() {
  const skills = [
    {
      icon: Code2,
      title: 'Frontend Development',
      description: 'React, TypeScript, Tailwind CSS, Vue.js',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: Database,
      title: 'Backend Development',
      description: 'Node.js, Express, PostgreSQL, MongoDB',
      color: 'from-rose-500 to-pink-600',
    },
    {
      icon: Globe,
      title: 'Full Stack',
      description: 'REST APIs, GraphQL, Authentication, Deployment',
      color: 'from-pink-600 to-rose-600',
    },
    {
      icon: Smartphone,
      title: 'Responsive Design',
      description: 'Mobile-first, Cross-browser, Accessibility',
      color: 'from-rose-600 to-pink-500',
    },
    {
      icon: Cpu,
      title: 'Problem Solving',
      description: 'Algorithms, Data Structures, Optimization',
      color: 'from-pink-500 to-rose-400',
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'Figma, User Research, Prototyping',
      color: 'from-rose-400 to-pink-500',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            I'm a passionate full stack developer and Computer Science student dedicated to building
            impactful digital solutions. I love turning ideas into reality through clean, efficient code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="group bg-gradient-to-br from-white to-pink-50/30 p-8 rounded-2xl border border-gray-100 hover:border-pink-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${skill.color} mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {skill.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-br from-pink-50 to-rose-50 p-8 md:p-12 rounded-3xl border border-pink-100">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                My Journey
              </h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                As a Computer Science student, I'm constantly exploring new technologies and
                methodologies. My journey in software development began with curiosity and has
                evolved into a deep passion for creating meaningful digital experiences.
              </p>
              <p className="text-gray-700 leading-relaxed">
                I believe in writing code that is not only functional but also maintainable,
                scalable, and elegant. Every project is an opportunity to learn and grow.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2">
                  15+
                </div>
                <div className="text-gray-600 text-sm">Projects Completed</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2">
                  10+
                </div>
                <div className="text-gray-600 text-sm">Technologies</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2">
                  3+
                </div>
                <div className="text-gray-600 text-sm">Years Learning</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent mb-2">
                  100%
                </div>
                <div className="text-gray-600 text-sm">Dedication</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
