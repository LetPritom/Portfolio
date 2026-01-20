import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Code, Menu, X, Sun, Moon } from 'lucide-react';
import { gsap } from 'gsap';
import { useTheme } from '../contexts/ThemeContext';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();
  const navRef = useRef(null);
  const logoRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Navbar entrance animation
    gsap.fromTo(navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 }
    );

    // Logo animation
    gsap.fromTo(logoRef.current,
      { scale: 0, rotation: -180 },
      { scale: 1, rotation: 0, duration: 0.8, ease: "back.out(1.7)", delay: 0.5 }
    );
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <nav 
      ref={navRef}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/10 dark:bg-black/10 backdrop-blur-2xl border-b border-white/20 dark:border-white/10 shadow-2xl shadow-black/5 dark:shadow-white/5' 
          : 'bg-white/5 dark:bg-black/5 backdrop-blur-xl border-b border-white/10 dark:border-white/5'
      }`}
      style={{
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      }}
    >
      <div className="w-11/12 max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => scrollToSection('hero')}>
          <div 
            ref={logoRef}
            className="relative w-12 h-12 bg-gradient-to-br from-primary/80 to-primary/60 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/30 group-hover:shadow-3xl group-hover:shadow-primary/50 transition-all duration-300 group-hover:scale-110 border border-white/20 dark:border-white/10"
            style={{
              backdropFilter: 'blur(10px) saturate(150%)',
              WebkitBackdropFilter: 'blur(10px) saturate(150%)',
            }}
          >
            <Code className="w-6 h-6 text-white drop-shadow-lg" />
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/40 via-primary/20 to-primary/40 rounded-2xl opacity-50 blur-md group-hover:opacity-80 transition-opacity"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent drop-shadow-sm">
              Pritom Roy
            </span>
            <span className="text-xs text-muted-foreground/80 font-medium">Full Stack Explorer</span>
          </div>
        </div>
        
        {/* Desktop Navigation */}
        <div 
          className="hidden md:flex items-center gap-1 bg-white/10 dark:bg-black/10 rounded-2xl p-2 border border-white/20 dark:border-white/10 shadow-xl shadow-black/5 dark:shadow-white/5"
          style={{
            backdropFilter: 'blur(15px) saturate(160%)',
            WebkitBackdropFilter: 'blur(15px) saturate(160%)',
          }}
        >
          {navItems.map((item) => (
            <button 
              key={item.id}
              className="relative px-5 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 hover:text-primary hover:bg-white/20 dark:hover:bg-white/10 group text-foreground/90 hover:text-foreground"
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
              <div className="absolute inset-0 rounded-xl bg-white/10 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          ))}
        </div>
        
        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="relative w-11 h-11 rounded-2xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 shadow-lg shadow-black/5 dark:shadow-white/5 backdrop-blur-sm"
            style={{
              backdropFilter: 'blur(10px) saturate(150%)',
              WebkitBackdropFilter: 'blur(10px) saturate(150%)',
            }}
            aria-label="Toggle theme"
          >
            <div className="relative w-5 h-5">
              <Sun className={`absolute inset-0 w-5 h-5 transition-all duration-500 text-foreground/80 ${isDark ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'}`} />
              <Moon className={`absolute inset-0 w-5 h-5 transition-all duration-500 text-foreground/80 ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'}`} />
            </div>
          </Button>
          
          {/* CTA Button */}
          <Button 
            className="relative rounded-2xl bg-gradient-to-r from-primary/80 to-primary/60 hover:from-primary hover:to-primary/80 shadow-2xl shadow-primary/30 hover:shadow-3xl hover:shadow-primary/50 transition-all duration-300 hover:scale-105 overflow-hidden group border border-white/20 dark:border-white/10 backdrop-blur-sm text-white font-semibold"
            style={{
              backdropFilter: 'blur(10px) saturate(150%)',
              WebkitBackdropFilter: 'blur(10px) saturate(150%)',
            }}
            onClick={() => scrollToSection('contact')}
          >
            <span className="relative z-10 drop-shadow-sm">Let's Talk</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-white/10 to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </Button>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-2">
          {/* Mobile Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            className="relative w-11 h-11 rounded-2xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/10 backdrop-blur-sm"
            style={{
              backdropFilter: 'blur(10px) saturate(150%)',
              WebkitBackdropFilter: 'blur(10px) saturate(150%)',
            }}
            aria-label="Toggle theme"
          >
            <div className="relative w-5 h-5">
              <Sun className={`absolute inset-0 w-5 h-5 transition-all duration-500 text-foreground/80 ${isDark ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'}`} />
              <Moon className={`absolute inset-0 w-5 h-5 transition-all duration-500 text-foreground/80 ${isDark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'}`} />
            </div>
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            className="relative w-11 h-11 rounded-2xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 hover:bg-white/20 dark:hover:bg-white/10 backdrop-blur-sm"
            style={{
              backdropFilter: 'blur(10px) saturate(150%)',
              WebkitBackdropFilter: 'blur(10px) saturate(150%)',
            }}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="relative w-5 h-5">
              <Menu className={`absolute inset-0 w-5 h-5 transition-all duration-300 text-foreground/80 ${isMobileMenuOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'}`} />
              <X className={`absolute inset-0 w-5 h-5 transition-all duration-300 text-foreground/80 ${isMobileMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'}`} />
            </div>
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-500 overflow-hidden ${
        isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div 
          className="bg-white/10 dark:bg-black/10 border-t border-white/20 dark:border-white/10 shadow-2xl shadow-black/10 dark:shadow-white/10"
          style={{
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
          }}
        >
          <div className="px-6 py-6 space-y-4">
            {navItems.map((item) => (
              <button 
                key={item.id}
                className="block w-full text-left px-4 py-3 text-sm font-semibold rounded-2xl bg-white/5 dark:bg-black/5 border border-white/10 dark:border-white/5 hover:bg-white/20 dark:hover:bg-white/10 hover:text-primary transition-all duration-300 backdrop-blur-sm text-foreground/90"
                style={{
                  backdropFilter: 'blur(10px) saturate(150%)',
                  WebkitBackdropFilter: 'blur(10px) saturate(150%)',
                }}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
            <Button 
              className="w-full rounded-2xl bg-gradient-to-r from-primary/80 to-primary/60 hover:from-primary hover:to-primary/80 shadow-2xl shadow-primary/30 hover:shadow-3xl hover:shadow-primary/50 transition-all duration-300 border border-white/20 dark:border-white/10 backdrop-blur-sm text-white font-semibold"
              style={{
                backdropFilter: 'blur(10px) saturate(150%)',
                WebkitBackdropFilter: 'blur(10px) saturate(150%)',
              }}
              onClick={() => scrollToSection('contact')}
            >
              Let's Talk
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;