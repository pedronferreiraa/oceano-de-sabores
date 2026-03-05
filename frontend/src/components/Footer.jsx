import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-[#0d3b4d] to-[#1a5f7a] text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src="https://customer-assets.emergentagent.com/job_sabores-premium-2/artifacts/81jda67r_Logo%20circular%20oceano%20de%20sabores%20%28sem%20fundo%29"
                alt="Oceano de Sabores"
                className="h-12 w-12"
              />
              <div>
                <h3 className="text-lg font-bold">Oceano <span className="whitespace-nowrap">de Sabores</span></h3>
                <p className="text-sm text-gray-300">Confeitaria Artesanal</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Trazendo o melhor da confeitaria artesanal para sua mesa.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://instagram.com/umoceanodesabores"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4a747] flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/5521967271489"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4a747] flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <img 
                  src="https://customer-assets.emergentagent.com/job_sabores-premium-2/artifacts/z3c10okw_%C3%ADcone%20wpp.png"
                  alt="WhatsApp"
                  className="h-5 w-5"
                  style={{ filter: 'brightness(0) saturate(100%) invert(100%)' }}
                />
              </a>
              <a
                href="mailto:contato@oceanodesabores.com.br"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4a747] flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#d4a747]">Links Rápidos</h4>
            <ul className="space-y-2">
              {[
                { name: 'Início', path: '/' },
                { name: 'Produtos', path: '/produtos' },
                { name: 'Galeria', path: '/galeria' },
                { name: 'Sobre', path: '/sobre' },
                { name: 'Contato', path: '/contato' }
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-gray-300 hover:text-[#d4a747] transition-colors duration-200 inline-block hover:translate-x-1 transform"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#d4a747]">Nossos Produtos</h4>
            <ul className="space-y-2">
              {[
                'Bolos Confeitados',
                'Docinhos Gourmet',
                'Tortas Especiais',
                'Salgados Congelados',
                'Tábuas de Frios'
              ].map((item) => (
                <li key={item}>
                  <span className="text-sm text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-[#d4a747]">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#d4a747] flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-300">Niterói, RJ</span>
              </li>
              <li className="flex items-start space-x-3">
                <img 
                  src="https://customer-assets.emergentagent.com/job_sabores-premium-2/artifacts/z3c10okw_%C3%ADcone%20wpp.png"
                  alt="WhatsApp"
                  className="h-5 w-5 flex-shrink-0 mt-0.5"
                  style={{ filter: 'brightness(0) saturate(100%) invert(72%) sepia(78%) saturate(376%) hue-rotate(359deg) brightness(91%) contrast(88%)' }}
                />
                <a
                  href="https://wa.me/5521967271489"
                  className="text-sm text-gray-300 hover:text-[#d4a747] transition-colors"
                >
                  (21) 96727-1489
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-[#d4a747] flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:contato@oceanodesabores.com.br"
                  className="text-sm text-gray-300 hover:text-[#d4a747] transition-colors break-all"
                >
                  contato@oceanodesabores.com.br
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-[#d4a747] flex-shrink-0 mt-0.5" />
                <div className="text-sm text-gray-300">
                  <p>Seg-Dom: 09h-18h</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-300 text-center md:text-left">
              © {currentYear} Oceano de Sabores. Todos os direitos reservados.
            </p>
            <div className="flex items-center space-x-6 text-sm text-gray-300">
              <a href="#" className="hover:text-[#d4a747] transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-[#d4a747] transition-colors">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
