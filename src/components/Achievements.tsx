import { Trophy, Calendar } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      title: '2024 Ideathon Winner',
      date: 'February 12, 2024',
      description:
        'Won the prestigious Ideathon competition, demonstrating innovative thinking and problem-solving abilities.',
    },
  ];

  return (
    <section
      id="achievements"
      className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Achievements
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-1 gap-8 max-w-3xl mx-auto">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-gray-700 dark:to-gray-600 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-md">
                  <Trophy className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {achievement.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 mb-3">
                    <Calendar className="w-4 h-4" />
                    {achievement.date}
                  </div>
                  <p className="text-gray-700 dark:text-gray-200 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
