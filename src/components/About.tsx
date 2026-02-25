import { User, Mail, Phone, MapPin } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <User className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Who I Am
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  I'm a passionate B.Tech Information Technology student at Panimalar Engineering College,
                  Chennai, with a strong foundation in software development and data analytics. I thrive on
                  solving complex problems and building innovative solutions using modern technologies.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-cyan-100 dark:bg-cyan-900/30 rounded-lg">
                <User className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  What I Do
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  I specialize in Python development, data analysis, and building web applications.
                  My experience includes working with Machine Learning, NLP, and full-stack development
                  using modern frameworks like React and Node.js.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-700 dark:to-gray-600 p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Contact Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white dark:bg-gray-800 rounded-lg">
                  <Mail className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                  <a
                    href="mailto:somnath.it2677@gmail.com"
                    className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    somnath.it2677@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2 bg-white dark:bg-gray-800 rounded-lg">
                  <Phone className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                  <a
                    href="tel:+918122089477"
                    className="text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    +91-8122089477
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2 bg-white dark:bg-gray-800 rounded-lg">
                  <MapPin className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Location</p>
                  <p className="text-gray-900 dark:text-white">Chennai, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
