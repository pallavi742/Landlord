import React from 'react';
import { Shield, Users, Award, ChevronDown } from 'lucide-react';

interface HeroProps {
  language: 'en' | 'es';
  onConsultationClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ language, onConsultationClick }) => {
  const content = {
    en: {
      tagline: 'Your Rights. Our Fight.',
      subtitle: 'Southern California\'s Premier Tenant Rights Law Firm',
      description: 'We represent tenants only—never landlords. If you\'re facing unsafe housing, landlord harassment, wrongful eviction, or housing-related injuries, our championship team is here to fight for you.',
      cta: 'Get Help Now - Free Consultation',
      phone: 'Call (213) 555-HELP',
      stats: [
        { icon: Shield, label: 'Tenants Protected', value: '5,000+' },
        { icon: Users, label: 'Cases Won', value: '95%' },
        { icon: Award, label: 'Settlements', value: '$50M+' }
      ],
      noFees: 'No Upfront Fees • We Only Win When You Win'
    },
    es: {
      tagline: 'Sus Derechos. Nuestra Lucha.',
      subtitle: 'El Bufete Premier de Derechos del Inquilino del Sur de California',
      description: 'Representamos solo a inquilinos—nunca a propietarios. Si enfrenta vivienda insegura, acoso del propietario, desalojo injusto o lesiones relacionadas con la vivienda, nuestro equipo campeón está aquí para luchar por usted.',
      cta: 'Obtenga Ayuda Ahora - Consulta Gratis',
      phone: 'Llame (213) 555-HELP',
      stats: [
        { icon: Shield, label: 'Inquilinos Protegidos', value: '5,000+' },
        { icon: Users, label: 'Casos Ganados', value: '95%' },
        { icon: Award, label: 'Acuerdos', value: '$50M+' }
      ],
      noFees: 'Sin Honorarios Por Adelantado • Solo Ganamos Cuando Usted Gana'
    }
  };

  return (
    <section id='home' className="relative bg-gradient-to-br from-[#282d3a] via-[#1a1f2e] to-[#0f1419] text-white py-20 lg:py-32 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#fcbe51]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#fcbe51]/3 to-transparent rounded-full animate-spin-slow"></div>
      </div>
      
      <div className="absolute inset-0 bg-black/20"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="animate-fade-in-up">
            <div className="inline-block bg-[#fcbe51]/10 backdrop-blur-sm border border-[#fcbe51]/20 rounded-full px-6 py-2 mb-6 animate-glow">
              <span className="text-[#fcbe51] font-semibold text-sm tracking-wide uppercase">
                {language === 'en' ? '🏆 Championship Legal Team' : '🏆 Equipo Legal Campeón'}
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight animate-text-shimmer bg-gradient-to-r from-white via-[#fcbe51] to-white bg-clip-text text-transparent bg-300% animate-shimmer">
              {content[language].tagline}
            </h1>
            
            <h2 className="text-xl lg:text-2xl text-[#fcbe51] mb-6 font-semibold animate-fade-in-up delay-300">
              {content[language].subtitle}
            </h2>
            
            <p className="text-lg lg:text-xl text-gray-200 mb-8 leading-relaxed animate-fade-in-up delay-500">
              {content[language].description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-fade-in-up delay-700">
              <button
                onClick={onConsultationClick}
                className="group bg-[#fcbe51] text-[#282d3a] px-8 py-4 rounded-lg text-lg font-bold hover:bg-[#e6a547] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-xl hover:shadow-2xl animate-pulse-glow"
              >
                <span className="group-hover:animate-bounce-subtle">{content[language].cta}</span>
              </button>
              
              <a
                href="tel:2135554357"
                className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-white hover:text-[#282d3a] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 hover:shadow-xl"
              >
                {content[language].phone}
              </a>
            </div>

            {/* No Fees Promise */}
            <div className="text-[#fcbe51] font-semibold text-lg animate-fade-in-up delay-1000 animate-glow  rounded text-center p-4">
              {content[language].noFees}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 gap-6 animate-fade-in-left delay-500">
            {content[language].stats.map((stat, index) => (
              <div
                key={index}
                className={`bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl animate-fade-in-up border border-white/10 hover:border-[#fcbe51]/30 group`}
                style={{ animationDelay: `${800 + index * 200}ms` }}
              >
                <stat.icon className="h-8 w-8 text-[#fcbe51] mx-auto mb-3 group-hover:animate-bounce-subtle group-hover:scale-110 transition-transform duration-300" />
                <div className="text-3xl font-bold mb-2 group-hover:text-[#fcbe51] transition-colors duration-300 animate-count-up">{stat.value}</div>
                <div className="text-gray-300 group-hover:text-white transition-colors duration-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        
    
        
      </div>
    </section>
  );
};

export default Hero;