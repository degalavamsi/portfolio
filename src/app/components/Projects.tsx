import { motion } from 'motion/react';
import { ExternalLink, Users } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: 'Smart Baggage Tracker Using IoT',
      description: 'An innovative IoT-based solution for tracking baggage in real-time. The system uses GPS, RFID, and wireless communication to provide live location updates and alerts for lost or misplaced luggage, ensuring enhanced security and convenience for travelers.',
      techStack: ['IoT', 'Python', 'GPS', 'RFID', 'Embedded Systems'],
      isTeamLead: false,
    },
    {
      title: 'AI-Based Ventilation KPI Using Embedded IoT Devices',
      description: 'Led a team to develop an intelligent ventilation monitoring system that uses AI and embedded IoT devices to track and optimize air quality metrics. The system provides real-time KPI dashboards and predictive analytics for maintaining optimal indoor air quality.',
      techStack: ['IoT', 'Python', 'Machine Learning', 'Embedded Systems', 'Data Analytics'],
      isTeamLead: true,
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-12"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-900 rounded-xl overflow-hidden border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20"
            >
              <div className="p-8">
                {project.isTeamLead && (
                  <div className="flex items-center gap-2 mb-3">
                    <Users size={18} className="text-cyan-400" />
                    <span className="text-cyan-400 text-sm font-medium">Team Lead</span>
                  </div>
                )}
                <h3 className="text-2xl font-semibold text-white mb-4">{project.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
                
                <div className="mb-6">
                  <h4 className="text-sm text-gray-400 mb-3">Tech Stack:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-400 rounded-full text-sm border border-cyan-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors duration-300 group">
                  <span>View Details</span>
                  <ExternalLink size={18} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
