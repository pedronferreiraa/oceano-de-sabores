import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cake, UtensilsCrossed, Wine, Star, ChevronRight, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import ProductCard from '../components/ProductCard';
import { testimonials, companyInfo } from '../data/mock';
import { fetchProducts } from '../api/products';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const all = await fetchProducts();

        const doces = all.filter((p) => p.category === 'doces' && p.featured).slice(0, 2);
        const salgados = all.filter((p) => p.category === 'salgados' && p.featured).slice(0, 1);
        const tabuas = all.filter((p) => p.category === 'tabuas' && p.featured).slice(0, 1);

        setFeaturedProducts([...doces, ...salgados, ...tabuas]);
      } catch (err) {
        console.error('Erro ao carregar produtos em destaque', err);
        setFeaturedProducts([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);


  const categories = [
  {
    title: 'Doces & Confeitaria',
    description: 'Bolos confeitados, tortas e docinhos artesanais',
    icon: Cake,
    image: 'https://images.unsplash.com/photo-1632681382835-87ad6c0bf9bb',
    link: '/produtos?categoria=doces',
    color: 'from-pink-50 to-rose-50'
  },
  {
    title: 'Salgados & Congelados',
    description: 'Quiches, empadões e salgadinhos para festas',
    icon: UtensilsCrossed,
    image: 'https://images.unsplash.com/photo-1760304396110-8dc2b644fd05',
    link: '/produtos?categoria=salgados',
    color: 'from-amber-50 to-orange-50'
  },
  {
    title: 'Tábuas de Frios',
    description: 'Harmonizações especiais com queijos e frios',
    icon: Wine,
    image: 'https://images.unsplash.com/photo-1678572823447-45fc146df43c',
    link: '/produtos?categoria=tabuas',
    color: 'from-emerald-50 to-teal-50'
  }];


  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1678572823447-45fc146df43c"
            alt="Hero"
            className="w-full h-full object-cover" />

          <div className="absolute inset-0 bg-gradient-to-br from-[#1a5f7a]/90 via-[#1a5f7a]/80 to-[#0d3b4d]/90" />
          
          {/* Decorative Elements */}
          <div className="absolute top-20 right-20 w-72 h-72 bg-[#d4a747]/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#d4a747]/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-6">
              <Sparkles className="h-4 w-4 text-[#d4a747]" />
              <span className="text-sm text-white font-medium">Um oceano de sabores</span>
            </div>

            {/* Seashell Icon - Using uploaded golden seashell image */}
            <div className="relative mb-6">
              <img
                src="https://customer-assets.emergentagent.com/job_sabores-premium-2/artifacts/jh91smul_concha%20fundo%20transparente.png"
                alt="Concha decorativa"
                className="w-55 h-52 mx-auto !rounded-none" />

            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Bem-vindo ao
              <span className="block text-[#d4a747] mt-2">Oceano <span className="whitespace-nowrap">de Sabores</span></span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto leading-relaxed">
              Onde a tradição encontra a sofisticação. Doces artesanais, salgados gourmet e tábuas de frios que transformam momentos em memórias deliciosas.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link to="/produtos">
                <Button
                  size="lg"
                  className="bg-[#d4a747] hover:bg-[#c49636] text-white px-8 py-6 text-lg shadow-2xl hover:shadow-[#d4a747]/50 transition-all duration-300 hover:scale-105">

                  Explorar Produtos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/contato">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-[#1a5f7a] px-8 py-6 text-lg transition-all duration-300 hover:scale-105">

                  Fazer Orçamento
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-8 pt-12 max-w-2xl mx-auto">
              <div className="text-center">
                <p className="text-4xl font-bold text-[#d4a747]">100%</p>
                <p className="text-sm text-gray-300 mt-1">Artesanal</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-[#d4a747]">+1000</p>
                <p className="text-sm text-gray-300 mt-1">Produtos Entregues</p>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronRight className="h-6 w-6 text-white rotate-90" />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Nossas Especialidades
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Do doce ao salgado, cada produto é uma experiência única
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <Link key={index} to={category.link}>
                  <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                      <div className="absolute top-4 left-4">
                        <div className="w-12 h-12 rounded-full bg-[#d4a747] flex items-center justify-center shadow-lg">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6 bg-gradient-to-br from-[#1a5f7a] to-[#0d3b4d]">
                      <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-[#d4a747] transition-colors">
                        {category.title}
                      </h3>
                      <p className="text-gray-200 mb-4">{category.description}</p>
                      <div className="flex items-center text-[#d4a747] font-semibold group-hover:translate-x-2 transition-transform">
                        Ver produtos
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>);

            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-[#d4a747]/10 px-4 py-2 rounded-full mb-4">
              <Star className="h-4 w-4 text-[#d4a747] fill-current" />
              <span className="text-sm text-[#1a5f7a] font-semibold">Produtos em Destaque</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Os Favoritos dos Clientes
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Seleção especial dos produtos mais amados
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loading ? (
              <p className="col-span-full text-center text-gray-600">
                Carregando produtos em destaque...
              </p>
            ) : featuredProducts.length === 0 ? (
              <p className="col-span-full text-center text-gray-600">
                Nenhum produto em destaque disponível no momento.
              </p>
            ) : (
              featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} featured />
              ))
            )}
          </div>

          <div className="text-center mt-12">
            <Link to="/produtos">
              <Button
                size="lg"
                className="bg-[#1a5f7a] hover:bg-[#0d3b4d] text-white px-8">

                Ver Todos os Produtos
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-[#1a5f7a] to-[#0d3b4d] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#d4a747] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#d4a747] rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              O Que Nossos Clientes Dizem
            </h2>
            <p className="text-xl text-gray-200">
              Histórias reais de momentos especiais
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial) =>
            <Card key={testimonial.id} className="bg-white/10 backdrop-blur-md border-white/20 text-white">
                <CardContent className="p-6 space-y-4">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) =>
                  <Star
                    key={i}
                    className="h-4 w-4 text-[#d4a747] fill-current" />

                  )}
                  </div>
                  <p className="text-sm leading-relaxed text-gray-100">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p className="font-semibold text-[#d4a747]">{testimonial.name}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#d4a747] to-[#c49636] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              Pronto Para Tornar Seu Evento Inesquecível?
            </h2>
            <p className="text-xl text-white/90">
              Entre em contato e faça seu orçamento personalizado sem compromisso
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contato">
                <Button
                  size="lg"
                  className="bg-white text-[#1a5f7a] hover:bg-gray-100 px-8 py-6 text-lg shadow-2xl hover:scale-105 transition-all">

                  Solicitar Orçamento
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <a href="https://wa.me/5521967271489" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#1a5f7a] px-8 py-6 text-lg transition-all hover:scale-105">

                  WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>);

};

export default Home;