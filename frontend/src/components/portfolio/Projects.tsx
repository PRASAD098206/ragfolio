import { motion } from 'framer-motion'

const projects = [
  {
    title: 'GRUHAM – Intelligent Home Planning System',
    description:
      'Automates land validation, soil analysis, and budget-based house design. Handles blueprint workflows and engineer notifications using n8n event-driven pipelines.',
    tags: ['n8n', 'REST APIs', 'Webhooks', 'Automation'],
    icon: '🏠',
  },
  {
    title: 'Touchless Game Control System',
    description:
      'Controls games in real-time using hand gestures and eye tracking. Achieved 20–30 FPS performance using OpenCV and MediaPipe for smooth, hands-free interaction.',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI'],
    icon: '🎮',
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-12 px-4 border-t border-zinc-800/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-white mb-6">Projects</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="p-6 rounded-xl bg-zinc-900/40 border border-zinc-800 hover:border-blue-500/40 transition-all cursor-default group"
            >
              <div className="text-3xl mb-3">{project.icon}</div>
              <h3 className="font-medium text-white text-base group-hover:text-blue-300 transition-colors">{project.title}</h3>
              <p className="text-sm text-zinc-400 mt-2 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-xs bg-blue-500/10 border border-blue-500/20 text-blue-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
