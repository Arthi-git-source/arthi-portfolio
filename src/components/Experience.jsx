import Reveal from "./Reveal";

export default function Experience() {
  const experiences = [
    {
      role: "Cloud & Application Intern",
      company: "KONE Elevator India Pvt Ltd",
      details:
        "Worked with AWS-based cloud workflows, secure data transfer methods, and real-time monitoring basics.",
    },
    {
      role: "Data Science Intern",
      company: "NLCIL (Neyveli Lignite Corporation)",
      details:
        "Gained experience in data cleaning, collection, and Excel-based reporting within large-scale operations.",
    },
    {
      role: "AI/ML Intern",
      company: "Edunet Foundation",
      details:
        "Built and evaluated ML models in Python; prototyped web applications using Streamlit.",
    },
  ];

  return (
    <Reveal delay={0.15}>
      <section id="experience" className="py-24">
        <h2 className="text-3xl font-bold mb-10 text-white">Experience</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <Reveal delay={0.2 + index * 0.1} key={exp.role}>
              <div
                className="p-6 rounded-xl bg-white/5 border border-white/10 
                backdrop-blur-xl transition-all duration-300 
                hover:bg-white/10 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(255,45,149,0.2)]"
              >
                <h3 className="text-lg font-semibold text-neonBlue">
                  {exp.role}
                </h3>

                <p className="text-sm text-gray-300 mt-1">{exp.company}</p>

                <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                  {exp.details}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
