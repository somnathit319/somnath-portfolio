import { Code, Database, Terminal, Users, Lightbulb, Shield } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Languages',
      icon: Code,
      skills: ['C', 'Java', 'Python', 'HTML', 'CSS', 'JavaScript'],
    },
    {
      title: 'Tools',
      icon: Terminal,
      skills: ['GitHub', 'VS Code'],
    },
    {
      title: 'Database',
      icon: Database,
      skills: ['Oracle SQL', 'MongoDB'],
    },
    {
      title: 'Soft Skills',
      icon: Users,
      skills: ['Teamwork', 'Adaptability', 'Leadership'],
    },
    {
      title: 'Areas of Interest',
      icon: Lightbulb,
      skills: ['Software Development', 'Data Analytics', 'Network Administration'],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-700 dark:to-gray-600 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-white dark:bg-gray-800 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium shadow-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
