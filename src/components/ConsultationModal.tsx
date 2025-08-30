import React, { useState } from 'react';
import { X, Phone, Calendar, Shield, Sparkles, Send } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'es';
}

const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose, language }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    issue: '',
    urgency: 'normal'
  });

  const content = {
    en: {
      title: 'Free Tenant Rights Consultation',
      subtitle: 'Tell us about your situation. We\'re here to help.',
      urgencyLevels: {
        emergency: 'Emergency (Eviction Notice, Lockout)',
        urgent: 'Urgent (Within 1-2 days)',
        normal: 'Standard (Within 1 week)'
      },
      form: {
        name: 'Full Name',
        phone: 'Phone Number',
        email: 'Email Address',
        issue: 'Describe Your Housing Issue',
        issuePlaceholder: 'Please describe your housing problem in detail...',
        urgency: 'How urgent is your situation?',
        submit: 'Schedule My Free Consultation'
      },
      benefits: [
        'Completely free consultation',
        'No upfront fees ever',
        'Bilingual legal support',
        'Same-day emergency response'
      ],
      callInstead: 'Prefer to call? (213) 555-HELP'
    },
    es: {
      title: 'Consulta Gratuita de Derechos del Inquilino',
      subtitle: 'Cuéntenos sobre su situación. Estamos aquí para ayudar.',
      urgencyLevels: {
        emergency: 'Emergencia (Aviso de Desalojo, Bloqueo)',
        urgent: 'Urgente (Dentro de 1-2 días)',
        normal: 'Estándar (Dentro de 1 semana)'
      },
      form: {
        name: 'Nombre Completo',
        phone: 'Número de Teléfono',
        email: 'Dirección de Email',
        issue: 'Describa Su Problema de Vivienda',
        issuePlaceholder: 'Por favor describa su problema de vivienda en detalle...',
        urgency: '¿Qué tan urgente es su situación?',
        submit: 'Programar Mi Consulta Gratuita'
      },
      benefits: [
        'Consulta completamente gratuita',
        'Sin honorarios por adelantado nunca',
        'Apoyo legal bilingüe',
        'Respuesta de emergencia el mismo día'
      ],
      callInstead: '¿Prefiere llamar? (213) 555-HELP'
    }
  };

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto animate-fade-in">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-black bg-opacity-50 animate-fade-in" onClick={onClose}></div>
        
        <div className="relative bg-white rounded-xl shadow-2xl transform transition-all sm:max-w-2xl sm:w-full animate-scale-in hover:shadow-3xl border border-gray-100">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#282d3a] to-[#1a1f2e] text-white p-6 rounded-t-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#fcbe51]/10 to-transparent animate-slide-right"></div>
            <div className="flex justify-between items-center">
              <div className="relative z-10">
                <div className="flex items-center space-x-2 mb-2">
                  <Sparkles className="h-6 w-6 text-[#fcbe51] animate-pulse" />
                  <h3 className="text-2xl font-bold animate-text-shimmer bg-gradient-to-r from-white via-[#fcbe51] to-white bg-clip-text text-transparent bg-300% animate-shimmer">{content[language].title}</h3>
                </div>
                <p className="text-gray-300 mt-1 animate-fade-in-up delay-300">{content[language].subtitle}</p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-300 hover:text-white transition-all duration-300 transform hover:scale-110 hover:rotate-90 relative z-10"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          <div className="p-8 animate-fade-in-up delay-300">
            {/* Benefits */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8 animate-stagger-in">
              {content[language].benefits.map((benefit, index) => (
                <div 
                  key={index} 
                  className={`flex items-center space-x-2 text-sm text-gray-600 hover:text-[#282d3a] transition-colors duration-300 transform hover:translate-x-2 group animate-fade-in-up`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Shield className="h-4 w-4 text-[#fcbe51] group-hover:animate-bounce-subtle" />
                  <span className="group-hover:font-semibold transition-all duration-300">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in-up delay-500">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {content[language].form.name}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fcbe51] focus:border-transparent hover:border-[#fcbe51]/50 transition-all duration-300 transform focus:scale-105"
                  required
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {content[language].form.phone}
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fcbe51] focus:border-transparent hover:border-[#fcbe51]/50 transition-all duration-300 transform focus:scale-105"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {content[language].form.email}
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fcbe51] focus:border-transparent hover:border-[#fcbe51]/50 transition-all duration-300 transform focus:scale-105"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {content[language].form.urgency}
                </label>
                <select
                  value={formData.urgency}
                  onChange={(e) => setFormData({ ...formData, urgency: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fcbe51] focus:border-transparent hover:border-[#fcbe51]/50 transition-all duration-300 transform focus:scale-105"
                >
                  {Object.entries(content[language].urgencyLevels).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {content[language].form.issue}
                </label>
                <textarea
                  rows={4}
                  value={formData.issue}
                  onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#fcbe51] focus:border-transparent hover:border-[#fcbe51]/50 transition-all duration-300 transform focus:scale-105"
                  placeholder={content[language].form.issuePlaceholder}
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#fcbe51] text-[#282d3a] px-8 py-4 rounded-lg text-lg font-bold hover:bg-[#e6a547] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-2xl animate-pulse-glow flex items-center justify-center space-x-2 group"
              >
                <Send className="h-5 w-5 group-hover:animate-bounce-subtle" />
                <span className="group-hover:animate-pulse">{content[language].form.submit}</span>
              </button>
            </form>

            {/* Call Option */}
            <div className="mt-6 text-center animate-fade-in-up delay-1000">
              <p className="text-gray-600 mb-2 hover:text-gray-800 transition-colors duration-300">{content[language].callInstead}</p>
              <a
                href="tel:2135554357"
                className="inline-flex items-center space-x-2 text-[#282d3a] font-semibold hover:text-[#fcbe51] transition-all duration-300 transform hover:scale-110 group"
              >
                <Phone className="h-4 w-4 group-hover:animate-bounce-subtle" />
                <span className="group-hover:animate-pulse">(213) 555-HELP</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationModal;