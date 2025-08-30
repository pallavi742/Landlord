import React from 'react';
import { Star, Quote, Heart, CheckCircle } from 'lucide-react';

interface TestimonialsProps {
  language: 'en' | 'es';
}

const Testimonials: React.FC<TestimonialsProps> = ({ language }) => {
  const content = {
    en: {
      title: 'Our Clients Speak',
      subtitle: 'Real stories from tenants we\'ve helped fight back and win',
      testimonials: [
        {
          name: 'Maria Rodriguez',
          location: 'East LA',
          text: 'The Brinton Firm saved my family from an illegal eviction. They fought hard and got us a settlement that covered our moving costs and damages. I finally felt like someone was on our side.',
          result: 'Wrongful Eviction - $45,000 Settlement'
        },
        {
          name: 'James Chen',
          location: 'Koreatown',
          text: 'My apartment had black mold for months and the landlord ignored my complaints. The Brinton team not only got the mold fixed but secured compensation for my medical bills and pain.',
          result: 'Habitability Case - $78,000 Settlement'
        },
        {
          name: 'Sarah Williams',
          location: 'South LA',
          text: 'When my landlord tried to harass me out of my rent-controlled apartment, I thought I was powerless. The Brinton Firm showed me I had rights and helped me keep my home.',
          result: 'Harassment Case - Stayed in Home + $25,000'
        }
      ],
      viewMore: 'Read More Success Stories'
    },
    es: {
      title: 'Nuestros Clientes Hablan',
      subtitle: 'Historias reales de inquilinos a quienes hemos ayudado a luchar y ganar',
      testimonials: [
        {
          name: 'Maria Rodriguez',
          location: 'East LA',
          text: 'The Brinton Firm salvó a mi familia de un desalojo ilegal. Lucharon duro y nos consiguieron un acuerdo que cubrió nuestros costos de mudanza y daños. Finalmente sentí que alguien estaba de nuestro lado.',
          result: 'Desalojo Injusto - Acuerdo de $45,000'
        },
        {
          name: 'James Chen',
          location: 'Koreatown',
          text: 'Mi apartamento tenía moho negro durante meses y el propietario ignoró mis quejas. El equipo de Brinton no solo hizo que arreglaran el moho sino que aseguró compensación por mis facturas médicas y dolor.',
          result: 'Caso de Habitabilidad - Acuerdo de $78,000'
        },
        {
          name: 'Sarah Williams',
          location: 'South LA',
          text: 'Cuando mi propietario trató de acosarme para sacarme de mi apartamento con renta controlada, pensé que no tenía poder. The Brinton Firm me mostró que tenía derechos y me ayudó a mantener mi hogar.',
          result: 'Caso de Acoso - Se Quedó en Casa + $25,000'
        }
      ],
      viewMore: 'Leer Más Historias de Éxito'
    }
  };

  return (
    <section id='testimonials' className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-[#fcbe51]/3 via-transparent to-[#282d3a]/3 opacity-50"></div>
        <div className="absolute top-40 left-40 w-72 h-72 bg-[#fcbe51]/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-40 right-40 w-72 h-72 bg-[#282d3a]/10 rounded-full blur-3xl animate-float-delayed"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative z-10 animate-fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-[#fcbe51]/10 rounded-full px-6 py-2 mb-6 animate-glow">
            <Heart className="h-5 w-5 text-[#fcbe51] animate-pulse" />
            <span className="text-[#fcbe51] font-semibold text-sm tracking-wide uppercase">
              {language === 'en' ? 'Client Success Stories' : 'Historias de Éxito de Clientes'}
            </span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-[#282d3a] mb-6 animate-text-shimmer bg-gradient-to-r from-[#282d3a] via-[#fcbe51] to-[#282d3a] bg-clip-text text-transparent bg-300% animate-shimmer">
            {content[language].title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-up delay-300">
            {content[language].subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12 relative z-10">
          {content[language].testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 relative transform hover:-translate-y-6 hover:scale-105 border border-gray-100 hover:border-[#fcbe51]/30 group animate-fade-in-up overflow-hidden`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Hover Background Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#fcbe51]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#fcbe51] to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              <div className="relative z-10">
                <Quote className="h-8 w-8 text-[#fcbe51] mb-4 group-hover:animate-bounce-subtle group-hover:scale-110 transition-transform duration-300" />
              
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-5 w-5 text-[#fcbe51] fill-current group-hover:animate-pulse transition-all duration-300`}
                      style={{ animationDelay: `${i * 100}ms` }}
                    />
                  ))}
                </div>

                <p className="text-gray-700 leading-relaxed mb-6 italic group-hover:text-gray-800 transition-colors duration-300">
                  "{testimonial.text}"
                </p>

                <div className="border-t pt-4 group-hover:border-[#fcbe51]/30 transition-colors duration-300">
                  <div className="font-semibold text-[#282d3a] group-hover:text-[#fcbe51] transition-colors duration-300">{testimonial.name}</div>
                  <div className="text-sm text-gray-600 mb-3 group-hover:text-gray-700 transition-colors duration-300">{testimonial.location}</div>
                  <div className="text-sm font-semibold text-[#fcbe51] bg-[#fcbe51]/10 px-3 py-1 rounded-full inline-flex items-center space-x-1 group-hover:bg-[#fcbe51]/20 transition-all duration-300 group-hover:animate-pulse">
                    <CheckCircle className="h-3 w-3" />
                    <span>{testimonial.result}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center relative z-10 animate-fade-in-up delay-1000">
          <button className="bg-[#282d3a] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#1a1f2e] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 hover:shadow-xl animate-pulse-glow">
            {content[language].viewMore}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;