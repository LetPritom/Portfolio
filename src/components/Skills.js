import { useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaNodeJs, 
  FaGitAlt, 
  FaGithub, 
  FaDocker, 
  FaAws, 
  FaFigma 
} from 'react-icons/fa';
import { 
  SiTypescript, 
  SiNextdotjs, 
  SiTailwindcss, 
  SiFramer, 
  SiExpress, 
  SiMongodb, 
  SiFirebase, 
  SiJsonwebtokens, 
  SiGraphql, 
  SiPostgresql, 
  SiVscodium, 
  SiVercel, 
  SiPostman 
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const skillsRef = useRef(null);
  const categoriesRef = useRef([]);

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: "🎨",
      gradient: "from-blue-500 to-purple-600",
      skills: [
        { name: "HTML5", icon: FaHtml5, color: "text-orange-500" },
        { name: "CSS3", icon: FaCss3Alt, color: "text-blue-500" },
        { name: "JavaScript", icon: FaJs, color: "text-yellow-500" },
        // { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
        { name: "React", icon: FaReact, color: "text-cyan-400" },
        { name: "Next.js", icon: SiNextdotjs, color: "text-foreground" },
        { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-500" },
        { name: "Framer Motion", icon: SiFramer, color: "text-pink-500" }
      ]
    },
    {
      title: "Backend Development",
      icon: "⚙️",
      gradient: "from-green-500 to-emerald-600",
      skills: [
        { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
        { name: "Express.js", icon: SiExpress, color: "text-gray-600" },
        { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
        { name: "Firebase", icon: SiFirebase, color: "text-orange-500" },
        { name: "JWT", icon: SiJsonwebtokens, color: "text-purple-500" },
        { name: "REST APIs", icon: TbApi, color: "text-blue-500" },
        // { name: "GraphQL", icon: SiGraphql, color: "text-pink-500" },
        // { name: "PostgreSQL", icon: SiPostgresql, color: "text-blue-600" }
      ]
    },
    {
      title: "Tools & Platforms",
      icon: "🛠️",
      gradient: "from-purple-500 to-pink-600",
      skills: [
        { name: "Git", icon: FaGitAlt, color: "text-orange-600" },
        { name: "GitHub", icon: FaGithub, color: "text-gray-700" },
        // { name: "VS Code", icon: SiVscodium, color: "text-blue-500" },
        // { name: "Docker", icon: FaDocker, color: "text-blue-400" },
        // { name: "AWS", icon: FaAws, color: "text-orange-500" },
        { name: "Vercel", icon: SiVercel, color: "text-foreground" },
        { name: "Figma", icon: FaFigma, color: "text-purple-500" },
        { name: "Postman", icon: SiPostman, color: "text-orange-500" }
      ]
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Category cards entrance animation
      gsap.fromTo(categoriesRef.current,
        { 
          y: 80, 
          opacity: 0, 
          scale: 0.9
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: skillsRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Individual skill items animation
      categoriesRef.current.forEach((category, categoryIndex) => {
        if (category) {
          const skillItems = category.querySelectorAll('.skill-item');
          gsap.fromTo(skillItems,
            { 
              x: -30, 
              opacity: 0 
            },
            {
              x: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: "power2.out",
              delay: categoryIndex * 0.2 + 0.3,
              scrollTrigger: {
                trigger: category,
                start: "top 85%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });

    }, skillsRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={skillsRef} id="skills" className="py-24 px-6 relative overflow-hidden">
      {/* Enhanced background elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-full blur-[100px] -z-10 animate-bounce"></div>
      <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-gradient-to-r from-purple-500/5 to-pink-500/5 rounded-full blur-[80px] -z-10 animate-pulse"></div>
      
      <div className="w-11/12 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-wider backdrop-blur-sm">
            <span className="text-lg">💻</span>
            Technical Expertise
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            My <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A comprehensive toolkit of modern technologies and frameworks I use to build exceptional digital experiences. 
            From frontend interfaces to backend architectures and development workflows.
          </p>
        </div>
        
        {/* Skills Categories */}
        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card 
              key={categoryIndex}
              ref={(el) => categoriesRef.current[categoryIndex] = el}
              className="group relative overflow-hidden border-2 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 backdrop-blur-sm"
            >
              {/* Category Header */}
              <CardHeader className="relative pb-6">
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-5 group-hover:opacity-10 transition-opacity`}></div>
                <div className="relative flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                    {category.icon}
                  </div>
                  <div>
                    <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {category.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {category.skills.length} Technologies
                    </p>
                  </div>
                </div>
              </CardHeader>
              
              {/* Skills Grid */}
              <CardContent className="pt-0">
                <div className="grid grid-cols-2 gap-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div 
                      key={skillIndex}
                      className="skill-item group/skill flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 transition-all duration-300 cursor-pointer hover:scale-105"
                    >
                      <div className="w-8 h-8 rounded-lg bg-background border flex items-center justify-center text-sm group-hover/skill:scale-110 transition-transform shadow-sm">
                        <skill.icon className={`w-4 h-4 ${skill.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground group-hover/skill:text-primary transition-colors truncate">
                          {skill.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
              
              {/* Decorative Elements */}
              <div className={`absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br ${category.gradient} opacity-10 rounded-full blur-xl group-hover:opacity-20 transition-opacity`}></div>
              <div className={`absolute -top-2 -left-2 w-16 h-16 bg-gradient-to-br ${category.gradient} opacity-5 rounded-full blur-lg group-hover:opacity-15 transition-opacity`}></div>
            </Card>
          ))}
        </div>
        
        {/* Bottom Stats */}
        <div className="mt-16 mx-auto w-11/12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">18+</div>
            <div className="text-sm text-muted-foreground">Technologies</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">7</div>
            <div className="text-sm text-muted-foreground">Months Learning</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">15+</div>
            <div className="text-sm text-muted-foreground">Projects Built</div>
          </div>
          <div className="space-y-2">
            <div className="text-3xl font-bold text-primary">∞</div>
            <div className="text-sm text-muted-foreground">Learning Mode</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;