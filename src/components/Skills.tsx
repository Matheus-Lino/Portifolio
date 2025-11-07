import { Code2, Users, Languages } from 'lucide-react';

// 1. Dados de ícones copiados de Technologies.tsx
const technologiesIconMap: Record<string, string> = {
  'HTML': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  'CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  'Vue.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
  'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  'SQL Server': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
  'MySQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
  'TypeScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  'Node.js': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  'Git': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  'GitHub': 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
};


// Dados de habilidades (com pequenos ajustes para 'HTML', 'CSS', 'JavaScript' para corresponder ao mapa)
const skills = {
  frontend: [
    'Vue.js',
    'JavaScript',
    'TypeScript',
    'HTML', // Alterado de 'HTML5'
    'CSS', // Alterado de 'CSS3'
    'Pinia',
    'WebSockets',
  ],
  backend: [
    'Python',
    'Node.js',
  ],
  libraries: [
    'SyncFusion',
    'DevExpress',
  ],
  databases: [
    'SQL Server',
    'MySQL',
  ],
  versionControl: [
    'Git',
    'GitHub',
  ],
  softSkills: [
    'Trabalho em equipe',
    'Comunicação clara',
    'Aprendizado contínuo',
    'Organização',
  ],
  bestPractices: [
    'Responsividade',
    'UX/UI',
    'Componentização',
    'Clean Code',
    'Documentação',
  ],
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Básico' },
  ],
};

// Componente auxiliar refatorado para usar o ícone
const SkillTag = ({ skill, colorScheme = '' }: { skill: string, colorScheme?: string }) => {
    // Verifica se o ícone existe no mapa
    const iconSrc = technologiesIconMap[skill];
    
    // Define a cor do hover
    const hoverClass = colorScheme === 'blue' 
        ? 'hover:border-neon-blue hover:text-neon-blue' 
        : 'hover:border-neon-purple hover:text-neon-purple';

    return (
        <span
            key={skill}
            className={`px-3 py-1.5 bg-dark-bg border border-dark-border rounded-lg text-sm transition-all duration-300 flex items-center gap-2 ${hoverClass}`}
        >
            {iconSrc && (
                // Renderiza o ícone SVG se encontrado
                <img 
                    src={iconSrc} 
                    alt={skill} 
                    className="w-4 h-4 object-contain" 
                />
            )}
            {skill}
        </span>
    );
};

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <Code2 className="w-8 h-8 text-neon-blue" />
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-neon">
              Habilidades
            </h2>
          </div>
          <p className="text-muted-foreground text-lg">
            Tecnologias e competências que domino
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 animate-fade-in">
          {/* Front-end */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-neon-blue transition-all duration-300 group">
            <h3 className="text-xl font-bold text-neon-blue mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse"></div>
              Front-end
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.frontend.map((skill) => (
                <SkillTag key={skill} skill={skill} colorScheme="blue" />
              ))}
            </div>
          </div>

          {/* Back-end */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-neon-purple transition-all duration-300 group">
            <h3 className="text-xl font-bold text-neon-purple mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-neon-purple rounded-full animate-pulse"></div>
              Back-end
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.backend.map((skill) => (
                <SkillTag key={skill} skill={skill} colorScheme="purple" />
              ))}
            </div>
          </div>

          {/* Bibliotecas */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-neon-blue transition-all duration-300 group">
            <h3 className="text-xl font-bold text-neon-blue mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse"></div>
              Bibliotecas
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.libraries.map((skill) => (
                <SkillTag key={skill} skill={skill} colorScheme="blue" /> 
              ))}
            </div>
          </div>

          {/* Banco de Dados */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-neon-purple transition-all duration-300 group">
            <h3 className="text-xl font-bold text-neon-purple mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-neon-purple rounded-full animate-pulse"></div>
              Banco de Dados Relacionais
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.databases.map((skill) => (
                <SkillTag key={skill} skill={skill} colorScheme="purple" />
              ))}
            </div>
          </div>

          {/* Versionamento */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-neon-blue transition-all duration-300 group">
            <h3 className="text-xl font-bold text-neon-blue mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-neon-blue rounded-full animate-pulse"></div>
              Versionamento e Controle de Código
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.versionControl.map((skill) => (
                <SkillTag key={skill} skill={skill} colorScheme="blue" />
              ))}
            </div>
          </div>

          {/* Boas Práticas */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-neon-purple transition-all duration-300 group">
            <h3 className="text-xl font-bold text-neon-purple mb-4 flex items-center gap-2">
              <div className="w-2 h-2 bg-neon-purple rounded-full animate-pulse"></div>
              Boas Práticas
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.bestPractices.map((skill) => (
                <SkillTag key={skill} skill={skill} colorScheme="purple" />
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-neon-blue transition-all duration-300 group md:col-span-2">
            <h3 className="text-xl font-bold text-neon-blue mb-4 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.softSkills.map((skill) => (
                <SkillTag key={skill} skill={skill} colorScheme="blue" />
              ))}
            </div>
          </div>

          {/* Idiomas */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-neon-purple transition-all duration-300 group md:col-span-2">
            <h3 className="text-xl font-bold text-neon-purple mb-4 flex items-center gap-2">
              <Languages className="w-5 h-5" />
              Idiomas
            </h3>
            <div className="flex flex-wrap gap-4">
              {skills.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="px-4 py-2 bg-dark-bg border border-dark-border rounded-lg hover:border-neon-purple hover:text-neon-purple transition-all duration-300"
                >
                  <span className="font-semibold">{lang.name}</span>
                  <span className="text-muted-foreground ml-2">({lang.level})</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}