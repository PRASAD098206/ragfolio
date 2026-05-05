import { motion } from 'framer-motion'

export function About() {
  const stats = [
    { label: 'CGPA', value: '9.16' },
    { label: 'Projects', value: '2+' },
    { label: 'Certifications', value: '3' },
    { label: 'Batch', value: '2027' },
  ]

  return (
    <section className="py-12 px-4 border-t border-zinc-800/50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-white mb-4">About</h2>
        <p className="text-zinc-400 leading-relaxed mb-8">
          I'm a 2nd-year CSE student at <span className="text-white font-medium">Lendi Institute of Engineering and Technology</span>, Andhra Pradesh,
          passionate about building systems that solve real problems. My work spans workflow automation
          (GRUHAM — intelligent home planning) and real-time computer vision (touchless game control at 20–30 FPS).
          I thrive at the intersection of AI, automation, and software engineering.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800 text-center"
            >
              <div className="text-2xl font-bold text-blue-400">{stat.value}</div>
              <div className="text-xs text-zinc-500 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
