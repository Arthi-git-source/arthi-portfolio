import Reveal from "./Reveal";

export default function Skills() {
  return (
    <Reveal delay={0.1}>
      <section id="skills" className="py-24">
        <h2 className="text-3xl font-bold mb-8 text-white">Skills</h2>

        <div className="grid md:grid-cols-2 gap-10">
          
          {/* Programming */}
          <div>
            <h3 className="text-xl font-semibold mb-3 text-neonBlue">Programming</h3>
            <div className="flex flex-wrap gap-3">
              {["Python", "JavaScript (ES6)", "HTML5", "CSS3"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm rounded-full bg-white/5 border border-white/10 text-gray-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Frontend */}
          <div>
            <h3 className="text-xl font-semibold mb-3 text-neonPink">Frontend</h3>
            <div className="flex flex-wrap gap-3">
              {["React.js", "Tailwind CSS", "Bootstrap"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm rounded-full bg-white/5 border border-white/10 text-gray-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* ML / Tools */}
          <div>
            <h3 className="text-xl font-semibold mb-3 text-neonBlue">ML & Tools</h3>
            <div className="flex flex-wrap gap-3">
              {["TensorFlow", "Streamlit", "GitHub", "Postman"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm rounded-full bg-white/5 border border-white/10 text-gray-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Cloud / Databases */}
          <div>
            <h3 className="text-xl font-semibold mb-3 text-neonPink">Cloud & Databases</h3>
            <div className="flex flex-wrap gap-3">
              {["Firebase", "AWS (Beginner)", "MySQL"].map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 text-sm rounded-full bg-white/5 border border-white/10 text-gray-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>
    </Reveal>
  );
}
