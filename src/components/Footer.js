import React from 'react';

const Footer = () => {

  const footerLinks = [
    { name: 'Twitter', url: '#' },
    { name: 'GitHub', url: '#' },
    { name: 'LinkedIn', url: '#' }
  ];

  return (
    <footer className="py-12 border-t">
      <div className="w-11/12 max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-muted-foreground text-sm">
          © 2024 Pritom Roy. All rights reserved.
        </div>
        
        <div className="flex items-center gap-6">
          {footerLinks.map((link, index) => (
            <a 
              key={index}
              href={link.url}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;