import { GraduationCap, Calendar } from 'lucide-react';

export function Education() {
  return (
    <section className="py-20 px-4 relative">
      <section id="education" className="py-20 px-4 relative"></section>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <GraduationCap className="w-8 h-8 text-neon-blue" />
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-neon">
              Formação
            </h2>
          </div>
        </div>

        <div className="relative animate-fade-in">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-blue via-neon-purple to-neon-blue hidden md:block"></div>

          <div className="bg-dark-card border border-dark-border rounded-2xl p-8 md:p-12 md:ml-20 relative overflow-hidden group hover:border-neon-blue transition-all duration-300 hover:shadow-neon-blue">
            {/* Timeline dot */}
            <div className="absolute -left-[84px] top-12 w-4 h-4 bg-neon-blue rounded-full shadow-neon-blue hidden md:block animate-glow"></div>
            
            {/* Glow effect */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl group-hover:bg-neon-blue/20 transition-all duration-500"></div>

            <div className="relative z-10">
              {/* University name */}
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:text-neon-blue transition-colors duration-300">
                Universidade Paulista – UNIP
              </h3>

              {/* Degree */}
              <p className="text-xl text-neon-purple font-semibold mb-4">
                Análise e Desenvolvimento de Sistemas
              </p>

              {/* Date */}
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="w-5 h-5 text-neon-blue" />
                <span className="text-lg">Agosto 2023 – Junho 2025</span>
              </div>

              {/* Additional info */}
              <div className="mt-6 pt-6 border-t border-dark-border">
                <div className="flex flex-wrap gap-3">
                  <span className="px-4 py-2 bg-neon-blue/10 border border-neon-blue/30 rounded-full text-sm text-neon-blue font-medium">
                    Tecnologia
                  </span>
                  <span className="px-4 py-2 bg-neon-purple/10 border border-neon-purple/30 rounded-full text-sm text-neon-purple font-medium">
                    Desenvolvimento
                  </span>
                  <span className="px-4 py-2 bg-neon-blue/10 border border-neon-blue/30 rounded-full text-sm text-neon-blue font-medium">
                    Graduação
                  </span>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-4 right-4 w-16 h-16 border-2 border-neon-blue/20 rounded-lg rotate-12 group-hover:rotate-45 transition-transform duration-500"></div>
            <div className="absolute bottom-4 left-4 w-12 h-12 border-2 border-neon-purple/20 rounded-lg -rotate-12 group-hover:-rotate-45 transition-transform duration-500"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
