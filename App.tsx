
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AIChat from './components/AIChat';
import { PORTFOLIO_DATA } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Scroll Reveal Logic
    const observerOptions = {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach(el => observer.observe(el));

    // Active Section Tracking
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="min-h-screen bg-animate">
      <Navbar activeSection={activeSection} />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        <section id="home" className="min-h-screen flex items-center pt-20">
          <Hero />
        </section>

        <section id="about" className="py-24 reveal">
          <About />
        </section>

        <section id="skills" className="py-24 reveal">
          <Skills />
        </section>

        <section id="projects" className="py-24 reveal">
          <Projects />
        </section>

        <section id="contact" className="py-24 reveal">
          <Contact />
        </section>
      </main>

      <footer className="py-12 border-t border-white/10 text-center text-slate-500 reveal">
        <p className="hover:text-slate-300 transition-colors duration-300">
          © {new Date().getFullYear()} {PORTFOLIO_DATA.name}. Elaborado con pasión por la tecnología y mecatrónica.
        </p>
      </footer>

      {/* Floating Interactive AI Assistant */}
      <AIChat />
    </div>
  );
};

export default App;
