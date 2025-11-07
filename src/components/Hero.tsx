import { useTypingEffect } from '../hooks/useTypingEffect';
import { Button } from './ui/button';

export function Hero() {
  // Profile image URL - você pode alterar esta URL para sua foto
  const profileImage = 'src/components/public/1760631661647.jpg';
  const typedName = useTypingEffect('Matheus Lino', 150, 2000);
  const curriculumUrl = 'src/components/public/Meu-Curriculo.pdf';
  
  return (
    <section id='hero' className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-in">
        {/* Profile Image */}
        <div className="relative inline-block mb-8 group">
          <div className="relative">
            <img
              src={profileImage}
              alt="Matheus Lino"
              className="w-48 h-48 rounded-full mx-auto border-4 border-neon-blue shadow-neon-blue object-cover transition-all duration-300 group-hover:shadow-neon-glow"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-gradient-to-br from-neon-blue to-neon-purple rounded-full blur-xl animate-glow"></div>
        </div>

        {/* Typing Name Effect */}
        <h1 className="text-6xl md:text-8xl font-bold mb-4 min-h-[120px] flex items-center justify-center">
          <span className="text-gradient-neon glow-text-blue">
            {typedName}
            <span className="animate-pulse">|</span>
          </span>
        </h1>

        {/* Title */}
        <div className="relative inline-block">
          <h2 className="text-2xl md:text-4xl font-semibold text-white mb-8 relative z-10">
            Desenvolvedor <span className="text-neon-purple glow-text-purple">Full Stack</span>
          </h2>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent blur-xl"></div>
        </div>

        {/* CTA Buttons - Modificado para usar o componente Button para o download */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          {/* 1. Ver Projetos */}
          <Button
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold px-8 py-6 rounded-lg shadow-neon-glow hover:shadow-neon-blue transition-all duration-300 hover:scale-105"
          >
            Ver Projetos
          </Button>
        
          <Button
            variant="outline"
            className="border-2 border-neon-blue text-neon-blue font-semibold px-8 py-6 rounded-lg hover:bg-neon-blue/10 hover:shadow-neon-blue transition-all duration-300 hover:scale-105"
            // O `variant="outline"` ou outro variant customizado pode ser usado aqui também
          >
            <a href={curriculumUrl} download="Matheus_Lino_Curriculo.pdf">
              Baixar Currículo
            </a>
          </Button>

          {/* 3. Entre em Contato */}
          <Button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            variant="outline"
            className="border-2 border-neon-blue text-neon-blue font-semibold px-8 py-6 rounded-lg hover:bg-neon-blue/10 hover:shadow-neon-blue transition-all duration-300 hover:scale-105"
          >
            Entre em Contato
          </Button>
        </div>
      </div>
    </section>
  );
}