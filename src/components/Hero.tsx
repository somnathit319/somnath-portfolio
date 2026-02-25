import { Github, Linkedin, Download, ArrowDown } from "lucide-react";
import profile from "../profile.jpeg";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          
          {/* LEFT SIDE */}
          <div className="text-center lg:text-left space-y-6 max-w-2xl">
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                Somnath S
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300">
              Aspiring Software Developer | Python Developer | Data Enthusiast
            </p>

            <p className="text-lg text-gray-500 dark:text-gray-400">
              B.Tech Information Technology Student
            </p>

            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              
              <a
                href="https://github.com/venkaat2508"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-all hover:scale-105 shadow-lg"
              >
                <Github className="w-5 h-5" />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/somnath-s-203746357"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-lg"
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>

              <a
                href="/Somnath_Resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg hover:shadow-xl transition-all hover:scale-105 shadow-lg"
              >
                <Download className="w-5 h-5" />
                Resume
              </a>
            </div>
          </div>

          {/* RIGHT SIDE - IMAGE */}
          <div className="relative">
            
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full blur-2xl opacity-30"></div>

            <img
              src={profile}
              alt="Somnath S"
              className="relative w-64 h-64 sm:w-80 sm:h-80 object-cover rounded-full border-4 border-white dark:border-gray-800 shadow-2xl hover:scale-105 transition-transform duration-500"
            />
          </div>

        </div>
      </div>
    </section>
  );
}