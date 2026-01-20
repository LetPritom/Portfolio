import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import SmoothScrolling from './components/SmoothScrolling';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <SmoothScrolling>
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
          <Navbar />
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
          <Footer />
        </div>
      </SmoothScrolling>
    </ThemeProvider>
  );
}

export default App;