import { motion } from 'framer-motion'

const experiences = [
  {
    role: 'ML & Automation Workshop Participant',
    org: 'Lendi Institute of Engineering and Technology',
    period: '2023 – Present',
    color: 'bg-blue-500',
    description:
      'Participated in hands-on ML and Automation workshops, applying concepts to real-world projects. Built GRUHAM (intelligent home planning automation) and Touchless Game Control (computer vision system) as part of academic and self-initiated work.',
  },
  {
    role: 'Self-Directed Project Developer',
    org: 'Independent',
    period: '2023 – Present',
    color: 'bg-zinc-700',
    description:
      'Designed and implemented end-to-end systems including an n8n-based workflow automation pipeline for home planning and a real-time gesture-controlled gaming interface using OpenCV and MediaPipe, achieving 20–30 FPS performance.',
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-12 px-4 border-t border-zinc-800/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-white mb-6">Experience</h2>
        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="relative pl-8 border-l border-zinc-800"
            >
              <div className={`absolute w-3 h-3 ${exp.color} rounded-full -left-[6.5px] top-1.5 ring-4 ring-zinc-950`}></div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                <h3 className="text-lg font-medium text-white">{exp.role}</h3>
                <span className="text-sm text-zinc-500">{exp.period}</span>
              </div>
              <p className="text-blue-400 text-sm mb-3">{exp.org}</p>
              <p className="text-zinc-400 text-sm leading-relaxed">{exp.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
