import { Hero } from './components/Hero';
import { Technologies } from './components/Technologies';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Courses } from './components/Courses';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import Navbar from './components/layout/Navbar';

function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Technologies />
        <About />
        <Skills />
        <Education />
        <Courses />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default App;
