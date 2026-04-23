import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-background/95 backdrop-blur">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <span className="text-xl font-bold text-glow-blue" style={{ color: 'hsl(var(--primary))' }}>
              CyberScan
            </span>
            <p className="mt-2 text-sm text-muted-foreground">
              Advanced threat detection and security scanning powered by AI.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <span className="text-sm font-semibold text-foreground">Quick Links</span>
            <div className="mt-4 flex flex-col space-y-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                Home
              </Link>
              <Link to="/scanner" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                Scanner
              </Link>
              <Link to="/history" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                History
              </Link>
            </div>
          </div>

          {/* Legal & Social */}
          <div>
            <span className="text-sm font-semibold text-foreground">Connect</span>
            <div className="mt-4 flex flex-col space-y-2">
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                Terms of Service
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                Contact
              </a>
            </div>
            <div className="mt-4 flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/40">
          <p className="text-sm text-center text-muted-foreground">
            © {currentYear} CyberScan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;