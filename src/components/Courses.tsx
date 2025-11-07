import { Award, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';

const courses = [
  {
    id: 1,
    title: 'Discover',
    platform: 'Rocketseat',
    image: 'https://app.rocketseat.com.br/api/certificates/image/0619a741-2cef-4aeb-a1c9-3cdc8dc3972b.png',
    certificateUrl: 'https://app.rocketseat.com.br/certificates/0619a741-2cef-4aeb-a1c9-3cdc8dc3972b',
  },
  {
    id: 2,
    title: 'Conectar',
    platform: 'Rocketseat',
    image: 'https://app.rocketseat.com.br/api/certificates/image/f868d629-6f12-4820-b24b-b7a96e4c8789.png',
    certificateUrl: 'https://app.rocketseat.com.br/certificates/f868d629-6f12-4820-b24b-b7a96e4c8789',
  },
  {
    id: 3,
    title: 'Fundamentos do ReactJS',
    platform: 'Rocketseat',
    image: 'https://app.rocketseat.com.br/api/certificates/image/ff88f3c9-44e1-4c1c-953b-1045bbe8a5da.png',
    certificateUrl: 'https://app.rocketseat.com.br/certificates/ff88f3c9-44e1-4c1c-953b-1045bbe8a5da',
  },
];

export function Courses() {
  return (
    <section id="courses" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <Award className="w-8 h-8 text-neon-purple" />
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-neon">
              Cursos & Certificações
            </h2>
          </div>
          <p className="text-muted-foreground text-lg">
            Aprendizado contínuo e certificações
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
          {courses.map((course, index) => (
            <div
              key={course.id}
              className="bg-dark-card border border-dark-border rounded-xl overflow-hidden hover:border-neon-purple transition-all duration-300 group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Certificate Icon (substituindo a imagem) */}
              <div className="relative overflow-hidden bg-dark-bg aspect-[16/9] flex items-center justify-center">
                <Award className="w-20 h-20 text-neon-purple/70 group-hover:text-neon-purple transition-colors duration-300" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-3">
                  <span className="inline-block px-3 py-1 bg-neon-purple/10 border border-neon-purple/30 rounded-full text-neon-purple text-xs font-semibold">
                    {course.platform}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold mb-4 group-hover:text-neon-purple transition-colors duration-300">
                  {course.title}
                </h3>

                <Button
                  onClick={() => window.open(course.certificateUrl, '_blank')}
                  className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold py-2 rounded-lg hover:shadow-neon-purple transition-all duration-300 group-hover:scale-105"
                >
                  Ver Certificado
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}