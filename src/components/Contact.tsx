import React from 'react';
import { Phone, Mail, MapPin, Clock, Zap, Send } from 'lucide-react';

interface ContactProps {
  language: 'en' | 'es';
  onConsultationClick: () => void;
}

const Contact: React.FC<ContactProps> = ({ language, onConsultationClick }) => {
  const content = {
    en: {
      title: 'Ready to Fight Back?',
      subtitle: 'Get your free consultation today. We\'re here to help.',
      urgentHelp: 'Need Urgent Help?',
      urgentText: 'If you\'re facing immediate eviction or emergency housing issues, call us now.',
      callNow: 'Call Now: (213) 555-HELP',
      hours: 'Available 24/7 for Emergencies',
      contactInfo: {
        phone: '(213) 555-4357',
        email: 'help@brintonfirm.com',
        address: '123 Tenant Rights Blvd, Los Angeles, CA 90012'
      },
      consultation: 'Schedule Free Consultation',
      form: {
        name: 'Full Name',
        phone: 'Phone Number',
        email: 'Email Address',
        issue: 'Describe Your Housing Issue',
        issuePlaceholder: 'Tell us about your housing problem - landlord harassment, unsafe conditions, wrongful eviction, etc.',
        submit: 'Get Help Now'
      }
    },
    es: {
      title: '¿Listo para Luchar?',
      subtitle: 'Obtenga su consulta gratuita hoy. Estamos aquí para ayudar.',
      urgentHelp: '¿Necesita Ayuda Urgente?',
      urgentText: 'Si enfrenta desalojo inmediato o problemas de vivienda de emergencia, llámenos ahora.',
      callNow: 'Llame Ahora: (213) 555-HELP',
      hours: 'Disponible 24/7 para Emergencias',
      contactInfo: {
        phone: '(213) 555-4357',
        email: 'ayuda@brintonfirm.com',
        address: '123 Tenant Rights Blvd, Los Angeles, CA 90012'
      },
      consultation: 'Programar Consulta Gratuita',
      form: {
        name: 'Nombre Completo',
        phone: 'Número de Teléfono',
        email: 'Dirección de Email',
        issue: 'Describa Su Problema de Vivienda',
        issuePlaceholder: 'Cuéntenos sobre su problema de vivienda - acoso del propietario, condiciones inseguras, desalojo injusto, etc.',
        submit: 'Obtenga Ayuda Ahora'
      }
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-white via-gray-50 to-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#282d3a]/3 via-transparent to-[#fcbe51]/3 opacity-30"></div>
        <div className="absolute top-20 left-20 w-80 h-80 bg-[#fcbe51]/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-[#282d3a]/5 rounded-full blur-3xl animate-float-delayed"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative z-10 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-[#fcbe51]/10 rounded-full px-6 py-2 mb-6 animate-glow">
            <Zap className="h-5 w-5 text-[#fcbe51] animate-pulse" />
            <span className="text-[#fcbe51] font-semibold text-sm tracking-wide uppercase">
              {language === 'en' ? 'Get Help Today' : 'Obtenga Ayuda Hoy'}
            </span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-[#282d3a] mb-6 animate-text-shimmer bg-gradient-to-r from-[#282d3a] via-[#fcbe51] to-[#282d3a] bg-clip-text text-transparent bg-300% animate-shimmer">
            {content[language].title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up delay-300">
            {content[language].subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 relative z-10">
          {/* Emergency Contact */}
          <div className="animate-fade-in-right">
            <div className="bg-gradient-to-r from-red-50 to-red-25 border-l-4 border-red-500 p-6 rounded-r-lg mb-8 hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 group animate-pulse-glow-red">
              <div className="flex items-center mb-3">
                <Phone className="h-6 w-6 text-red-500 mr-2 group-hover:animate-bounce-subtle" />
                <h3 className="text-lg font-bold text-red-800 group-hover:text-red-900 transition-colors duration-300">
                  {content[language].urgentHelp}
                </h3>
              </div>
              <p className="text-red-700 mb-4 group-hover:text-red-800 transition-colors duration-300">
                {content[language].urgentText}
              </p>
              <a
                href="tel:2135554357"
                className="inline-block bg-red-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-red-700 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 hover:shadow-xl animate-pulse-glow"
              >
                {content[language].callNow}
              </a>
              <p className="text-sm text-red-600 mt-2 flex items-center group-hover:text-red-700 transition-colors duration-300">
                <Clock className="h-4 w-4 mr-1 group-hover:animate-spin-slow" />
                {content[language].hours}
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-6 animate-fade-in-up delay-300">
              <div className="flex items-center space-x-4">
                <div className="bg-[#282d3a] p-3 rounded-lg hover:bg-[#fcbe51] transition-all duration-300 transform hover:scale-110 hover:rotate-3 group">
                  <Phone className="h-6 w-6 text-white group-hover:text-[#282d3a] group-hover:animate-bounce-subtle transition-colors duration-300" />
                </div>
                <div className="group hover:translate-x-2 transition-transform duration-300">
                  <div className="font-semibold text-[#282d3a] group-hover:text-[#fcbe51] transition-colors duration-300">Phone</div>
                  <div className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">{content[language].contactInfo.phone}</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-[#282d3a] p-3 rounded-lg hover:bg-[#fcbe51] transition-all duration-300 transform hover:scale-110 hover:rotate-3 group">
                  <Mail className="h-6 w-6 text-white group-hover:text-[#282d3a] group-hover:animate-bounce-subtle transition-colors duration-300" />
                </div>
                <div className="group hover:translate-x-2 transition-transform duration-300">
                  <div className="font-semibold text-[#282d3a] group-hover:text-[#fcbe51] transition-colors duration-300">Email</div>
                  <div className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">{content[language].contactInfo.email}</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="bg-[#282d3a] p-3 rounded-lg hover:bg-[#fcbe51] transition-all duration-300 transform hover:scale-110 hover:rotate-3 group">
                  <MapPin className="h-6 w-6 text-white group-hover:text-[#282d3a] group-hover:animate-bounce-subtle transition-colors duration-300" />
                </div>
                <div className="group hover:translate-x-2 transition-transform duration-300">
                  <div className="font-semibold text-[#282d3a] group-hover:text-[#fcbe51] transition-colors duration-300">Office</div>
                  <div className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">{content[language].contactInfo.address}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Consultation Form */}
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 border border-gray-200 hover:border-[#fcbe51]/30 animate-fade-in-left delay-500 group">
            <h3 className="text-2xl font-bold text-[#282d3a] mb-6 group-hover:text-[#fcbe51] transition-colors duration-300">
              {content[language].consultation}
            </h3>
            
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 group-hover:text-[#282d3a] transition-colors duration-300">
                  {content[language].form.name}
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fcbe51] focus:border-transparent hover:border-[#fcbe51]/50 transition-all duration-300 transform focus:scale-105"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 group-hover:text-[#282d3a] transition-colors duration-300">
                    {content[language].form.phone}
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fcbe51] focus:border-transparent hover:border-[#fcbe51]/50 transition-all duration-300 transform focus:scale-105"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2 group-hover:text-[#282d3a] transition-colors duration-300">
                    {content[language].form.email}
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fcbe51] focus:border-transparent hover:border-[#fcbe51]/50 transition-all duration-300 transform focus:scale-105"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2 group-hover:text-[#282d3a] transition-colors duration-300">
                  {content[language].form.issue}
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fcbe51] focus:border-transparent hover:border-[#fcbe51]/50 transition-all duration-300 transform focus:scale-105"
                  placeholder={content[language].form.issuePlaceholder}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#fcbe51] text-[#282d3a] px-8 py-4 rounded-lg text-lg font-bold hover:bg-[#e6a547] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-2xl animate-pulse-glow group flex items-center justify-center space-x-2"
              >
                <Send className="h-5 w-5 group-hover:animate-bounce-subtle" />
                <span>{content[language].form.submit}</span>
              </button>
            </form>

            <p className="text-sm text-gray-600 mt-4 text-center group-hover:text-gray-700 transition-colors duration-300 animate-fade-in-up delay-700">
              {language === 'en' 
                ? 'Free consultation • No upfront fees • We only win when you win'
                : 'Consulta gratuita • Sin honorarios por adelantado • Solo ganamos cuando usted gana'
              }
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;