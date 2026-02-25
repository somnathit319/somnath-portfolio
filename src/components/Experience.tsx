import { Briefcase, Calendar, MapPin } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Python Developer',
      company: 'CODE ALPHA',
      location: 'Uttar Pradesh',
      period: 'July – Aug 2025',
      type: 'Internship',
      responsibilities: [
        'Developed and tested Python applications',
        'Debugged performance issues',
        'Improved code efficiency',
      ],
    },
    {
      role: 'Python Developer Intern',
      company: 'ALFIDO TECH',
      location: 'Hyderabad',
      period: 'July – Aug 2024',
      type: 'Internship',
      responsibilities: [
        'Performed data analysis for AI applications',
        'Worked with statistics, probability, and linear algebra concepts',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Experience
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-700 dark:to-gray-600 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                    <Briefcase className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                      {exp.role}
                    </h3>
                    <p className="text-lg text-gray-700 dark:text-gray-200 font-medium">
                      {exp.company}
                    </p>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600 dark:text-gray-300">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {exp.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {exp.period}
                      </span>
                    </div>
                  </div>
                </div>
                <span className="inline-block px-4 py-2 bg-blue-600 text-white rounded-full text-sm font-medium whitespace-nowrap">
                  {exp.type}
                </span>
              </div>

              <div className="ml-0 md:ml-14">
                <ul className="space-y-3">
                  {exp.responsibilities.map((resp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-gray-700 dark:text-gray-200"
                    >
                      <span className="w-2 h-2 bg-blue-600 dark:bg-cyan-400 rounded-full mt-2 flex-shrink-0"></span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
