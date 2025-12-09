import { useState } from "react";
import Reveal from "./Reveal";

export default function Projects() {
  const [showVideo, setShowVideo] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(null);

  const projects = [
    {
      title: "Smart Health Diagnosis – Anaemia Detection",
      tech: ["TensorFlow", "ResNet50", "EfficientNet", "Python"],
      summary:
        "Built an image classification model for detecting anaemia using nail images. Achieved 90% accuracy with Streamlit-based access.",
      video: "/demo1.mp4",
    },
    {
      title: "Career Match Finder",
      tech: ["React.js", "Bootstrap", "JavaScript"],
      summary:
        "Interactive job recommendation app with a 4-question questionnaire that generates personalized career suggestions.",
      video: "/demo.mp4",
    },
  ];

  return (
    <Reveal delay={0.2}>
      <section id="projects" className="py-24">
        <h2 className="text-3xl font-bold mb-8 text-white">Projects</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md hover:bg-white/10 transition"
            >
              <h3 className="text-xl font-semibold text-neonPink">
                {project.title}
              </h3>

              {/* Tech badges */}
              <div className="flex flex-wrap gap-2 mt-3">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 text-xs rounded-full bg-white/10 border border-white/20 text-gray-200"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Summary */}
              <p className="text-sm text-gray-400 mt-4 leading-relaxed">
                {project.summary}
              </p>

              {/* View Demo Button */}
              <div className="mt-6">
                <button
                  onClick={() => {
                    setCurrentVideo(project.video); // STORE CORRECT VIDEO
                    setShowVideo(true); // OPEN POPUP
                  }}
                  className="px-4 py-2 text-xs rounded-full border border-white/20 hover:bg-white/10 transition"
                >
                  View Demo
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* VIDEO POPUP */}
        {showVideo && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50">
            <div className="relative w-[90%] max-w-3xl">

              {/* IMPORTANT: PLAYS THE CORRECT VIDEO */}
              <video
                src={currentVideo}
                controls
                autoPlay
                className="w-full rounded-lg shadow-lg"
              ></video>

              {/* Close Button */}
              <button
                onClick={() => {
                  setShowVideo(false);
                  setCurrentVideo(null);
                }}
                className="absolute top-3 right-3 bg-white/20 px-3 py-1 rounded-full text-sm hover:bg-white/30"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </section>
    </Reveal>
  );
}
