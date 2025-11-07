import { useState } from 'react';
import { Mail, Send, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Por favor, preencha todos os campos');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Por favor, insira um e-mail válido');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setLoading(true);
    setStatus('idle');

    try {
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: formData,
      });

      if (error) {
        console.error('Error sending email:', error);
        let errorMsg = 'Erro ao enviar mensagem. Tente novamente.';
        
        // Check if error has context (FunctionsHttpError)
        if ((error as any).context) {
          try {
            const errorText = await (error as any).context.text();
            const errorData = JSON.parse(errorText);
            errorMsg = errorData.error || errorMsg;
          } catch (e) {
            // If can't parse, use default message
            console.error('Failed to parse error:', e);
          }
        } else if (error.message) {
          errorMsg = error.message;
        }
        
        setStatus('error');
        setErrorMessage(errorMsg);
        setTimeout(() => setStatus('idle'), 5000);
        return;
      }

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (error) {
      console.error('Error sending email:', error);
      setStatus('error');
      setErrorMessage('Erro ao enviar mensagem. Tente novamente.');
      setTimeout(() => setStatus('idle'), 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 relative">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 mb-4">
            <Mail className="w-8 h-8 text-neon-blue" />
            <h2 className="text-4xl md:text-5xl font-bold text-gradient-neon">
              Contato
            </h2>
          </div>
          <p className="text-muted-foreground text-lg">
            Entre em contato comigo
          </p>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-2xl p-8 md:p-12 relative overflow-hidden group hover:border-neon-blue transition-all duration-300 hover:shadow-neon-blue animate-fade-in">
          {/* Background glow */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-neon-blue/10 rounded-full blur-3xl group-hover:bg-neon-blue/20 transition-all duration-500"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-neon-purple/10 rounded-full blur-3xl group-hover:bg-neon-purple/20 transition-all duration-500"></div>

          <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2">
                Nome
              </label>
              <Input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Seu nome"
                className="bg-dark-bg border-dark-border focus:border-neon-blue focus:ring-neon-blue/20 transition-all duration-300"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">
                E-mail
              </label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="seu@email.com"
                className="bg-dark-bg border-dark-border focus:border-neon-blue focus:ring-neon-blue/20 transition-all duration-300"
                disabled={loading}
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-muted-foreground mb-2">
                Mensagem
              </label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Sua mensagem..."
                rows={5}
                className="bg-dark-bg border-dark-border focus:border-neon-blue focus:ring-neon-blue/20 transition-all duration-300 resize-none"
                disabled={loading}
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold py-6 rounded-lg shadow-neon-glow hover:shadow-neon-blue transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" />
                  Enviar Mensagem
                </>
              )}
            </Button>

            {/* Status Messages */}
            {status === 'success' && (
              <div className="flex items-center gap-2 p-4 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 animate-fade-in">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">✅ Mensagem enviada com sucesso!</span>
              </div>
            )}

            {status === 'error' && (
              <div className="flex items-center gap-2 p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 animate-fade-in">
                <XCircle className="w-5 h-5" />
                <span className="font-medium">❌ {errorMessage}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
