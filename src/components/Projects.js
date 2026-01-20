import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Github, Eye, X, Calendar, Users, Zap, TrendingUp, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const projectsRef = useRef(null);
  const cardsRef = useRef([]);
  
  const projects = [
    {
      id: 1,
      title: "ContestHub",
      shortDescription: "A full-stack MERN contest platform where users can create, join, and manage online competitions.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&crop=center",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Stripe", "JWT"],
      liveUrl: "https://contest-game.netlify.app",
      githubUrl: "https://github.com/LetPritom/contest-hub-client.git",
      techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Stripe Integration", "JWT Authentication", "Tailwind CSS", "Firebase"],
      fullDescription: "ContestHub is a comprehensive full-stack MERN application designed to revolutionize online competitions. The platform enables users to create, participate in, and manage various types of contests with a seamless user experience. Built with modern web technologies, it features secure user authentication, integrated payment processing through Stripe, and real-time updates for dynamic contest management.",
      keyFeatures: [
        "Secure user authentication and authorization with JWT",
        "Stripe payment integration for entry fees and prize distribution",
        "Role-based dashboards for different user types",
        "Real-time leaderboards and contest tracking",
        "Automated winner calculation and notification system",
        "Responsive design for all device types"
      ],
      challenges: [
        "Implementing secure payment processing with Stripe while maintaining data integrity",
        "Creating real-time leaderboard updates without performance degradation",
        "Designing a scalable database schema for complex contest relationships",
        "Ensuring secure role-based access control across different user types"
      ],
      improvements: [
        "Add real-time chat functionality for contest participants",
        "Implement advanced analytics dashboard for contest creators",
        "Add support for team-based competitions",
        "Integrate social media sharing capabilities"
      ],
      futurePlans: [
        "Mobile app development using React Native",
        "AI-powered contest recommendation system",
        "Integration with popular gaming platforms",
        "Advanced reporting and analytics features"
      ]
    },
    {
      id: 2,
      title: "StudyMate",
      shortDescription: "A collaborative study platform built with the MERN stack for creating and sharing study materials.",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop&crop=center",
      tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
      liveUrl: "https://study-mate-aside.netlify.app/",
      githubUrl: "https://github.com/LetPritom/study-mate-client.git",
      techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT Authentication", "Tailwind CSS", "Axios"],
      fullDescription: "StudyMate is an innovative collaborative study platform that transforms the way students create, organize, and share study materials. Built with the MERN stack, it provides a secure and intuitive environment where users can collaborate on study notes, create study groups, and access shared resources. The platform emphasizes user experience with a clean, responsive design that works seamlessly across all devices.",
      keyFeatures: [
        "Create, edit, and organize study notes with rich text formatting",
        "Collaborative study groups with shared note access",
        "Secure user authentication and profile management",
        "Search and filter functionality for easy content discovery",
        "Responsive design optimized for mobile and desktop",
        "Real-time synchronization of shared content"
      ],
      challenges: [
        "Implementing real-time collaboration features without conflicts",
        "Designing an intuitive UI for complex note organization",
        "Ensuring data consistency across multiple concurrent users",
        "Optimizing performance for large amounts of study content"
      ],
      improvements: [
        "Add rich media support (images, videos, audio recordings)",
        "Implement advanced search with AI-powered content suggestions",
        "Add study progress tracking and analytics",
        "Create offline mode for accessing downloaded content"
      ],
      futurePlans: [
        "Integration with popular learning management systems",
        "AI-powered study recommendations and quiz generation",
        "Video conferencing integration for virtual study sessions",
        "Gamification features to encourage consistent studying"
      ]
    },
    {
      id: 3,
      title: "GameLab",
      shortDescription: "Dark-themed gaming showcase with Firebase authentication and premium card layouts.",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=600&fit=crop&crop=center",
      tags: ["React.js", "Firebase", "Authentication"],
      liveUrl: "https://game-net-hub.netlify.app/",
      githubUrl: "https://github.com/LetPritom/game-lab.git",
      techStack: ["React.js", "Firebase Authentication", "Tailwind CSS", "React Router", "Context API"],
      fullDescription: "GameLab is a visually striking, dark-themed React application designed to showcase games in a premium, immersive environment. The platform combines modern frontend technologies with Firebase authentication to create a secure and engaging experience for gaming enthusiasts. With its sleek design and intuitive navigation, GameLab demonstrates advanced React concepts and modern web development practices.",
      keyFeatures: [
        "Dark-themed UI with premium card-based game showcases",
        "Firebase authentication with Google and email sign-in",
        "Responsive design optimized for gaming content",
        "Advanced filtering and search capabilities",
        "User favorites and wishlist functionality",
        "Smooth animations and transitions throughout"
      ],
      challenges: [
        "Creating an engaging dark theme that maintains readability",
        "Implementing smooth animations without impacting performance",
        "Designing responsive layouts for diverse game content",
        "Integrating Firebase authentication seamlessly with the UI"
      ],
      improvements: [
        "Add user reviews and rating system",
        "Implement advanced game categorization and tagging",
        "Add social features like user profiles and friend systems",
        "Create personalized game recommendations"
      ],
      futurePlans: [
        "Integration with gaming APIs for real-time game data",
        "Community features including forums and discussions",
        "Game streaming integration and live gameplay viewing",
        "Mobile app version with native gaming features"
      ]
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations for project cards
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(card,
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
              delay: index * 0.2,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
              }
            }
          );
        }
      });

    }, projectsRef);

    return () => ctx.revert();
  }, []);

  // Handle keyboard events for modal
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && selectedProject) {
        closeProjectModal();
      }
    };

    if (selectedProject) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [selectedProject]);

  const openProjectModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <>
      <section ref={projectsRef} id="projects" className="py-24 px-6 relative overflow-hidden">
        {/* Enhanced background elements */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-primary/10 rounded-full blur-[100px] -z-10 animate-bounce"></div>
        
        <div className="w-11/12 max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 space-y-6">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-wider backdrop-blur-sm">
              <span className="text-lg">🚀</span>
              Featured Projects
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
              Recent <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A showcase of my latest full-stack applications, featuring modern technologies, 
              innovative solutions, and real-world impact across different domains.
            </p>
          </div>
          
          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={project.id}
                ref={(el) => cardsRef.current[index] = el}
                className="group overflow-hidden border-2 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 backdrop-blur-sm hover:translate-y-[-8px] cursor-pointer"
                onClick={() => openProjectModal(project)}
              >
                {/* Project Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    src={project.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-background/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Eye className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
                
                {/* Project Content */}
                <CardHeader className="pb-4">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.slice(0, 3).map((tag, tagIndex) => (
                      <Badge key={tagIndex} variant="secondary" className="text-xs group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        {tag}
                      </Badge>
                    ))}
                    {project.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-1">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="pt-0">
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 mb-6">
                    {project.shortDescription}
                  </p>
                  
                  {/* Quick Action Buttons */}
                  <div className="flex gap-2 mb-4">
                    <Button 
                      size="sm"
                      variant="outline"
                      asChild
                      className="flex-1 hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                        <ExternalLink className="w-3 h-3" />
                        Live
                      </a>
                    </Button>
                    <Button 
                      size="sm"
                      variant="outline"
                      asChild
                      className="flex-1 hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                        <Github className="w-3 h-3" />
                        Code
                      </a>
                    </Button>
                  </div>
                  
                  <Button 
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                    variant="outline"
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-start justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
          onClick={(e) => {
            // Close modal when clicking on backdrop
            if (e.target === e.currentTarget) {
              closeProjectModal();
            }
          }}
        >
          <div className="bg-background border border-border rounded-3xl max-w-4xl w-full my-8 shadow-2xl relative">
            {/* Modal Header - Sticky */}
            <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border p-6 flex items-center justify-between rounded-t-3xl z-10">
              <div className="flex-1 min-w-0 pr-4">
                <h3 className="text-2xl font-bold text-foreground truncate">{selectedProject.title}</h3>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedProject.techStack.slice(0, 4).map((tech, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={closeProjectModal}
                className="rounded-full hover:bg-muted flex-shrink-0 w-10 h-10"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Modal Content - Scrollable */}
            <div 
              className="p-6 space-y-8 max-h-[calc(90vh-120px)] overflow-y-auto"
              style={{
                scrollbarWidth: 'thin',
                scrollbarColor: 'hsl(var(--primary)) hsl(var(--muted))'
              }}
            >
              {/* Project Image */}
              <div className="aspect-video rounded-2xl overflow-hidden">
                <img 
                  alt={selectedProject.title}
                  className="w-full h-full object-cover" 
                  src={selectedProject.image}
                />
              </div>

              {/* Quick Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="flex-1">
                  <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    <ExternalLink className="w-4 h-4" />
                    View Live Project
                  </a>
                </Button>
                <Button variant="outline" asChild className="flex-1">
                  <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                    <Github className="w-4 h-4" />
                    View Source Code
                  </a>
                </Button>
              </div>

              {/* Technology Stack */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-primary" />
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack.map((tech, index) => (
                    <Badge key={index} variant="outline" className="px-3 py-1">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-lg font-semibold mb-4">Project Overview</h4>
                <p className="text-muted-foreground leading-relaxed">
                  {selectedProject.fullDescription}
                </p>
              </div>

              {/* Key Features */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  Key Features
                </h4>
                <ul className="space-y-3">
                  {selectedProject.keyFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Challenges */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Development Challenges
                </h4>
                <ul className="space-y-3">
                  {selectedProject.challenges.map((challenge, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground leading-relaxed">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Improvements */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Potential Improvements
                </h4>
                <ul className="space-y-3">
                  {selectedProject.improvements.map((improvement, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground leading-relaxed">{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Future Plans */}
              <div>
                <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <ArrowRight className="w-5 h-5 text-primary" />
                  Future Plans
                </h4>
                <ul className="space-y-3">
                  {selectedProject.futurePlans.map((plan, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground leading-relaxed">{plan}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;