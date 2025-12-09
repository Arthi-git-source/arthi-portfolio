import Reveal from "./Reveal";

export default function Footer() {
  return (
    <Reveal delay={0.25}>
      <footer id="contact" className="w-full py-16 bg-black flex flex-col items-center gap-6">
        
        {/* Branding */}
        <h3 className="text-2xl font-bold tracking-wide">
          Arthi<span className="text-neonPink"> Devanathan</span>
        </h3>

        {/* Tagline */}
        <p className="text-gray-400 text-sm">
          "AI will amplify human potential."
        </p>

        {/* Contact Buttons */}
        <div className="flex gap-4">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=arthi.adr@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 text-sm rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-105 transition"
          >
            Email
          </a>

          <a
            href="https://www.linkedin.com/in/arthi-d-976511257?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 text-sm rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-105 transition"
          >
            LinkedIn
          </a>
        </div>

        {/* Neon Divider */}
        <div className="w-40 h-0.5 bg-linear-to-r from-neonBlue to-neonPink blur-sm mt-6"></div>
      </footer>
    </Reveal>
  );
}
