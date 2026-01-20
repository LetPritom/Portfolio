import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Mail, MapPin, Phone, MessageCircle, Send, User, AtSign } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const contactRef = useRef(null);
  const formRef = useRef(null);
  const infoRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Contact info animation
      gsap.fromTo(infoRef.current.children,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: contactRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );

      // Form animation
      gsap.fromTo(formRef.current,
        { 
          y: 50, 
          opacity: 0, 
          scale: 0.95
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );

    }, contactRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      // Create mailto link with form data
      const subject = encodeURIComponent(`Portfolio Contact: Message from ${formData.name}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      const mailtoLink = `mailto:pritom.royjess@gmail.com?subject=${subject}&body=${body}`;
      
      // Open default email client
      window.location.href = mailtoLink;
      
      setSubmitStatus('success');
      
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          message: ''
        });
        setSubmitStatus('');
      }, 2000);
      
    } catch (error) {
      console.error('Error sending message:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      content: 'pritom.royjess@gmail.com',
      link: 'mailto:pritom.royjess@gmail.com',
      color: 'text-blue-500'
    },
    {
      icon: Phone,
      title: 'Phone',
      content: '01522100212',
      link: 'tel:+8801522100212',
      color: 'text-green-500'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      content: '01915375158',
      link: 'https://wa.me/8801915375158',
      color: 'text-green-600'
    },
    {
      icon: MapPin,
      title: 'Location',
      content: 'Jashore, Bangladesh',
      link: 'https://maps.google.com/?q=Jashore,Bangladesh',
      color: 'text-red-500'
    }
  ];

  return (
    <section ref={contactRef} id="contact" className="py-24 px-6 relative overflow-hidden">
      {/* Enhanced background elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gradient-to-r from-primary/10 to-blue-500/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-gradient-to-r from-green-500/10 to-primary/10 rounded-full blur-[100px] -z-10 animate-bounce"></div>
      
      <div className="w-11/12 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-wider backdrop-blur-sm">
            <span className="text-lg">📧</span>
            Let's Connect
          </div>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Get in <span className="text-primary bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have a project in mind or just want to say hi? I'm always open to discussing new opportunities, 
            creative ideas, and potential collaborations. Let's build something amazing together!
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div ref={infoRef} className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground mb-8">Contact Information</h3>
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div key={index} className="group">
                    <a 
                      href={info.link}
                      target={info.link.startsWith('http') ? '_blank' : '_self'}
                      rel={info.link.startsWith('http') ? 'noopener noreferrer' : ''}
                      className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-all duration-300 hover:translate-x-2"
                    >
                      <div className={`w-14 h-14 shrink-0 bg-white/10 dark:bg-black/10 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 border border-white/20 dark:border-white/10`}>
                        <IconComponent className={`w-6 h-6 ${info.color} group-hover:scale-110 transition-transform`} />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {info.title}
                        </h4>
                        <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                          {info.content}
                        </p>
                      </div>
                    </a>
                  </div>
                );
              })}
            </div>
            
            {/* Additional Info */}
            <div className="mt-12 p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
              <h4 className="text-lg font-semibold text-foreground mb-3">Quick Response</h4>
              <p className="text-muted-foreground leading-relaxed">
                I typically respond to emails within 24 hours. For urgent matters, 
                feel free to reach out via WhatsApp for faster communication.
              </p>
            </div>
          </div>
          
          {/* Contact Form */}
          <Card ref={formRef} className="p-8 md:p-10 shadow-2xl backdrop-blur-sm border-2 hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-primary/10">
            <CardHeader className="p-0 mb-8">
              <CardTitle className="text-2xl font-bold text-foreground flex items-center gap-3">
                <Send className="w-6 h-6 text-primary" />
                Send me a message
              </CardTitle>
              <p className="text-muted-foreground mt-2">
                Fill out the form below and I'll get back to you as soon as possible.
              </p>
            </CardHeader>
            
            <CardContent className="p-0">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-semibold flex items-center gap-2">
                    <User className="w-4 h-4 text-primary" />
                    Full Name
                  </Label>
                  <Input 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="h-12 transition-all duration-300 focus:shadow-lg focus:shadow-primary/10 focus:border-primary/50"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-semibold flex items-center gap-2">
                    <AtSign className="w-4 h-4 text-primary" />
                    Email Address
                  </Label>
                  <Input 
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    className="h-12 transition-all duration-300 focus:shadow-lg focus:shadow-primary/10 focus:border-primary/50"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-semibold flex items-center gap-2">
                    <MessageCircle className="w-4 h-4 text-primary" />
                    Message
                  </Label>
                  <Textarea 
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, ideas, or just say hello..."
                    rows={6}
                    className="transition-all duration-300 focus:shadow-lg focus:shadow-primary/10 focus:border-primary/50 resize-none"
                    required
                  />
                </div>
                
                {/* Submit Status */}
                {submitStatus === 'success' && (
                  <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-600 text-sm">
                    ✅ Message prepared! Your email client should open shortly.
                  </div>
                )}
                
                {submitStatus === 'error' && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 text-sm">
                    ❌ Something went wrong. Please try again or email me directly.
                  </div>
                )}
                
                <Button 
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full h-12 rounded-xl font-bold shadow-lg shadow-primary/25 hover:translate-y-[-2px] hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Preparing...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      Send Message
                    </div>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;