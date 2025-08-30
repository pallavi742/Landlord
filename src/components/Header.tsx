import React, { useState } from 'react';
import { Phone, Globe, Sparkles, Menu, X } from 'lucide-react';

interface HeaderProps {
  language: 'en' | 'es';
  setLanguage: (lang: 'en' | 'es') => void;
  onConsultationClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ language, setLanguage, onConsultationClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const content = {
    en: {
      phone: '(213) 555-HELP',
      consultation: 'Free Consultation',
      navigation: {
        home: 'Home',
        practice: 'Practice Areas',
        results: 'Results',
        team: 'Our Team',
        blog: 'Tenant Rights',
        testimonials: 'Testimonials',
        contact: 'Contact',
      },
    },
    es: {
      phone: '(213) 555-HELP',
      consultation: 'Consulta Gratis',
      navigation: {
        home: 'Inicio',
        practice: 'Áreas de Práctica',
        results: 'Resultados',
        team: 'Nuestro Equipo',
        blog: 'Derechos del Inquilino',
        testimonials: 'Testimonials',
        contact: 'Contacto',
      },
    },
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[#282d3a] via-[#1a1f2e] to-[#282d3a] text-white py-2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#fcbe51]/10 to-transparent animate-slide-right"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm relative z-10">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 group hover:text-[#fcbe51] transition-colors duration-300">
                <Phone className="h-4 w-4 group-hover:animate-bounce-subtle" />
                <span className="font-semibold group-hover:animate-pulse">{content[language].phone}</span>
              </div>
              <span className="hidden sm:inline text-gray-300 hover:text-white transition-colors duration-300 animate-fade-in-up delay-500">
                {language === 'en' ? '24/7 Emergency Legal Help' : 'Ayuda Legal de Emergencia 24/7'}
              </span>
            </div>
            <button
              onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
              className="flex items-center space-x-1 hover:text-[#fcbe51] transition-all duration-300 transform hover:scale-110 group"
            >
              <Globe className="h-4 w-4 group-hover:animate-spin-slow" />
              <span className="group-hover:font-semibold transition-all duration-300">
                {language === 'en' ? 'Español' : 'English'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100 hover:shadow-lg transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4 animate-fade-in-down">
            {/* Logo */}
            <div className="group">
              <div className="flex items-center group">
                <Sparkles className="h-8 w-8 text-[#fcbe51] mr-3 group-hover:animate-spin-slow transition-transform duration-300" />
                <a
                  href="/"
                  className="text-2xl font-bold text-[#282d3a] group-hover:text-[#fcbe51] transition-colors duration-300"
                >
                  The Brinton Firm
                </a>
              </div>
              <div className="ml-3 text-center text-sm text-gray-600 hidden sm:block group-hover:text-[#282d3a] transition-colors duration-300">
                {language === 'en' ? 'Tenant Rights Attorneys' : 'Abogados de Derechos del Inquilino'}
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8 animate-fade-in-up delay-300">
              {Object.entries(content[language].navigation).map(([key, label]) => (
                <a
                  key={key}
                  href={`#${key}`}
                  className="text-gray-700 hover:text-[#fcbe51] font-medium transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 relative group"
                >
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#fcbe51] group-hover:w-full transition-all duration-300"></span>
                  {label}
                </a>
              ))}
            </nav>

            {/* Hamburger for mobile */}
            <button
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-[#fcbe51]"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            
          </div>

          {/* Mobile Navigation */}
          {mobileOpen && (
            <nav className="lg:hidden flex flex-col space-y-4 pb-4 animate-slide-down">
              {Object.entries(content[language].navigation).map(([key, label]) => (
                <a
                  key={key}
                  href={`#${key}`}
                  className="text-gray-700 hover:text-[#fcbe51] font-medium transition-all duration-300"
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </a>

              ))}
              {/* CTA Button */}
            <button
              onClick={onConsultationClick}
              className="bg-[#fcbe51] text-[#282d3a] px-6 py-3 rounded-lg font-bold hover:bg-[#e6a547] transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 shadow-lg hover:shadow-2xl animate-pulse-glow group animate-fade-in-up delay-500 ml-4 lg:ml-0"
            >
              <span className="group-hover:animate-bounce-subtle">{content[language].consultation}</span>
            </button>
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
