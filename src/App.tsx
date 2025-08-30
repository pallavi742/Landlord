import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Results from './components/Results';
import PracticeAreas from './components/PracticeAreas';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import Blog from './components/Blog';

function App() {
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [language, setLanguage] = useState<'en' | 'es'>('en');

  return (
    <div className="min-h-screen bg-white">
      <Header 
        language={language}
        setLanguage={setLanguage}
        onConsultationClick={() => setIsConsultationModalOpen(true)}
      />
      <main>
        <Hero 
          language={language}
          onConsultationClick={() => setIsConsultationModalOpen(true)}
        />
                <PracticeAreas language={language} />

        <Results language={language} />
        <Team language={language} />
        <Blog />
        <Testimonials language={language} />
        <Contact 
          language={language}
          onConsultationClick={() => setIsConsultationModalOpen(true)}
        />
        
      </main>
      <Footer language={language} />
      
      <ConsultationModal 
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        language={language}
      />
    </div>
  );
}

export default App;