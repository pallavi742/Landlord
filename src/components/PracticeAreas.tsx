import React from 'react';
import { Shield, Home, AlertTriangle, Scale, Users, FileText, Zap } from 'lucide-react';

interface PracticeAreasProps {
  language: 'en' | 'es';
}

const PracticeAreas: React.FC<PracticeAreasProps> = ({ language }) => {
  const content = {
    en: {
      title: 'We Fight for Your Rights',
      subtitle: 'Comprehensive tenant protection across all housing issues',
      areas: [
        {
          icon: Home,
          title: 'Unsafe Housing Conditions',
          description: 'Mold, pests, structural damage, lack of heat/hot water, and other habitability violations.',
          color: 'from-blue-500 to-blue-600'
        },
        {
          icon: Shield,
          title: 'Landlord Harassment',
          description: 'Threats, intimidation, illegal entry, utility shutoffs, and other harassment tactics.',
          color: 'from-red-500 to-red-600'
        },
        {
          icon: AlertTriangle,
          title: 'Wrongful Eviction',
          description: 'Illegal evictions, improper notices, discrimination, and retaliatory actions.',
          color: 'from-orange-500 to-orange-600'
        },
        {
          icon: Scale,
          title: 'Security Deposit Disputes',
          description: 'Wrongfully withheld deposits, excessive charges, and improper deductions.',
          color: 'from-green-500 to-green-600'
        },
        {
          icon: Users,
          title: 'Tenant Discrimination',
          description: 'Housing discrimination based on race, family status, disability, or national origin.',
          color: 'from-purple-500 to-purple-600'
        },
        {
          icon: FileText,
          title: 'Lease Violations',
          description: 'Illegal lease terms, rent increases, and landlord breach of contract.',
          color: 'from-indigo-500 to-indigo-600'
        }
      ]
    },
    es: {
      title: 'Luchamos por Sus Derechos',
      subtitle: 'Protección integral del inquilino en todos los problemas de vivienda',
      areas: [
        {
          icon: Home,
          title: 'Condiciones de Vivienda Inseguras',
          description: 'Moho, plagas, daños estructurales, falta de calefacción/agua caliente y otras violaciones de habitabilidad.',
          color: 'from-blue-500 to-blue-600'
        },
        {
          icon: Shield,
          title: 'Acoso del Propietario',
          description: 'Amenazas, intimidación, entrada ilegal, corte de servicios públicos y otras tácticas de acoso.',
          color: 'from-red-500 to-red-600'
        },
        {
          icon: AlertTriangle,
          title: 'Desalojo Injusto',
          description: 'Desalojos ilegales, avisos inadecuados, discriminación y acciones de represalia.',
          color: 'from-orange-500 to-orange-600'
        },
        {
          icon: Scale,
          title: 'Disputas de Depósito de Seguridad',
          description: 'Depósitos retenidos injustamente, cargos excesivos y deducciones inadecuadas.',
          color: 'from-green-500 to-green-600'
        },
        {
          icon: Users,
          title: 'Discriminación del Inquilino',
          description: 'Discriminación de vivienda basada en raza, estado familiar, discapacidad u origen nacional.',
          color: 'from-purple-500 to-purple-600'
        },
        {
          icon: FileText,
          title: 'Violaciones de Contrato de Arrendamiento',
          description: 'Términos de arrendamiento ilegales, aumentos de alquiler e incumplimiento de contrato del propietario.',
          color: 'from-indigo-500 to-indigo-600'
        }
      ]
    }
  };

  return (
    <section id="practice" className="py-20 bg-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#fcbe51]/2 via-transparent to-[#282d3a]/2 opacity-30"></div>
        <div className="absolute top-20 right-20 w-64 h-64 bg-[#fcbe51]/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-64 h-64 bg-[#282d3a]/10 rounded-full blur-3xl animate-float-delayed"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative z-10 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-[#282d3a]/10 rounded-full px-6 py-2 mb-6 animate-glow">
            <Zap className="h-5 w-5 text-[#fcbe51] animate-pulse" />
            <span className="text-[#282d3a] font-semibold text-sm tracking-wide uppercase">
              {language === 'en' ? 'Comprehensive Protection' : 'Protección Integral'}
            </span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-[#282d3a] mb-6 animate-text-shimmer bg-gradient-to-r from-[#282d3a] via-[#fcbe51] to-[#282d3a] bg-clip-text text-transparent bg-300% animate-shimmer">
            {content[language].title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up delay-300">
            {content[language].subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
          {content[language].areas.map((area, index) => (
            <div
              key={index}
              className={`group bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-6 hover:scale-105 border border-gray-100 hover:border-[#fcbe51]/30 animate-fade-in-up relative overflow-hidden`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Hover Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#fcbe51]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#fcbe51] to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              <div className="relative z-10">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${area.color} mb-6 group-hover:scale-125 group-hover:rotate-3 transition-all duration-300 shadow-lg group-hover:shadow-xl`}>
                  <area.icon className="h-8 w-8 text-white group-hover:animate-pulse" />
                </div>
                
                <h3 className="text-xl font-bold text-[#282d3a] mb-4 group-hover:text-[#fcbe51] transition-colors duration-300">
                  {area.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {area.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in-up delay-1000">
          <div className="bg-gradient-to-r from-[#fcbe51]/10 via-[#fcbe51]/5 to-[#fcbe51]/10 rounded-xl p-8 max-w-4xl mx-auto border border-[#fcbe51]/20 hover:border-[#fcbe51]/40 transition-all duration-500 hover:shadow-xl transform hover:scale-105 animate-glow">
            <p className="text-lg text-[#282d3a] font-semibold animate-fade-in-up">
              {language === 'en' 
                ? 'Don\'t see your specific issue? We handle all tenant rights matters. Contact us for a free consultation.'
                : '¿No ve su problema específico? Manejamos todos los asuntos de derechos del inquilino. Contáctenos para una consulta gratuita.'
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;