export default function Navbar() {
  return (
    <nav className="flex items-center justify-between py-5 px-6 md:px-12 bg-black/40 backdrop-blur-md sticky top-0 z-50 border-b border-white/5">
      
      {/* Logo */}
      <div className="text-lg font-bold tracking-tight">
        arthi<span className="text-neonPink">.dev</span>
      </div>

      {/* Nav Links */}
      <div className="hidden md:flex gap-8 text-sm text-gray-300">
        <a href="#skills" className="hover:text-white transition">Skills</a>
        <a href="#experience" className="hover:text-white transition">Experience</a>
        <a href="#projects" className="hover:text-white transition">Projects</a>
        <a href="#contact" className="hover:text-white transition">Contact</a>
      </div>

      {/* Contact button */}
      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=arthi.adr@gmail.com"

        className="px-4 py-2 rounded-full text-sm border border-white/20 hover:bg-white/10 transition"
      >
        Email Me
      </a>
    </nav>
  );
}
