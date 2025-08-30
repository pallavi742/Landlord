import React from 'react';
import { Users, Award, BookOpen, Star, Trophy } from 'lucide-react';

interface TeamProps {
  language: 'en' | 'es';
}

const Team: React.FC<TeamProps> = ({ language }) => {
  const content = {
    en: {
      title: 'Meet Your Championship Team',
      subtitle: 'Experienced attorneys working together to maximize your results',
      description: 'Unlike other firms that rely on one attorney, The Brinton Firm operates as a collaborative team. Every case benefits from our collective expertise, ensuring you get the strongest possible representation.',
      stats: [
        { icon: Users, value: '12+', label: 'Attorneys' },
        { icon: Award, value: '25+', label: 'Years Combined Experience' },
        { icon: BookOpen, value: '500+', label: 'Tenant Rights Cases Annually' }
      ],
      teamValues: [
        'Tenant-Only Representation',
        'Bilingual Legal Services',
        'Community-Focused Approach',
        'Proven Track Record'
      ]
    },
    es: {
      title: 'Conozca a Su Equipo Campeón',
      subtitle: 'Abogados experimentados trabajando juntos para maximizar sus resultados',
      description: 'A diferencia de otros bufetes que dependen de un solo abogado, The Brinton Firm opera como un equipo colaborativo. Cada caso se beneficia de nuestra experiencia colectiva, asegurando que obtenga la representación más fuerte posible.',
      stats: [
        { icon: Users, value: '12+', label: 'Abogados' },
        { icon: Award, value: '25+', label: 'Años de Experiencia Combinada' },
        { icon: BookOpen, value: '500+', label: 'Casos de Derechos del Inquilino Anualmente' }
      ],
      teamValues: [
        'Representación Solo de Inquilinos',
        'Servicios Legales Bilingües',
        'Enfoque Centrado en la Comunidad',
        'Historial Comprobado'
      ]
    }
  };

  return (
    <section id="team" className="py-20 bg-gradient-to-br from-[#282d3a] via-[#1a1f2e] to-[#0f1419] relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-2 h-2 bg-[#fcbe51] rounded-full animate-ping"></div>
        <div className="absolute top-20 right-20 w-3 h-3 bg-[#fcbe51]/60 rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-[#fcbe51]/80 rounded-full animate-ping delay-2000"></div>
        <div className="absolute top-1/2 right-10 w-96 h-96 bg-[#fcbe51]/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#fcbe51] to-transparent animate-slide-right delay-1000"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative z-10 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-[#fcbe51]/20 backdrop-blur-sm rounded-full px-6 py-2 mb-6 animate-glow border border-[#fcbe51]/30">
            <Trophy className="h-5 w-5 text-[#fcbe51] animate-bounce-subtle" />
            <span className="text-[#fcbe51] font-semibold text-sm tracking-wide uppercase">
              {language === 'en' ? 'Championship Team' : 'Equipo Campeón'}
            </span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 animate-text-shimmer bg-gradient-to-r from-white via-[#fcbe51] to-white bg-clip-text text-transparent bg-300% animate-shimmer">
            {content[language].title}
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8 animate-fade-in-up delay-300">
            {content[language].subtitle}
          </p>
          <p className="text-lg text-gray-400 max-w-4xl mx-auto leading-relaxed animate-fade-in-up delay-500">
            {content[language].description}
          </p>
        </div>

        {/* Team Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 relative z-10">
          {content[language].stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center bg-white/5 backdrop-blur-sm rounded-xl p-8 hover:bg-white/15 transition-all duration-500 transform hover:scale-110 hover:-translate-y-4 border border-white/10 hover:border-[#fcbe51]/30 group animate-fade-in-up hover:shadow-2xl`}
              style={{ animationDelay: `${700 + index * 200}ms` }}
            >
              <stat.icon className="h-12 w-12 text-[#fcbe51] mx-auto mb-4 group-hover:animate-bounce-subtle group-hover:scale-125 transition-transform duration-300" />
              <div className="text-4xl font-bold text-white mb-2 group-hover:text-[#fcbe51] transition-colors duration-300 animate-count-up">{stat.value}</div>
              <div className="text-gray-300 group-hover:text-white transition-colors duration-300">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Team Photo Placeholder */}
        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="bg-gradient-to-br from-white/10 to-white/5 rounded-xl p-8 h-80 flex items-center justify-center hover:from-white/15 hover:to-white/10 transition-all duration-500 transform hover:scale-105 border border-white/10 hover:border-[#fcbe51]/30 group animate-fade-in-right">
            <div className="text-center">
              <Users className="h-16 w-16 text-[#fcbe51] mx-auto mb-4 group-hover:animate-bounce-subtle group-hover:scale-110 transition-transform duration-300" />
              <p className="text-gray-300 text-lg group-hover:text-white transition-colors duration-300">
                {language === 'en' ? 'Professional Team Photo' : 'Foto Profesional del Equipo'}
              </p>
            </div>
          </div>

          <div className="animate-fade-in-left delay-300">
            <h3 className="text-2xl font-bold text-white mb-6 animate-fade-in-up">
              {language === 'en' ? 'What Sets Us Apart' : 'Lo Que Nos Distingue'}
            </h3>
            
            <div className="space-y-4">
              {content[language].teamValues.map((value, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 text-white hover:text-[#fcbe51] transition-colors duration-300 transform hover:translate-x-2 animate-fade-in-up group`}
                  style={{ animationDelay: `${500 + index * 100}ms` }}
                >
                  <div className="w-2 h-2 bg-[#fcbe51] rounded-full group-hover:animate-ping group-hover:scale-150 transition-transform duration-300"></div>
                  <span className="text-lg group-hover:font-semibold transition-all duration-300">{value}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-[#fcbe51]/10 rounded-lg border-l-4 border-[#fcbe51] hover:bg-[#fcbe51]/15 transition-all duration-500 transform hover:scale-105 hover:shadow-xl animate-fade-in-up delay-1000 group">
              <Star className="h-6 w-6 text-[#fcbe51] mb-3 group-hover:animate-spin-slow" />
              <p className="text-gray-300 italic group-hover:text-white transition-colors duration-300">
                {language === 'en' 
                  ? '"Every client deserves a championship team, not just one attorney. When you work with us, you get our entire firm fighting for you."'
                  : '"Cada cliente merece un equipo campeón, no solo un abogado. Cuando trabaja con nosotros, obtiene todo nuestro bufete luchando por usted."'
                }
              </p>
              <p className="text-[#fcbe51] font-semibold mt-2 group-hover:animate-pulse">
                - {language === 'en' ? 'The Brinton Firm Team' : 'El Equipo de The Brinton Firm'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;