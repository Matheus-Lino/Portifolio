import { Code2 } from 'lucide-react';

const technologies = [
  { 
    name: 'HTML', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    color: '#E34F26'
  },
  { 
    name: 'CSS', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    color: '#1572B6'
  },
  { 
    name: 'JavaScript', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    color: '#F7DF1E'
  },
  { 
    name: 'Vue.js', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg',
    color: '#4FC08D'
  },
  { 
    name: 'Python', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    color: '#3776AB'
  },
  { 
    name: 'SQL Server', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg',
    color: '#CC2927'
  },
  { 
    name: 'MySQL', 
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    color: '#4479A1'
  },
];

export function Technologies() {
  return (
    <section id="technologies" className="py-20 px-4 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <Code2 className="w-8 h-8 text-neon-blue" />
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-neon">
              Tecnologias
            </h2>
          </div>
          <p className="text-muted-foreground text-lg">
            Ferramentas e linguagens que domino
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={tech.name}
              className="group relative bg-dark-card border border-dark-border rounded-xl p-6 hover:border-neon-blue transition-all duration-300 hover:shadow-neon-blue animate-fade-in cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Glow effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/0 to-neon-purple/0 group-hover:from-neon-blue/10 group-hover:to-neon-purple/10 rounded-xl transition-all duration-300"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 mb-4 mx-auto transform group-hover:scale-110 transition-transform duration-300">
                  <img 
                    src={tech.icon} 
                    alt={tech.name}
                    className="w-full h-full object-contain filter group-hover:drop-shadow-[0_0_15px_rgba(0,240,255,0.8)] transition-all duration-300"
                  />
                </div>
                <h3 className="text-lg font-semibold text-white group-hover:text-neon-blue transition-colors duration-300 text-center">
                  {tech.name}
                </h3>
              </div>

              {/* Animated border gradient */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{
                  background: `linear-gradient(135deg, #00f0ff 0%, #b537ff 100%)`,
                  padding: '2px',
                  WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                }}
              ></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
