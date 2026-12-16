import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectSection from './components/ProjectSection';
import StackSection from './components/StackSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import useScrollReveal from './useScrollReveal';
import './styles/styles.scss';

function App() {
  useScrollReveal();

  return (
    <div className="site">
      <Header />
      <main id="main" tabIndex={-1}>
        <HeroSection />
        <AboutSection />
        <ProjectSection />
        <StackSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
