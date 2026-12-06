import { useEffect, useState } from 'react';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import { portfolioContent } from './data/portfolioData';

function App() {
  const [language, setLanguage] = useState('en');
  const content = portfolioContent[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  return (
    <div className={`app app--${language}`}>
      <Header content={content} onLanguageChange={() => setLanguage(language === 'en' ? 'ar' : 'en')} />
      <main>
        <Hero content={content} />
        <About content={content} />
        <Skills content={content} />
        <Projects content={content} />
        <Contact content={content} />
      </main>
      <Footer content={content} />
    </div>
  );
}

export default App;
