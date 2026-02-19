import { motion } from 'motion/react';
import { GraduationCap, Briefcase } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-12"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-gray-900 rounded-xl p-8 shadow-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold text-white mb-4">Professional Summary</h3>
            <p className="text-gray-300 leading-relaxed">
              I am a dedicated Python and IoT Developer with a strong foundation in Electronics & Communication Engineering. 
              My expertise lies in creating innovative IoT solutions, developing embedded systems, and implementing machine learning 
              algorithms. I am passionate about leveraging technology to solve real-world problems and continuously expanding my 
              knowledge in emerging technologies.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-gray-900 rounded-xl p-8 shadow-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-lg">
                  <GraduationCap className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">Education</h3>
                  <div className="space-y-2">
                    <p className="text-gray-300">B.Tech in Electronics & Communication Engineering</p>
                    <p className="text-cyan-400">CGPA: 7.2</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-900 rounded-xl p-8 shadow-xl border border-gray-700 hover:border-cyan-500/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-lg">
                  <Briefcase className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-4">Internship Experience</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-cyan-400 font-medium">IoT Intern</p>
                      <p className="text-gray-400 text-sm">Hands-on experience with IoT devices and systems</p>
                    </div>
                    <div>
                      <p className="text-cyan-400 font-medium">Data Science Intern</p>
                      <p className="text-gray-400 text-sm">Applied machine learning and data analysis techniques</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
