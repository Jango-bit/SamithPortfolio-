import React, { useState, useEffect, useRef } from 'react';
import {
  Menu, X, Play, Github, Mail, ChevronDown, Award, Users, Zap
} from 'lucide-react';

export default function PhotographyPortfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const scrolled = window.scrollY;
      const total = docHeight - windowHeight;
      setScrollProgress((scrolled / total) * 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const sections = [
    {
      id: 1,
      title: "Urban Cinematic",
      category: "Video Editing",
      color: "from-purple-600 to-blue-600",
      description: "4K cinematic masterpiece with color grading"
    },
    {
      id: 2,
      title: "Nature Photography",
      category: "Photography",
      color: "from-green-600 to-teal-600",
      description: "Stunning landscape photography"
    },
    {
      id: 3,
      title: "Wedding Montage",
      category: "Video Production",
      color: "from-pink-600 to-rose-600",
      description: "Emotional wedding highlights"
    },
    {
      id: 4,
      title: "Product Photography",
      category: "Photography",
      color: "from-yellow-600 to-orange-600",
      description: "Commercial product showcase"
    },
    {
      id: 5,
      title: "Music Video",
      category: "Video Editing",
      color: "from-indigo-600 to-purple-600",
      description: "Professional music video production"
    }
  ];

  return (
    <div className="w-full bg-black text-white overflow-x-hidden" ref={containerRef}>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 z-50"
        style={{ width: `${scrollProgress}%`, boxShadow: '0 0 20px rgba(168, 85, 247, 0.6)' }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-black/70 z-40 border-b border-purple-500/20 h-20 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-4 flex justify-between items-center">
          <div className="text-3xl font-black">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600 bg-clip-text text-transparent">SAMITH</span>
            <span className="ml-2 text-white">M</span>
          </div>
          <div className="hidden md:flex gap-12">
            {['Home','Portfolio','About','Contact'].map(item => (
              <a
                key={item}
                href={`#${item}`}
                className="text-sm font-bold uppercase tracking-wider relative group"
                onClick={() => setMenuOpen(false)}
              >
                <span className="relative">
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-600 group-hover:w-full transition-all duration-500"></span>
                </span>
              </a>
            ))}
          </div>
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(prev => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <div className="absolute top-20 left-0 w-full bg-black/90 backdrop-blur-md flex flex-col items-center gap-8 py-8 md:hidden z-40">
            {['Home','Portfolio','About','Contact'].map(item => (
              <a
                key={item}
                href={`#${item}`}
                className="text-xl font-bold uppercase tracking-wide text-purple-400 hover:text-pink-500 transition"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center pt-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-900/30 via-black to-black"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 text-center px-4 space-y-8">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full blur-2xl opacity-50 animate-pulse"></div>
            <Play className="w-24 h-24 text-white relative animate-bounce-slow" fill="white" />
          </div>

          <div className="space-y-4">
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-black leading-tight uppercase tracking-tighter">
              <span className="block overflow-hidden">
                <span className="inline-block animate-slide-up" style={{ animationDelay: '0s' }}>I’M SAMITH</span>
              </span>
              <span className="block bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent overflow-hidden mt-2">
                <span className="inline-block animate-slide-up" style={{ animationDelay: '0.2s' }}>VISUAL ARTIST</span>
              </span>
            </h1>
          </div>

          <p
            className="text-lg md:text-2xl text-gray-300 max-w-3xl mx-auto opacity-0 animate-fade-in"
            style={{ animationDelay: '0.4s' }}
          >
            Professional photographer & video editor crafting extraordinary visual narratives
          </p>

          <div
            className="flex gap-6 justify-center flex-wrap pt-8 opacity-0 animate-fade-in"
            style={{ animationDelay: '0.6s' }}
          >
            <button className="group relative px-10 py-4 font-bold text-lg uppercase tracking-wider overflow-hidden rounded-full">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:from-pink-600 group-hover:to-purple-600 transition-all duration-700"></div>
              <span className="relative flex items-center gap-2">
                Explore Portfolio <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </span>
            </button>
            <button className="px-10 py-4 border-2 border-purple-500 font-bold text-lg uppercase tracking-wider rounded-full hover:bg-purple-500/20 hover:border-pink-500 transition-all duration-500">
              Get in Touch
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-purple-400" />
        </div>
      </section>

      {/* PORTFOLIO SECTIONS */}
      <div className="relative">
        {sections.map((section, idx) => (
          <section
            key={section.id}
            className="min-h-screen w-full relative overflow-hidden flex items-center justify-center group"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${section.color} opacity-10 group-hover:opacity-20 transition-opacity duration-1000`}
            ></div>

            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(168,85,247,.1)_25%,rgba(168,85,247,.1)_26%,transparent_27%,transparent_74%,rgba(168,85,247,.1)_75%,rgba(168,85,247,.1)_76%,transparent_77%,transparent)] bg-[size:50px_50px]"></div>
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div
                className={`space-y-6 transform transition-all duration-1000 ${
                  idx % 2 === 0 ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <span className="text-sm font-bold uppercase tracking-widest text-purple-400">
                  0{section.id} — {section.category}
                </span>
                <h2 className="text-6xl md:text-7xl font-black uppercase leading-tight">{section.title}</h2>
                <p className="text-xl text-gray-300 leading-relaxed">{section.description}</p>

                <div className="flex gap-4 pt-8 flex-wrap">
                  <button className="group relative px-8 py-3 font-bold uppercase tracking-wider overflow-hidden rounded-full">
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${section.color} group-hover:scale-110 transition-transform duration-500`}
                    ></div>
                    <span className="relative flex items-center gap-2">
                      Watch Video <Play className="w-4 h-4 group-hover:scale-125 transition-transform" fill="white" />
                    </span>
                  </button>
                  <button className="px-8 py-3 border-2 border-purple-500 font-bold uppercase tracking-wider rounded-full hover:bg-purple-500/20 transition-all duration-500">
                    View Details
                  </button>
                </div>
              </div>

              <div
                className={`relative h-96 md:h-full min-h-[500px] transform transition-all duration-1000 ${
                  idx % 2 === 0 ? 'md:order-2' : 'md:order-1'
                }`}
              >
                {section.category === "Video Editing" ? (
                  <video
                    src="https://www.w3schools.com/html/mov_bbb.mp4"
                    className="rounded-3xl w-full h-full object-cover"
                    autoPlay muted loop playsInline
                  />
                ) : (
                  <img
                    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQo1gisKyspgqqqx7iDFDCDKyjZVpkYTCTRWw&s"
                    alt={section.title}
                    className="rounded-3xl w-full h-full object-cover"
                  />
                )}
              </div>
            </div>

            <div className="absolute top-20 right-20 text-8xl md:text-9xl font-black text-white/5 pointer-events-none">
              0{section.id}
            </div>
          </section>
        ))}
      </div>

      {/* ABOUT SECTION */}
      <section id="About" className="min-h-screen relative overflow-hidden flex items-center py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/20 to-black/40"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="flex items-center justify-center">
              <div className="group relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-3xl blur-xl opacity-50 group-hover:opacity-100 transition-all duration-700 animate-pulse"></div>
                
                <div className="relative w-80 h-96 rounded-3xl overflow-hidden border-2 border-purple-500/50 bg-gradient-to-br from-purple-900/30 to-black backdrop-blur-md">
                  <img
                    src="https://img.freepik.com/free-photo/female-tourists-take-pictures_1150-5735.jpg?semt=ais_hybrid&w=740&q=80"
                    alt="Samith"
                    className="w-40 h-40 rounded-2xl object-cover mx-auto mt-12"
                  />
                  <p className="text-white/50 font-bold mt-4 text-center">Photo placeholder</p>
                </div>
              </div>
            </div>

            <div className="space-y-12">
              <h2 className="text-6xl md:text-7xl font-black uppercase mb-6">
                About <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Me</span>
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed">
                Creative visionary with 10+ years of experience in photography and video production. Specializing in crafting visual stories that captivate and inspire audiences worldwide.
              </p>

              <div className="grid grid-cols-2 gap-6">
                {[ { icon: Zap, number: '500+', label: 'Projects' },
                   { icon: Users, number: '100+', label: 'Happy Clients' },
                   { icon: Award, number: '50+', label: 'Awards' },
                   { number: '10+', label: 'Years Experience' } ].map((stat, idx) => (
                  <div key={idx} className="group p-6 border border-purple-500/30 rounded-2xl hover:bg-purple-500/10 hover:border-pink-500/60 transition-all duration-500 transform hover:scale-110">
                    {stat.icon && <stat.icon className="w-8 h-8 text-purple-400 mb-2" />}
                    <p className="text-3xl font-black bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">{stat.number}</p>
                    <p className="text-sm text-gray-400 mt-2 font-semibold">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="Contact" className="min-h-screen relative overflow-hidden flex items-center justify-center py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20"></div>

        <div className="relative z-10 text-center max-w-3xl px-4 space-y-12">
          <h2 className="text-6xl md:text-7xl font-black uppercase">
            Let’s Create <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Together</span>
          </h2>
          <p className="text-2xl text-gray-300">
            Ready to bring your vision to life? Let’s collaborate on something extraordinary.
          </p>

          <div className="flex gap-8 justify-center flex-wrap">
            <a
              href="mailto:your.email@example.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-purple-400 to-pink-600 p-3 rounded-full hover:scale-110 transition-transform"
              aria-label="Send Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-purple-400 to-pink-600 p-3 rounded-full hover:scale-110 transition-transform"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-purple-400 to-pink-600 p-3 rounded-full hover:scale-110 transition-transform"
              aria-label="WhatsApp Chat"
            >
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.52 3.48a11.33 11.33 0 0 0-16 0c-4.43 4.43-4.43 11.63 0 16l-2.52 8.9 9-2.5c4.43 4.43 11.63 4.43 16 0s4.43-11.63 0-16a11.33 11.33 0 0 0-6.48-2.4zM12 20c-2.5 0-4.9-.8-6.9-2.3l-.5-.4-3 0 1-.9C4.8 15.7 4 13.9 4 12c0-4.1 3.4-7.5 7.5-7.5s7.5 3.4 7.5 7.5S16.1 20 12 20zm3.9-4.2c-.3-.2-1.8-.8-2.1-.9s-.5-.2-.7.2-.8.9-1 1.1c-.2.2-.4.3-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.7-1.7-2-.2-.3 0-.5.2-.7.1-.1.2-.2.4-.3.6-.3.2.7 1.6.8 1.9s.6.3.9.1c.3-.2.9-.3 1.4-.9s.5-.8.6-1 .1-.6 0-.8-.7-1.6-1-2.2c-.3-.6-.7-.6-.9-.6s-.5 0-.7 0c-.2 0-.5.1-.8.5S12 8 12 8c-.3 0-.7-.1-1 0s-1 .5-1.4.7-.8.6-1 1c-.2.4-.5 1-.5 1.3s.2.6.4.9.8 1.2 2 2c1.4 1.4 2.1 1.8 2.4 2.1s.6.5.7.8.1.5 0 .8-.4.4-.7.6z" />
              </svg>
            </a>
          </div>

          <button className="group relative px-12 py-6 font-black text-xl uppercase tracking-wider overflow-hidden rounded-full w-full md:w-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 group-hover:from-pink-600 group-hover:to-purple-600 transition-all duration-700"></div>
            <span className="relative">Send Me a Message</span>
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-40 py-12 text-center text-gray-500 text-sm select-none border-t border-purple-500/20">
        © 2025 Samith M. All rights reserved. | Visual Artist & Photographer
      </footer>
    </div>
  );
}
