import { motion } from 'framer-motion'

const education = [
  {
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'Lendi Institute of Engineering and Technology',
    year: '2023 – 2027',
    detail: 'CGPA: 9.16 | Focus on AI/ML, DSA, and Software Development. Active in ML & Automation workshops.',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Sri Chaitanya Junior College',
    year: '2021 – 2023',
    detail: 'GPA: 9.0',
  },
  {
    degree: 'SSC',
    institution: 'Deepthi English Medium High School',
    year: '2020 – 2021',
    detail: 'GPA: 9.6',
  },
]

const certifications = [
  'NPTEL: Data Science for Engineers',
  'TCS iON Career Edge – Young Professional',
  'Versant English Certification',
]

export function Education() {
  return (
    <section className="py-12 px-4 border-t border-zinc-800/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-white mb-6">Education</h2>
        <div className="space-y-4 mb-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-zinc-900/30 border border-zinc-800/80 hover:bg-zinc-900/50 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1">
                <h3 className="text-base font-medium text-white">{edu.degree}</h3>
                <span className="text-sm text-zinc-500 font-mono">{edu.year}</span>
              </div>
              <p className="text-zinc-400 text-sm">{edu.institution}</p>
              <p className="text-sm text-zinc-500 mt-2 italic">{edu.detail}</p>
            </motion.div>
          ))}
        </div>

        <h2 className="text-2xl font-semibold text-white mb-4">Certifications</h2>
        <div className="flex flex-wrap gap-3">
          {certifications.map((cert, i) => (
            <motion.span
              key={cert}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="px-4 py-2 rounded-lg bg-zinc-900/40 border border-zinc-800 text-zinc-300 text-sm hover:border-blue-500/40 transition-colors"
            >
              🏅 {cert}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  )
}
