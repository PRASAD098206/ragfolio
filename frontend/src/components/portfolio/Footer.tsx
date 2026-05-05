import { BackendStatus } from '../BackendStatus'

export function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 py-8 px-4 mt-auto">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <div>© {new Date().getFullYear()} Varaprasad Mamidipaka. All rights reserved.</div>
        <div className="flex items-center gap-4">
          <a href="https://github.com/PRASAD098206a" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href="https://www.linkedin.com/in/varaprasad-mamidipaka-a32369362" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="mailto:prasad76749@gmail.com" className="hover:text-white transition-colors">Email</a>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/50 border border-zinc-800" title="System Status">
            <span className="text-xs uppercase tracking-wider text-zinc-600">RAG API</span>
            <BackendStatus />
          </div>
        </div>
      </div>
    </footer>
  )
}
