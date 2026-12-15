import React, { useState, useEffect, useRef } from "react";
import { Code, ExternalLink, Github, Eye, Calendar, User, Star, ArrowRight } from "lucide-react";
import { useScrollAnimationWithRef } from "../hooks/useScrollAnimation";

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState(null);
  const [setRef, isVisible] = useScrollAnimationWithRef(0.1, 200);
  const projectCanvasRef = useRef(null);
  const projectCardRefs = useRef([]);
  const [connectorLayout, setConnectorLayout] = useState({ width: 0, height: 0, paths: [] });

  const projects = [

{
  title: "AI Code Review Agent",
  year: "", // Add the year you built it
  description:
    "Built a full-stack application that automatically reviews GitHub pull requests. It analyzes code changes for potential security issues, code smells, naming inconsistencies, and best-practice violations, then posts inline feedback and displays review summaries and scores in a dashboard.",
  tech: [
    "React", "Vite", "Python", "FastAPI", "LangGraph",
    "LangChain", "Gemini API", "MongoDB", "GitHub REST API",
  ],
  icon: "🔍",
  color: "#6366F1",
  github: "", // Add your GitHub repository URL
  demo: "", // Add your live demo URL
  featured: true,
  image: "/projects/ai-code-review-agent.webp", // Replace with your screenshot path
    github: "https://github.com/Girish2819/ai-code-review-agent",

  features: [
    "Signed GitHub Webhooks",
    "Multi-Agent Code Analysis",
    "Inline Pull Request Feedback",
    "Severity-Weighted Review Scores",
    "Review History Dashboard",
  ],
},
 {
  title: "Restaurant Website",
  year: "", // Add the year you built it
  description:
    "Built a responsive restaurant website that lets visitors browse the menu and quickly find opening hours, location, and contact details.",
  tech: ["React", "Tailwind CSS"], // Update to match your stack
  icon: "🍽️",
  color: "#D97706",
  github: "", // Add your GitHub repository URL
  demo: "", // Add your live website URL
  featured: true,
  image: "/projects/restaurant-website.webp",
  github: "https://github.com/Girish2819/restaurant-management-system",
  demo: "https://restaurant-management-system-azure.vercel.app/",
// Replace with your screenshot path
  features: [
    "Responsive Layout",
    "Digital Menu",
    "Opening Hours and Location",
    "Contact Information",
  ],
},
    {
      title: "E-Commerce Platform",
      // role: "Full Stack Developer",
      year: "2024",
      description:
        "Developed a full-stack e-commerce platform featuring JWT authentication, Braintree payment integration, product management, an admin dashboard, and a Groq API-powered AI chatbot.",
      tech: ["Node.js", "Express.js", "MongoDB", "React", "Python","Groq API", "Braintree", "JWT"],
      icon: "🛍️",
      color: "#47A248",
      // category: "fullstack",
      github: "https://github.com/Girish2819/ecommerce-app",
      demo: "http://ecommerce-app-gules-iota.vercel.app/",
      featured: true,
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      features: [
  "RESTful APIs",
  "Stripe Payments",
  "JWT Authentication",
  "MongoDB Database",
   "AI Chatbot",
  "Admin Dashboard",
],
    },
 {
  title: "AI Call Agent",
  role: "Full-Stack AI Project",
  year: "2025",
  description:
    "AI-powered institute inquiry agent that captures voice questions, converts speech to text, finds relevant institute information, generates intelligent answers with Gemini, and responds through voice.",
  tech: [
    "React",
    "TypeScript",
    "Node.js",
    "Express",
    "Gemini API",
    "Natural",
    "Web Speech API"
  ],
  icon: "📞",
  color: "#2A9D8F",
  category: "fullstack",
  github: "https://github.com/Girish2819/Ai-call-agent",
  demo: "https://ai-call-agent-git-main-girish2819s-projects.vercel.app/",

  featured: false,
  features: [
    "Voice-Based Institute Inquiry",
    "Speech-to-Text",
    "AI-Powered Answers",
    "Gemini API Integration",
    "Text-to-Speech",
    "FAQ & Intent Matching"
  ],
},

{
      title: "Hostel",
      role: "JavaScript Project",
      year: "2025",
      description: "A public JavaScript project for managing hostel information and workflows.",
      tech: ["JavaScript"],
      icon: "🏠",
      color: "#E76F51",
      category: "javascript",
      github: "https://github.com/Girish2819/Hostel",
      featured: false,
      features: ["Hostel Management", "Responsive Interface"],
    },
    
    {
      title: "Skill Connect Platform",
      // role: "Full Stack Developer",
      year: "2025",
      description:
        "Developed a full-stack web application to connect students and professionals based on their skills and interests. Includes profile management, messaging, and opportunity sharing features.",
      tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      icon: "🤝",
      color: "#00B5D8",
      category: "fullstack",
      github: "https://github.com/Girish2819/skill-connect", // replace with actual repo if different
      // demo: "#",
      featured: true,
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
      features: [
        "Skill-based User Matching",
        "Profile & Dashboard System",
        "Real-time Messaging",
        "Post & Share Opportunities",
        "Secure Authentication"
      ],
    },
    
    {
      title: "Portfolio Website",
      // role: "Full Stack Developer",
      year: "2025",
      description:
        "Built a dynamic personal portfolio website using the MERN stack to showcase my projects, skills, and professional experience. Implemented smooth animations, modular design, and backend data management for scalability.",
      tech: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      icon: "💼",
      color: "#6D28D9",
      category: "fullstack",
      github: "https://github.com/Girish2819/First_project_webTec.git",
      demo: "#",
      featured: true,
      image:
        "https://images.unsplash.com/photo-1604147706283-d7119b5f9cc4?w=600&h=400&fit=crop",
      features: [
        "Dynamic Project Management",
        "Smooth Animations & Transitions",
        "Backend Integration with MongoDB",
        "Responsive Design",
        "Optimized Performance"
      ],
    },
    
    {
      title: "GitHub Info",
      role: "JavaScript Project",
      year: "2025",
      description: "Paste any GitHub repository link to filter its information and export it as a CSV file.",
      tech: ["JavaScript"],
      icon: "📊",
      color: "#F4A261",
      category: "javascript",
      github: "https://github.com/Girish2819/github-info",
      featured: false,
      features: ["Repository Information", "CSV Export"],
    },
    {
      title: "Wall Calendar",
      role: "JavaScript Project",
      year: "2025",
      description: "Interactive calendar component created for a frontend engineering challenge.",
      tech: ["JavaScript"],
      icon: "📅",
      color: "#8AB17D",
      category: "javascript",
      github: "https://github.com/Girish2819/Wall-Calendar",
      featured: false,
      features: ["Interactive Calendar", "Frontend Engineering Challenge"],
    },
  ];

  useEffect(() => {
  const updateConnectors = () => {
    if (!projectCanvasRef.current) return;
    const canvasBounds = projectCanvasRef.current.getBoundingClientRect();
    const cards = projectCardRefs.current;
    const paths = cards.slice(0, -1).map((card, index) => {
      const nextCard = cards[index + 1];
      if (!card || !nextCard) return null;
      const cardBounds = card.getBoundingClientRect();
      const nextBounds = nextCard.getBoundingClientRect();
      const lineX = 0.5;
      const startY = cardBounds.bottom - canvasBounds.top;
      const endY = nextBounds.top - canvasBounds.top;
      const lineTop = Math.min(cardBounds.bottom, nextBounds.top);
      const lineBottom = Math.max(cardBounds.bottom, nextBounds.top);
      const visibleLineLength = Math.max(0, Math.min(lineBottom, window.innerHeight) - Math.max(lineTop, 0));
      const lineLength = Math.max(lineBottom - lineTop, 1);
      return {
        path: `M ${lineX} ${startY} L ${lineX} ${endY}`,
        dotX: lineX,
        dotY: (startY + endY) / 2,
        opacity: Math.min(1, visibleLineLength / lineLength),
      };
    }).filter(Boolean);

    setConnectorLayout({ width: canvasBounds.width, height: canvasBounds.height, paths });
  };

  let frame = null;
  const handleScroll = () => {
    if (!frame) frame = requestAnimationFrame(() => { updateConnectors(); frame = null; });
  };

  let rafLoopId = null;
  const trackTransition = (durationMs = 900) => {
    const start = performance.now();
    const step = (now) => {
      updateConnectors();
      if (now - start < durationMs) rafLoopId = requestAnimationFrame(step);
      else rafLoopId = null;
    };
    rafLoopId = requestAnimationFrame(step);
  };

  const initialFrame = requestAnimationFrame(() => { updateConnectors(); trackTransition(); });
  const resizeObserver = new ResizeObserver(updateConnectors);
  if (projectCanvasRef.current) resizeObserver.observe(projectCanvasRef.current);
  projectCardRefs.current.forEach((card) => card && resizeObserver.observe(card));

  const handleTransitionEnd = () => updateConnectors();
  projectCardRefs.current.forEach((card) => card && card.addEventListener("transitionend", handleTransitionEnd));

  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", handleScroll);

  return () => {
    cancelAnimationFrame(initialFrame);
    if (frame) cancelAnimationFrame(frame);
    if (rafLoopId) cancelAnimationFrame(rafLoopId);
    resizeObserver.disconnect();
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", handleScroll);
    projectCardRefs.current.forEach((card) => card && card.removeEventListener("transitionend", handleTransitionEnd));
  };
}, [projects.length]); // isVisible removed

  return (
    <section id="projects" className="section-padding relative z-30">
      <div ref={setRef} className="container-max relative z-10">
        <div className={`text-center mb-8 xs:mb-12 sm:mb-16 px-2 xs:px-4 transition-all duration-1000 ease-out ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 xs:mb-4 sm:mb-6 text-white">
            Featured Projects
          </h2>
          <div className="w-16 xs:w-20 sm:w-24 md:w-28 h-1 bg-gradient-to-r from-amber-400 to-amber-700 mx-auto rounded-full mb-3 xs:mb-4 sm:mb-6"></div>
          <p className="text-gray-300 text-sm xs:text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            A showcase of my recent work and creative solutions
          </p>
        </div>

        {/* Projects Zigzag Layout */}
        <div ref={projectCanvasRef} className="project-canvas relative">
          {connectorLayout.paths.length > 0 && (
            <svg
              className="project-connector-overlay"
              viewBox={`0 0 1 ${connectorLayout.height}`}
              preserveAspectRatio="xMidYMin meet"
              aria-hidden="true"
            >
              <defs>
                <filter id="project-connector-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
                  {connectorLayout.paths.map((connector, index) => (
  <g key={index} style={{ opacity: connector.opacity }}>
    <path
      className="project-connector-path project-connector-path-base"
      d={connector.path}
    />
    <path
      className="project-connector-path"
      d={connector.path}
      filter="url(#project-connector-glow)"
    />
    <circle
  className="project-connector-spark"
  r="2.5"          // was 4
  filter="url(#project-connector-glow)"
  style={{
    offsetPath: `path('${connector.path}')`,
    animationDelay: `${index * 0.35}s`,
  }}
/>
  </g>
))}
            </svg>
          )}
          {projects.map((project, index) => (
            <React.Fragment key={index}>
              <div className="flex justify-center mb-36">
              <div ref={(element) => { projectCardRefs.current[index] = element; }} className="project-card-shell w-full max-w-xs xs:max-w-sm sm:max-w-md md:max-w-lg lg:max-w-3xl">
                <div className="glass-effect rounded-2xl overflow-hidden card-hover group">
                  {/* Project Content */}
                  <div className="p-3 xs:p-4 sm:p-6 md:p-7">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        {/* Project Icon */}
                        <div 
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                          style={{ backgroundColor: project.color }}
                        >
                          {project.icon}
                        </div>
                        <div>
                          <h3 className="text-lg xs:text-xl sm:text-xl md:text-2xl font-bold text-white group-hover:text-white transition-colors duration-300 mb-1">
                            {project.title}
                          </h3>
                            {/* <div className="flex items-center gap-2 text-amber-300 font-semibold text-xs">
                            <User className="w-3 h-3" />
                            {project.role}
                          </div> */}
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-3">
                        {/* Featured Badge */}
                        {/* {project.featured && (
                          <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full text-white text-sm font-semibold">
                            <Star className="w-4 h-4" />
                            Featured
                          </div>
                        )} */}
                        <div>
                          <div className="flex items-center gap-2 text-gray-400 text-xs mb-1">
                            <Calendar className="w-3 h-3" />
                            <span>{project.year}</span>
                          </div>
                          {/* <span className="text-gray-500 text-xs bg-gray-800/30 px-2 py-1 rounded-full">
                            {project.category}
                          </span> */}
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-300 leading-relaxed mb-4 text-xs xs:text-sm sm:text-sm md:text-base">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="mb-4 p-3 bg-gray-800/50 rounded-xl">
                      <h5 className="text-amber-400 font-semibold mb-2 text-xs">Key Features:</h5>
                      <div className="flex flex-wrap gap-1">
                        {project.features.map((feature, i) => (
                          <span key={i} className="px-2 py-1 bg-amber-500/20 text-amber-300 text-xs rounded-full">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={techIndex}
                          className="px-2 py-1 bg-gray-800/50 text-gray-300 text-xs rounded-full border border-amber-500/30 group-hover:border-amber-400/50 group-hover:text-amber-300 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-3 border-t border-amber-500/20">
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-xs text-gray-400 hover:text-amber-400 transition-colors duration-300 px-3 py-1 rounded-lg hover:bg-gray-800/50"
                      >
                        <Github size={14} />
                        <span>Code</span>
                      </a>
                      {/* Demo button - commented out for E-Commerce Platform and Skill Connect Platform */}
                      {project.demo && (
                        <a 
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-xs text-gray-400 hover:text-amber-400 transition-colors duration-300 px-3 py-1 rounded-lg hover:bg-gray-800/50"
                        >
                          <ExternalLink size={16} />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="glass-effect rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Interested in working together?
            </h3>
            <p className="text-gray-300 mb-6">
              I deliver end-to-end full-stack products, from concept and design through development and deployment.
            </p>
            <a
              href="#contact"
              className="btn-primary inline-flex items-center gap-2 px-8 py-3 rounded-full text-white font-semibold hover:scale-105 transition-all duration-300"
            >
              Get In Touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
        </div>
      </section>
  );
};

export default Projects;