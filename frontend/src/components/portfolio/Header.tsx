export function Header() {
  return (
    <header className="border-b border-zinc-800/80 sticky top-0 z-10 bg-zinc-950/90 backdrop-blur">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="#" className="font-semibold text-zinc-100 hover:text-white transition-colors">
          Varaprasad M.
        </a>
        <nav className="flex items-center gap-6">
          <a href="#about" className="text-sm text-zinc-400 hover:text-white transition-colors">About</a>
          <a href="#projects" className="text-sm text-zinc-400 hover:text-white transition-colors">Projects</a>
          <a href="#education" className="text-sm text-zinc-400 hover:text-white transition-colors">Education</a>
          <a
            href="mailto:prasad76749@gmail.com"
            className="text-sm px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-500 text-white transition-colors"
          >
            Hire Me
          </a>
        </nav>
      </div>
    </header>
  )
}
