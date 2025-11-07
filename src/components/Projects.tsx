import { useEffect, useState } from 'react';
import { Folder, ExternalLink, Star, GitFork, Loader2 } from 'lucide-react';
import { fetchGitHubRepos, GitHubRepo } from '../lib/github';
import { Button } from './ui/button';

export function Projects() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadRepos = async () => {
      try {
        setLoading(true);
        const data = await fetchGitHubRepos('Matheus-Lino');
        setRepos(data);
      } catch (err) {
        setError('Erro ao carregar projetos do GitHub');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadRepos();
  }, []);

  const getLanguageColor = (language: string | null) => {
    const colors: Record<string, string> = {
      JavaScript: 'from-yellow-400 to-yellow-600',
      TypeScript: 'from-blue-400 to-blue-600',
      Python: 'from-blue-400 to-yellow-500',
      Vue: 'from-green-400 to-emerald-600',
      HTML: 'from-orange-500 to-red-500',
      CSS: 'from-blue-500 to-cyan-500',
      Java: 'from-red-500 to-orange-600',
    };
    return colors[language || ''] || 'from-gray-400 to-gray-600';
  };

  return (
    <section id="projects" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <Folder className="w-8 h-8 text-neon-purple" />
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-neon">
              Projetos
            </h2>
          </div>
          <p className="text-muted-foreground text-lg">
            Meus repositórios públicos do GitHub
          </p>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-12 h-12 text-neon-blue animate-spin" />
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-destructive text-lg">{error}</p>
          </div>
        )}

        {!loading && !error && repos.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">Nenhum projeto encontrado</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo, index) => (
            <div
              key={repo.id}
              className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-neon-purple transition-all duration-300 hover:shadow-neon-purple group animate-fade-in relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/0 to-neon-blue/0 group-hover:from-neon-purple/5 group-hover:to-neon-blue/5 transition-all duration-300"></div>

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <Folder className="w-8 h-8 text-neon-blue group-hover:text-neon-purple transition-colors duration-300" />
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-neon-blue transition-colors duration-300"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-purple transition-colors duration-300 truncate">
                  {repo.name}
                </h3>

                {/* Description */}
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2 min-h-[40px]">
                  {repo.description || 'Sem descrição disponível'}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-dark-border">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    {repo.language && (
                      <div className="flex items-center gap-1">
                        <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${getLanguageColor(repo.language)}`}></span>
                        <span>{repo.language}</span>
                      </div>
                    )}
                    {repo.stargazers_count > 0 && (
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4" />
                        <span>{repo.stargazers_count}</span>
                      </div>
                    )}
                  </div>

                  <Button
                    asChild
                    size="sm"
                    className="bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:shadow-neon-glow transition-all duration-300"
                  >
                    <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                      Ver Projeto
                    </a>
                  </Button>
                </div>
              </div>

              {/* Corner decoration */}
              <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-neon-blue/20 rounded-tr-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-neon-purple/20 rounded-bl-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
