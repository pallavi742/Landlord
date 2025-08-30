import React from 'react';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

interface FooterProps {
  language: 'en' | 'es';
}

const Footer: React.FC<FooterProps> = ({ language }) => {
  const content = {
    en: {
      tagline: 'Fighting for Tenants. Winning for Communities.',
      quickLinks: {
        title: 'Quick Links',
        links: [
          'Practice Areas',
          'Our Results',
          'Meet the Team',
          'Tenant Rights Blog',
          'Emergency Help'
        ]
      },
      practiceAreas: {
        title: 'Practice Areas',
        areas: [
          'Unsafe Housing',
          'Landlord Harassment',
          'Wrongful Eviction',
          'Security Deposits',
          'Discrimination',
          'Lease Violations'
        ]
      },
      contact: {
        title: 'Contact Us',
        phone: '(213) 555-HELP',
        email: 'help@brintonfirm.com',
        address: '123 Tenant Rights Blvd\nLos Angeles, CA 90012'
      },
      disclaimer: 'Attorney Advertising. This website is designed for general information only. The information presented should not be construed to be formal legal advice.',
      copyright: '© 2025 The Brinton Firm. All rights reserved.'
    },
    es: {
      tagline: 'Luchando por Inquilinos. Ganando para Comunidades.',
      quickLinks: {
        title: 'Enlaces Rápidos',
        links: [
          'Áreas de Práctica',
          'Nuestros Resultados',
          'Conoce al Equipo',
          'Blog de Derechos del Inquilino',
          'Ayuda de Emergencia'
        ]
      },
      practiceAreas: {
        title: 'Áreas de Práctica',
        areas: [
          'Vivienda Insegura',
          'Acoso del Propietario',
          'Desalojo Injusto',
          'Depósitos de Seguridad',
          'Discriminación',
          'Violaciones de Contrato'
        ]
      },
      contact: {
        title: 'Contáctenos',
        phone: '(213) 555-HELP',
        email: 'ayuda@brintonfirm.com',
        address: '123 Tenant Rights Blvd\nLos Angeles, CA 90012'
      },
      disclaimer: 'Publicidad de Abogado. Este sitio web está diseñado solo para información general. La información presentada no debe interpretarse como asesoramiento legal formal.',
      copyright: '© 2025 The Brinton Firm. Todos los derechos reservados.'
    }
  };

  return (
    <footer className="bg-[#282d3a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Firm Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold mb-4">The Brinton Firm</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              {content[language].tagline}
            </p>
            <div className="flex space-x-4">
              <div className="bg-[#fcbe51] p-2 rounded-lg">
                <Globe className="h-5 w-5 text-[#282d3a]" />
              </div>
              <div className="bg-[#fcbe51] p-2 rounded-lg">
                <Phone className="h-5 w-5 text-[#282d3a]" />
              </div>
              <div className="bg-[#fcbe51] p-2 rounded-lg">
                <Mail className="h-5 w-5 text-[#282d3a]" />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{content[language].quickLinks.title}</h4>
            <ul className="space-y-2">
              {content[language].quickLinks.links.map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-[#fcbe51] transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{content[language].practiceAreas.title}</h4>
            <ul className="space-y-2">
              {content[language].practiceAreas.areas.map((area, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-[#fcbe51] transition-colors"
                  >
                    {area}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{content[language].contact.title}</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#fcbe51]" />
                <span className="text-gray-300">{content[language].contact.phone}</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#fcbe51]" />
                <span className="text-gray-300">{content[language].contact.email}</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#fcbe51] mt-1" />
                <span className="text-gray-300 whitespace-pre-line">
                  {content[language].contact.address}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-600 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-gray-400 mb-4 md:mb-0">
              {content[language].disclaimer}
            </p>
            <p className="text-sm text-gray-400">
              {content[language].copyright}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;