'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-800/90 backdrop-blur-md shadow-lg shadow-black/50' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <button
            onClick={() => scrollToSection('hero')}
            className="hover:opacity-80 transition-opacity"
          >
            <Image
              src="/logo.png"
              alt="José Villa"
              width={120}
              height={40}
              className="h-10 w-auto"
            />
          </button>

          <div className="hidden md:flex gap-8">
            <button
              onClick={() => scrollToSection('about')}
              className="text-slate-300 hover:text-blue-400 transition-colors"
            >
              Sobre Mí
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-slate-300 hover:text-blue-400 transition-colors"
            >
              Proyectos
            </button>
            <button
              onClick={() => scrollToSection('experience')}
              className="text-slate-300 hover:text-blue-400 transition-colors"
            >
              Experiencia
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-slate-300 hover:text-blue-400 transition-colors"
            >
              Contacto
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
