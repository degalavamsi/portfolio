import { motion } from 'motion/react';
import { Code, Globe, Database, Cpu, Wrench } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      title: 'Programming',
      icon: Code,
      skills: ['Python'],
      color: 'from-cyan-500 to-blue-600',
    },
    {
      title: 'Web Technologies',
      icon: Globe,
      skills: ['HTML', 'CSS'],
      color: 'from-blue-500 to-purple-600',
    },
    {
      title: 'Database',
      icon: Database,
      skills: ['SQL', 'MongoDB'],
      color: 'from-purple-500 to-pink-600',
    },
    {
      title: 'Technologies',
      icon: Cpu,
      skills: ['IoT', 'Machine Learning', 'Robotics'],
      color: 'from-pink-500 to-red-600',
    },
    {
      title: 'Tools',
      icon: Wrench,
      skills: ['VS Code', 'Git', 'GitHub', 'Eclipse'],
      color: 'from-orange-500 to-yellow-600',
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-12"></div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20"
              >
                <div className={`bg-gradient-to-br ${category.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-gray-700 text-cyan-400 rounded-full text-sm border border-cyan-500/30 hover:bg-cyan-500/10 transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Skills Progress Bars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-12 bg-gray-800 rounded-xl p-8 border border-gray-700"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">Proficiency Levels</h3>
          <div className="space-y-6">
            {[
              { name: 'Python', level: 90 },
              { name: 'IoT Development', level: 85 },
              { name: 'Machine Learning', level: 75 },
              { name: 'Embedded Systems', level: 80 },
              { name: 'Web Development', level: 70 },
            ].map((skill, index) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-300">{skill.name}</span>
                  <span className="text-cyan-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 h-full rounded-full"
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
