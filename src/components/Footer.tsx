import { Github, Linkedin, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-4 border-t border-dark-border relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-gradient-to-t from-neon-blue/10 to-transparent blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="flex items-center gap-2 text-muted-foreground">
            <span>Copyright © {currentYear}</span>
            <span className="text-neon-blue font-semibold">Matheus Lino</span>
            <span className="hidden md:inline">•</span>
            <span className="hidden md:inline flex items-center gap-1">
              Feito com <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Matheus-Lino"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-3 bg-dark-card border border-dark-border rounded-lg hover:border-neon-blue transition-all duration-300 hover:shadow-neon-blue"
            >
              <Github className="w-6 h-6 text-muted-foreground group-hover:text-neon-blue transition-colors duration-300" />
              <div className="absolute inset-0 bg-neon-blue/0 group-hover:bg-neon-blue/10 rounded-lg transition-all duration-300"></div>
            </a>

            <a
              href="https://www.linkedin.com/in/matheus-lino-00ab92250/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-3 bg-dark-card border border-dark-border rounded-lg hover:border-neon-purple transition-all duration-300 hover:shadow-neon-purple"
            >
              <Linkedin className="w-6 h-6 text-muted-foreground group-hover:text-neon-purple transition-colors duration-300" />
              <div className="absolute inset-0 bg-neon-purple/0 group-hover:bg-neon-purple/10 rounded-lg transition-all duration-300"></div>
            </a>
          </div>
        </div>

        {/* Bottom text */}
        <div className="text-center mt-8 text-sm text-muted-foreground">
          <p>
            Transformando ideias em{' '}
            <span className="text-gradient-neon font-semibold">código</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
