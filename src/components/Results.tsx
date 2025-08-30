import React from 'react';
import { TrendingUp, Home, UserCheck, Sparkles } from 'lucide-react';

interface ResultsProps {
  language: 'en' | 'es';
}

const Results: React.FC<ResultsProps> = ({ language }) => {
  const content = {
    en: {
      title: 'Championship Results for Our Clients',
      subtitle: 'We don\'t just practice law—we win it. Our track record speaks for itself.',
      cases: [
        {
          amount: '$2.3M',
          description: 'Landlord harassment and habitability violations',
          type: 'Multi-family settlement',
          icon: Home
        },
        {
          amount: '$875K',
          description: 'Wrongful eviction and tenant displacement',
          type: 'Class action victory',
          icon: UserCheck
        },
        {
          amount: '$1.2M',
          description: 'Unsafe housing conditions and mold exposure',
          type: 'Personal injury settlement',
          icon: TrendingUp
        }
      ],
      viewAll: 'View All Results'
    },
    es: {
      title: 'Resultados de Campeón para Nuestros Clientes',
      subtitle: 'No solo practicamos la ley—la ganamos. Nuestro historial habla por sí mismo.',
      cases: [
        {
          amount: '$2.3M',
          description: 'Acoso del propietario y violaciones de habitabilidad',
          type: 'Acuerdo multifamiliar',
          icon: Home
        },
        {
          amount: '$875K',
          description: 'Desalojo injusto y desplazamiento de inquilinos',
          type: 'Victoria de acción colectiva',
          icon: UserCheck
        },
        {
          amount: '$1.2M',
          description: 'Condiciones de vivienda inseguras y exposición al moho',
          type: 'Acuerdo por lesiones personales',
          icon: TrendingUp
        }
      ],
      viewAll: 'Ver Todos los Resultados'
    }
  };

  return (
    <section id='results' className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#fcbe51] to-transparent animate-slide-right"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#fcbe51]/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#282d3a]/5 rounded-full blur-3xl animate-float-delayed"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-[#fcbe51]/10 rounded-full px-6 py-2 mb-6 animate-glow">
            <Sparkles className="h-5 w-5 text-[#fcbe51] animate-spin-slow" />
            <span className="text-[#fcbe51] font-semibold text-sm tracking-wide uppercase">
              {language === 'en' ? 'Proven Track Record' : 'Historial Comprobado'}
            </span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-[#282d3a] mb-6 animate-text-shimmer bg-gradient-to-r from-[#282d3a] via-[#fcbe51] to-[#282d3a] bg-clip-text text-transparent bg-300% animate-shimmer">
            {content[language].title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up delay-300">
            {content[language].subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12 animate-stagger-in">
          {content[language].cases.map((case_, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-4 hover:scale-105 border border-gray-100 hover:border-[#fcbe51]/30 group animate-fade-in-up relative overflow-hidden`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Hover Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#fcbe51]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <case_.icon className="h-12 w-12 text-[#fcbe51] mb-4 group-hover:animate-bounce-subtle group-hover:scale-110 transition-transform duration-300" />
                <div className="text-4xl font-bold text-[#282d3a] mb-3 group-hover:text-[#fcbe51] transition-colors duration-300 animate-count-up">
                {case_.amount}
                </div>
                <div className="text-sm text-[#fcbe51] font-semibold mb-3 uppercase tracking-wide group-hover:animate-pulse">
                {case_.type}
                </div>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                {case_.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;