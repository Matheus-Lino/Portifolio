import { User } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <User className="w-8 h-8 text-neon-purple" />
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-neon">
              Sobre Mim
            </h2>
          </div>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-2xl p-8 md:p-12 relative overflow-hidden group hover:border-neon-purple transition-all duration-300 hover:shadow-neon-purple animate-fade-in">
          {/* Background glow effect */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl group-hover:bg-neon-purple/20 transition-all duration-500"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl group-hover:bg-neon-blue/20 transition-all duration-500"></div>

          <div className="relative z-10 space-y-4 text-muted-foreground text-lg leading-relaxed">
            <p>
              Sou desenvolvedor <span className="text-neon-blue font-semibold">Front-End</span> e{' '}
              <span className="text-neon-purple font-semibold">Full Stack</span> com experiência em{' '}
              <span className="text-white">HTML, CSS, JavaScript, Vue.js, Python, SQL Server e MySQL</span>,
              criando interfaces modernas, responsivas e otimizadas. Tenho foco em performance, usabilidade
              e boas práticas de desenvolvimento, utilizando Git, metodologias ágeis e atenção aos detalhes
              para entregar código limpo e eficiente.
            </p>
            
            <p>
              Tenho mentalidade voltada a <span className="text-neon-blue font-semibold">resultados</span> e{' '}
              <span className="text-neon-purple font-semibold">evolução contínua</span>, transformando ideias
              em soluções escaláveis e eficientes. Sou proativo, criativo, trabalho em equipe e comprometido
              com a qualidade, buscando sempre contribuir com{' '}
              <span className="text-white font-semibold">inovação, performance e impacto direto</span> nos
              objetivos da empresa.
            </p>
          </div>

          {/* Decorative corner elements */}
          <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-neon-blue rounded-tl-lg opacity-50"></div>
          <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-neon-purple rounded-br-lg opacity-50"></div>
        </div>
      </div>
    </section>
  );
}
