import React from 'react';
import { Award, Sparkles, Heart, Clock, Users, Target } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { companyInfo } from '../data/mock';

const About = () => {
  const values = [
    {
      icon: Award,
      title: 'Qualidade Artesanal',
      description: 'Cada produto é feito à mão com ingredientes premium selecionados. Sem conservantes, sem atalhos.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Sparkles,
      title: 'Receitas Exclusivas',
      description: 'Combinamos tradição familiar e inovação gourmet em cada receita desenvolvida com carinho.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Heart,
      title: 'Atendimento Personalizado',
      description: 'Criamos produtos sob medida para tornar seu evento inesquecível. Seu sonho, nossa missão.',
      color: 'from-rose-500 to-red-500'
    }
  ];

  const timeline = [
    {
      year: '2014',
      title: 'Início da Jornada',
      description: 'Tudo começou com receitas de família e o sonho de compartilhar sabores únicos.'
    },
    {
      year: '2017',
      title: 'Expansão do Portfólio',
      description: 'Adicionamos salgados gourmet e tábuas de frios às nossas especialidades.'
    },
    {
      year: '2020',
      title: 'Crescimento Digital',
      description: 'Expandimos para o digital, alcançando clientes em todo o Rio de Janeiro.'
    },
    {
      year: '2025',
      title: 'Oceano de Sabores',
      description: 'Consolidados como referência em confeitaria artesanal e produtos gourmet.'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a5f7a] to-[#0d3b4d] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Nossa História</h1>
            <p className="text-xl text-gray-200">
              Mais de uma década dedicada à arte da confeitaria artesanal
            </p>
          </div>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <img
                  src="https://images.unsplash.com/photo-1649675602947-81a41c1ba4af"
                  alt="Processo Artesanal"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                  Tradição e Paixão em Cada Criação
                </h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    O <strong className="text-[#1a5f7a]">Oceano de Sabores</strong> nasceu do amor pela
                    confeitaria artesanal e do desejo de levar momentos especiais para a mesa das famílias
                    cariocas.
                  </p>
                  <p>
                    Há mais de 10 anos, trabalhamos com dedicação em cada receita, selecionando os melhores
                    ingredientes e preservando técnicas tradicionais que fazem toda a diferença no sabor e na
                    apresentação dos nossos produtos.
                  </p>
                  <p>
                    Do simples ao sofisticado, cada doce, salgado ou tábua de frios é preparado com o mesmo
                    cuidado e atenção aos detalhes, como se fosse para nossa própria família.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossos Valores
            </h2>
            <p className="text-xl text-gray-600">
              O que nos torna únicos e especiais
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                  <CardContent className="p-8 text-center space-y-4">
                    <div className="inline-flex">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nossa Trajetória
            </h2>
            <p className="text-xl text-gray-600">
              Anos de crescimento e dedicação
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#1a5f7a] to-[#d4a747]" />

              {/* Timeline Items */}
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <div
                    key={index}
                    className={`relative flex items-center ${
                      index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                  >
                    {/* Content Card */}
                    <div className="flex-1">
                      <Card
                        className={`border-0 shadow-lg hover:shadow-xl transition-all duration-300 ${
                          index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'
                        }`}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1a5f7a] to-[#d4a747] flex items-center justify-center">
                                <span className="text-white font-bold text-sm">
                                  {item.year}
                                </span>
                              </div>
                            </div>
                            <div className="flex-1">
                              <h3 className="text-xl font-bold text-gray-900 mb-2">
                                {item.title}
                              </h3>
                              <p className="text-gray-600">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Center Dot */}
                    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
                      <div className="w-4 h-4 rounded-full bg-[#d4a747] border-4 border-white shadow-lg" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-[#1a5f7a] to-[#0d3b4d] text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <Clock className="h-12 w-12 text-[#d4a747] mx-auto mb-4" />
              <p className="text-4xl font-bold mb-2">10+</p>
              <p className="text-gray-300">Anos de Tradição</p>
            </div>
            <div className="text-center">
              <Users className="h-12 w-12 text-[#d4a747] mx-auto mb-4" />
              <p className="text-4xl font-bold mb-2">500+</p>
              <p className="text-gray-300">Clientes Felizes</p>
            </div>
            <div className="text-center">
              <Award className="h-12 w-12 text-[#d4a747] mx-auto mb-4" />
              <p className="text-4xl font-bold mb-2">100%</p>
              <p className="text-gray-300">Artesanal</p>
            </div>
            <div className="text-center">
              <Target className="h-12 w-12 text-[#d4a747] mx-auto mb-4" />
              <p className="text-4xl font-bold mb-2">1000+</p>
              <p className="text-gray-300">Eventos Realizados</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Faça Parte da Nossa História
            </h2>
            <p className="text-xl text-gray-600">
              Venha conhecer nossos produtos e descubra por que somos referência em confeitaria artesanal
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href="/produtos"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#1a5f7a] hover:bg-[#0d3b4d] text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Ver Produtos
              </a>
              <a
                href="/contato"
                className="inline-flex items-center justify-center px-8 py-4 bg-[#d4a747] hover:bg-[#c49636] text-white rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
              >
                Entrar em Contato
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
