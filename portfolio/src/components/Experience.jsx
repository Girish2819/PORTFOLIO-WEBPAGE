import React, { useState, useEffect } from "react";
import { useScrollAnimationWithRef } from "../hooks/useScrollAnimation";
import ScrollReveal from "./ScrollReveal";

const Experience = () => {
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
  const [setRef, isVisible] = useScrollAnimationWithRef(0.1, 200);

  // Mouse tracking for glow effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePosition({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const experiences = [
   {
  title: "SDE Intern",
  company: "SalahKart (NextRaise)",
  date: "Aug 2025 – Oct 2025",
  details: [
    "Built responsive front-end features with React, Next.js, TypeScript, and Tailwind CSS, improving usability and cross-browser compatibility.",
    "Developed AI-powered Chrome extension workflows using JavaScript, TypeScript, Manifest V3, and the Gemini API to automate LinkedIn outreach and draft personalized messages and emails.",
    "Collaborated with cross-functional teams to debug, review, and integrate production features using Git, GitHub, and CI/CD workflows.",
  ],
},
  ];

  return (
    <section id="experience" className="section-padding relative z-30">
      <div ref={setRef} className="relative z-10">
        <div className={`transition-all duration-1000 ease-out ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-5xl md:text-6xl font-bold mb-12 text-center text-white underline decoration-amber-400 underline-offset-8">Experience</h2>
        </div>
        <div className="relative max-w-6xl mx-auto space-y-8">
          {experiences.map((exp, i) => (
            <ScrollReveal
              key={i}
              className="w-full md:w-3/4 mx-auto"
              delay={i * 180}
            >
              <div className="bg-gradient-to-br from-black/90 to-amber-950/30 backdrop-blur-lg p-6 rounded-xl border-2 border-amber-500/50 shadow-lg shadow-amber-500/20">
                <div className="flex justify-between mb-2">
                  <h3 className="text-2xl md:text-3xl font-bold text-white">{exp.title}</h3>
                  <span className="text-lg md:text-xl text-gray-400">{exp.date}</span>
                </div>
                <p className="text-lg md:text-xl text-gray-300">{exp.company}</p>
                <ul className="list-disc list-inside text-sm md:text-base text-gray-300 mt-2">
                  {exp.details.map((d, idx) => <li key={idx}>{d}</li>)}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
