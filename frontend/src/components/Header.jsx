import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, Phone, Instagram } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Início', path: '/' },
    { name: 'Produtos', path: '/produtos' },
    { name: 'Galeria', path: '/galeria' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Contato', path: '/contato' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-gradient-to-b from-white/5 via-white/2 to-transparent'
      }`}
      style={!isScrolled ? { height: '140px' } : {}}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <img
              src="https://customer-assets.emergentagent.com/job_sabores-premium-2/artifacts/81jda67r_Logo%20circular%20oceano%20de%20sabores%20%28sem%20fundo%29"
              alt="Oceano de Sabores"
              className="h-14 w-14 transition-transform duration-300 group-hover:scale-110"
            />
            <div className="hidden md:block">
              <h1 className="text-xl font-bold text-[#1a5f7a] leading-tight">
                Oceano <span className="whitespace-nowrap">de Sabores</span>
              </h1>
              <p className="text-xs text-gray-600">Confeitaria Artesanal</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(item.path)
                    ? 'text-[#1a5f7a] bg-[#1a5f7a]/10'
                    : 'text-gray-700 hover:text-[#1a5f7a] hover:bg-gray-100'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <a
              href="https://wa.me/5521967271489"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-700 hover:text-[#1a5f7a] transition-colors"
            >
              {/* WhatsApp Icon - Real logo style with phone in circle */}
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M8.5 14.5c1.5 2 3.5 3.5 5.5 3.5s3.5-1 4.5-2.5" />
                <path d="M9 9.5c.5-.5 1.5-1 2.5-1s2 .5 2.5 1" />
                <path d="M14.5 9.5l3-3" />
                <path d="M9.5 14.5l-3 3" />
              </svg>
              <span className="text-sm font-medium">(21) 96727-1489</span>
            </a>
            <Link to="/contato">
              <Button className="bg-[#d4a747] hover:bg-[#c49636] text-white shadow-md">
                <ShoppingBag className="h-4 w-4 mr-2" />
                Fazer Pedido
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-[#1a5f7a] transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-200 bg-white/95 backdrop-blur-md">
            {/* Fixed Top Links - Início and Contato */}
            <nav className="flex justify-center space-x-4 mb-4 pb-4 border-b border-gray-200">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive('/')
                    ? 'text-[#1a5f7a] bg-[#1a5f7a]/10'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Início
              </Link>
              <Link
                to="/contato"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
                  isActive('/contato')
                    ? 'text-[#1a5f7a] bg-[#1a5f7a]/10'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                Contato
              </Link>
            </nav>

            {/* All Menu Options */}
            <nav className="flex flex-col space-y-2 px-4">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive(item.path)
                      ? 'text-[#1a5f7a] bg-[#1a5f7a]/10'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="px-4 pt-4 border-t border-gray-200 space-y-3 mt-4">
              <a
                href="https://wa.me/5521967271489"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 px-4 py-2 text-gray-700 hover:text-[#1a5f7a]"
              >
                {/* WhatsApp Icon - Real logo style with phone in circle */}
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8.5 14.5c1.5 2 3.5 3.5 5.5 3.5s3.5-1 4.5-2.5" />
                  <path d="M9 9.5c.5-.5 1.5-1 2.5-1s2 .5 2.5 1" />
                  <path d="M14.5 9.5l3-3" />
                  <path d="M9.5 14.5l-3 3" />
                </svg>
                <span className="text-sm font-medium">(21) 96727-1489</span>
              </a>
              <a
                href="https://instagram.com/umoceanodesabores"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 px-4 py-2 text-gray-700 hover:text-[#1a5f7a]"
              >
                <Instagram className="h-4 w-4" />
                <span className="text-sm font-medium">@umoceanodesabores</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
