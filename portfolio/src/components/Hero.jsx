import React, { useState, useEffect } from "react";
import { Github, Linkedin, Twitter, Mail, ChevronDown } from "lucide-react";
import profilePic from "../assets/pic.jpeg";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [displayedName, setDisplayedName] = useState('');
  const [displayedHello, setDisplayedHello] = useState('');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Typewriter effect for "Hello, I'm"
  useEffect(() => {
    const hello = "Hello, I'm";
    let index = 0;
    const timer = setInterval(() => {
      if (index < hello.length) {
        setDisplayedHello(hello.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
        // Start name animation after hello is complete
        setTimeout(() => {
          const name = "Girish Ranjan";
          let nameIndex = 0;
          const nameTimer = setInterval(() => {
            if (nameIndex < name.length) {
              setDisplayedName(name.slice(0, nameIndex + 1));
              nameIndex++;
            } else {
              clearInterval(nameTimer);
            }
          }, 150);
        }, 500);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const scrollToExperience = () => {
    const experienceSection = document.getElementById('experience');
    if (experienceSection) {
      experienceSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, href: "https://github.com/Girish2819", label: "GitHub", color: "hover:text-gray-400" },
    { icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/in/girish-ranjan-b00717288", label: "LinkedIn", color: "hover:text-amber-400" },
    { icon: <Twitter className="w-5 h-5" />, href: "https://x.com/GIRI28012004", label: "Twitter", color: "hover:text-amber-400" },
    { icon: <Mail className="w-5 h-5" />, href: "https://mail.google.com/mail/?view=cm&fs=1&to=girishranjan71@gmail.com", label: "Email", color: "hover:text-red-400" },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-white overflow-hidden px-4 pt-24 pb-16 z-30"
    >
      <div className="max-w-6xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 relative z-10">
        <div className="text-left flex-1 max-w-2xl lg:max-w-3xl space-y-7 lg:order-1">
          <div className="space-y-3">
            <p className={`hero-script text-white/90 text-3xl sm:text-4xl transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              {displayedHello}
            </p>
            <h1 className="hero-name text-6xl sm:text-7xl lg:text-8xl leading-none text-white">
              <span className={`inline-block transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                {displayedName}
              </span>
            </h1>
            <div className="font-sans text-base sm:text-lg font-semibold uppercase tracking-[0.28em] text-amber-500">
              <span className={`inline-block transition-all duration-1000 delay-600 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}>
                Software Developer
              </span>
            </div>
            <div className="relative mx-auto mt-5 h-64 w-64 rounded-3xl border border-white/[0.12] bg-white/[0.03] p-3 shadow-2xl shadow-black/30 backdrop-blur-lg sm:h-72 sm:w-72 lg:hidden">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
                <img
                  src={profilePic}
                  alt="Girish Ranjan"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black/40 via-transparent to-amber-400/10" />
              </div>
              <div aria-hidden="true" className="profile-photo-square inset-3" />
              <div aria-hidden="true" className="profile-photo-square profile-photo-square--second inset-4" />
            </div>
          </div>

          <p className={`max-w-[680px] font-sans text-base sm:text-lg leading-[1.65] text-slate-300 transition-all duration-1000 delay-900 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
I’m a <span className="font-semibold text-amber-400">Computer Science</span> undergraduate at RGIPT and a <span className="font-semibold text-amber-400">Full-Stack Developer</span> who builds reliable, user-friendly applications with <span className="font-semibold text-amber-400">C++, Python, JavaScript, and TypeScript</span>. My web stack includes <span className="font-semibold text-amber-400">React, Next.js, Tailwind CSS, Node.js, Express, MongoDB, and PostgreSQL</span>. I work with <span className="font-semibold text-amber-400">Linux and Docker</span> and am familiar with <span className="font-semibold text-amber-400">AWS and Microsoft Azure</span>. I’ve integrated <span className="font-semibold text-amber-400">large language models (LLMs)</span> into applications and am developing my skills in <span className="font-semibold text-amber-400">AI/ML and system design</span>, building on a foundation in <span className="font-semibold text-amber-400">data structures and algorithms, object-oriented programming, operating systems, computer networks, and database management systems</span>.          </p>

          <div className={`flex flex-wrap items-center gap-4 transition-all duration-1000 delay-1200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <button
              onClick={scrollToExperience}
              className="group inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-3 text-sm font-semibold text-[#0D0F12] shadow-lg shadow-amber-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-400 hover:shadow-amber-500/40"
            >
              <span>explore me</span>
              <ChevronDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </button>
            <div className="flex items-center gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:border-amber-400/50 hover:bg-amber-500/10 hover:text-white ${social.color}`}
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden w-full flex-shrink-0 justify-center lg:order-2 lg:flex lg:w-auto">
          <div className="group relative p-3 sm:p-4">
            <div className="absolute right-0 top-0 h-20 w-20 border-r-2 border-t-2 border-amber-500/80" />
            <div aria-hidden="true" className="profile-photo-square inset-3 sm:inset-4" />
            <div aria-hidden="true" className="profile-photo-square profile-photo-square--second inset-4 sm:inset-5" />
            <div className="relative h-64 w-64 overflow-hidden rounded-3xl border border-white/[0.12] bg-white/[0.03] p-3 shadow-2xl shadow-black/30 backdrop-blur-lg sm:h-72 sm:w-72 lg:h-80 lg:w-80">
              <div className="relative h-full w-full overflow-hidden rounded-2xl">
              <img
                src={profilePic}
                alt="Girish Ranjan"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-black/40 via-transparent to-amber-400/10" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

