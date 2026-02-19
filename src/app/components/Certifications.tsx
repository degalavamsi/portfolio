import { motion } from 'motion/react';
import { Award, CheckCircle } from 'lucide-react';

export function Certifications() {
  const certifications = [
    {
      title: 'NPTEL IoT',
      issuer: 'IIT Kharagpur',
      description: 'Comprehensive certification in Internet of Things covering fundamentals, protocols, and applications.',
      date: '2023',
    },
    {
      title: 'ARM Certification',
      issuer: 'EDX',
      description: 'Professional certification in ARM architecture and embedded systems development.',
      date: '2023',
    },
    {
      title: 'Data Science Internship',
      issuer: 'Brain O Vision',
      description: 'Completed intensive internship program focused on data analysis, machine learning, and Python.',
      date: '2023',
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Certifications
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 mx-auto mb-12"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-cyan-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/20"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-lg flex-shrink-0">
                  <Award className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-1">{cert.title}</h3>
                  <p className="text-cyan-400 text-sm">{cert.issuer}</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm mb-4 leading-relaxed">{cert.description}</p>
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <CheckCircle size={16} className="text-cyan-400" />
                <span>{cert.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
