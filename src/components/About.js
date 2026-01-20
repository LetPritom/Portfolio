import { useEffect, useRef } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Globe, Coffee, Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const aboutRef = useRef(null);
  const textRef = useRef(null);
  const codeRef = useRef(null);
  const numberRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animated number
      gsap.fromTo(numberRef.current, 
        { opacity: 0, scale: 0.5, rotation: -180 },
        {
          opacity: 0.1,
          scale: 1,
          rotation: 0,
          duration: 1.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Text reveal animation
      gsap.fromTo(textRef.current.children,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Code environment animation
      gsap.fromTo(codeRef.current,
        { 
          y: 60, 
          opacity: 0, 
          scale: 0.95
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: codeRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );

    }, aboutRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { icon: Code2, label: "Projects Built", value: "15+" },
    { icon: Coffee, label: "Cups of Coffee", value: "1000+" },
    { icon: Heart, label: "Month Experience", value: "7" }
  ];

  const technologies = [
    "JavaScript", "React","Next.js", "Node.js", "Express.js", "MongoDB","Firebase"
  ];

  return (
    <section ref={aboutRef} id="about" className="py-24 px-6 relative overflow-hidden">
      {/* Enhanced background elements */}
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/3 rounded-full blur-[120px] -z-10 animate-bounce"></div>
      
      <div className="w-11/12 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="flex-1 relative">
            <div className="flex items-baseline gap-6 mb-12">
              <span 
                ref={numberRef}
                className="text-8xl md:text-9xl font-black text-muted/20 select-none leading-none"
              >
                01
              </span>
              <div className="-ml-16 md:-ml-24 relative z-10">
                <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
                  About <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Me</span>
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/50 rounded-full"></div>
              </div>
            </div>
            
            <div ref={textRef} className="space-y-8">
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed max-w-2xl">
                <p className="text-xl text-foreground font-medium">
                  Passionate Full Stack Developer crafting digital experiences that matter.
                </p>
                <p>
                  My journey began with curiosity about how digital products work behind the scenes. What started as weekend coding sessions has evolved into a deep passion for creating scalable, user-centric applications that solve real-world problems.
                </p>
                <p>
                  I specialize in modern web technologies and take pride in writing clean, maintainable code. Whether it's architecting robust backend systems or crafting intuitive user interfaces, I approach every project with attention to detail and a commitment to excellence.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, or sharing knowledge with the developer community.
                </p>
              </div>

              {/* Professional Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                {stats.map((stat, index) => {
                  const IconComponent = stat.icon;
                  return (
                    <div key={index} className="text-center group">
                      <div className="w-12 h-12 mx-auto mb-3 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">{stat.label}</div>
                    </div>
                  );
                })}
              </div>

              {/* Technology Stack */}
              <div className="mt-12">
                <h3 className="text-lg font-semibold mb-4 text-foreground">Core Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech, index) => (
                    <Badge key={index} variant="secondary" className="px-3 py-1 hover:bg-primary hover:text-primary-foreground transition-colors">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex-1 w-full lg:w-auto">
            <div className="relative group">
              <Card 
                ref={codeRef}
                className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-slate-700 shadow-2xl overflow-hidden transition-all duration-500 group-hover:shadow-3xl backdrop-blur-sm"
              >
                {/* Enhanced Terminal Header */}
                <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-slate-800 to-slate-700 border-b border-slate-600">
                  <div className="flex gap-3">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f56] shadow-sm animate-pulse"></div>
                    <div className="w-3 h-3 rounded-full bg-[#ffbd2e] shadow-sm animate-pulse" style={{animationDelay: '0.2s'}}></div>
                    <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-sm animate-pulse" style={{animationDelay: '0.4s'}}></div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-xs font-mono text-slate-400 uppercase tracking-widest">pritom-dev-env</div>
                    <div className="w-4 h-4 bg-slate-600 rounded-sm flex items-center justify-center">
                      <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-8 font-mono text-sm leading-relaxed bg-gradient-to-br from-slate-900 to-slate-800">
                  {/* Enhanced Code Display */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-slate-400">
                      <span className="text-primary">➜</span>
                      <span className="text-cyan-400">~</span>
                      <span className="text-slate-300">cat developer.json</span>
                    </div>
                    
                    <div className="pl-4 space-y-2">
                      <div className="flex gap-4">
                        <span className="text-slate-500">1</span>
                        <span className="text-white">{'{'}</span>
                      </div>
                      <div className="flex gap-4">
                        <span className="text-slate-500">2</span>
                        <div className="pl-4 flex gap-2">
                          <span className="text-orange-400">"name"</span><span className="text-white">:</span>
                          <span className="text-green-400">"Pritom Roy"</span><span className="text-white">,</span>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <span className="text-slate-500">3</span>
                        <div className="pl-4 flex gap-2">
                          <span className="text-orange-400">"role"</span><span className="text-white">:</span>
                          <span className="text-green-400">"Full Stack Explorer"</span><span className="text-white">,</span>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <span className="text-slate-500">4</span>
                        <div className="pl-4 flex gap-2">
                          <span className="text-orange-400">"passion"</span><span className="text-white">:</span>
                          <span className="text-green-400">"Building amazing web experiences"</span><span className="text-white">,</span>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <span className="text-slate-500">5</span>
                        <div className="pl-4 flex gap-2">
                          <span className="text-orange-400">"currentFocus"</span><span className="text-white">:</span>
                          <span className="text-green-400">"MERN Stack"</span><span className="text-white">,</span>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <span className="text-slate-500">6</span>
                        <div className="pl-4 flex gap-2">
                          <span className="text-orange-400">"status"</span><span className="text-white">:</span>
                          <span className="text-green-400">"Available for opportunities"</span>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <span className="text-slate-500">7</span>
                        <span className="text-white">{'}'}</span>
                      </div>
                    </div>
                    
                    <div className="mt-6 flex items-center gap-2">
                      <span className="text-primary">➜</span>
                      <span className="text-cyan-400">~</span>
                      <span className="w-2 h-5 bg-primary/60 animate-pulse"></span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              {/* Enhanced floating elements */}
              <div className="absolute -inset-6 bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 blur-3xl rounded-[3rem] -z-10 group-hover:from-primary/15 group-hover:to-primary/15 transition-all duration-500"></div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/10 rounded-full blur-xl -z-10 animate-bounce"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/15 rounded-full blur-lg -z-10 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;