import { useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { ArrowRight, Download } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Typewriter from 'typewriter-effect';
import hero from '../asset/hero.png';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const heroRef = useRef(null);
  const textRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations for text only
      const tl = gsap.timeline();
      
      tl.from(textRef.current.children, {
        duration: 1,
        y: 100,
        opacity: 0,
        stagger: 0.2,
        ease: "power3.out"
      })
      .from(buttonRef.current.children, {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.1,
        ease: "back.out(1.7)"
      }, "-=0.5");

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={heroRef} id="hero" className="relative pt-40 pb-20 px-6 overflow-hidden min-h-screen flex items-center">
      {/* Animated background elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/5 rounded-full blur-[80px] -z-10 animate-bounce"></div>
      
      <div className="w-11/12 max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
        <div ref={textRef} className="flex-1 space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
            Open to Work
          </div>
          
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.1]">
              I'm <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Pritom</span>
            </h1>
            <div className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.1] text-foreground min-h-[1.2em]">
              <Typewriter
                options={{
                  strings: [
                    'Full Stack Developer',
                    'Web Developer'
                  ],
                  autoStart: true,
                  loop: true,
                  delay: 75,
                  deleteSpeed: 50,
                  pauseFor: 2000,
                }}
              />
            </div>
          </div>
          
          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            I build high-performance web applications with a focus on clean code and exceptional user experience.
          </p>
          
          <div ref={buttonRef} className="flex flex-wrap gap-4">
            <Button 
              size="lg"
              className="rounded-xl font-bold hover:translate-y-[-2px] transition-all shadow-lg hover:shadow-xl hover:shadow-primary/25"
              onClick={() => scrollToSection('projects')}
            >
              View Projects
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button 
              variant="outline"
              size="lg"
              className="rounded-xl font-bold hover:bg-accent transition-all backdrop-blur-sm"
            >
              Download CV
              <Download className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="flex-1 relative max-w-md lg:max-w-lg">
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden border-8 border-background shadow-2xl">
            <div className="aspect-[4/5] w-full relative group">
              {/* Beautiful Professional Overlays */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/10 to-transparent z-10 opacity-80"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent z-10"></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-primary/5 to-primary/20 z-10"></div>
              
              {/* Subtle dot pattern overlay */}
              <div className="absolute inset-0 opacity-20 z-10" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)`,
                backgroundSize: '24px 24px'
              }}></div>
              
              {/* Professional vignette effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-background/20 via-transparent to-background/20 z-10"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-transparent to-background/30 z-10"></div>
              
              <img 
                alt="Pritom Roy Portrait" 
                className="w-full h-110 object-cover object-top transition-all duration-500 group-hover:scale-105" 
                src={hero}
              />
              
              {/* Elegant border glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-primary/40 via-primary/20 to-primary/40 rounded-[2.5rem] opacity-50 blur-sm"></div>
              
              {/* Professional shine effect */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 via-transparent to-transparent z-20 opacity-60"></div>
            </div>
          </div>
          
          {/* Floating elements */}
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
          <div className="absolute -top-4 -left-4 w-20 h-20 bg-primary/10 rounded-full blur-2xl -z-10 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;