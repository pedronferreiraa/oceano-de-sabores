import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Clock, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent } from '../components/ui/card';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const location = useLocation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: location.state?.product || '',
    message: ''
  });

  const eventTypes = [
    'Casamento',
    'Aniversário',
    'Evento Corporativo',
    'Confraternização',
    'Chá de Bebê',
    'Noivado',
    'Formatura',
    'Outro'
  ];

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Localização',
      content: 'Niterói, RJ',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: 'whatsapp',
      title: 'Telefone',
      content: '(21) 96727-1489',
      link: 'https://wa.me/5521967271489',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: 'contato@oceanodesabores.com.br',
      link: 'mailto:contato@oceanodesabores.com.br',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Instagram,
      title: 'Instagram',
      content: '@umoceanodesabores',
      link: 'https://instagram.com/umoceanodesabores',
      color: 'from-pink-500 to-rose-500'
    }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value) => {
    setFormData(prev => ({ ...prev, eventType: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: 'Orçamento enviado com sucesso!',
        description: 'Entraremos em contato em breve. Obrigado!',
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        eventType: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a5f7a] to-[#0d3b4d] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Entre em Contato</h1>
            <p className="text-xl text-gray-200">
              Estamos prontos para tornar seu evento inesquecível
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Informações de Contato
              </h2>
              
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon === 'whatsapp' ? null : info.icon;
                  const CardWrapper = info.link ? 'a' : 'div';
                  const cardProps = info.link
                    ? { href: info.link, target: '_blank', rel: 'noopener noreferrer' }
                    : {};

                  return (
                    <CardWrapper
                      key={index}
                      {...cardProps}
                      className={info.link ? 'block' : ''}
                    >
                      <Card className={`border-0 shadow-lg ${info.link ? 'hover:shadow-xl cursor-pointer' : ''} transition-all duration-300 group`}>
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                              {info.icon === 'whatsapp' ? (
                                <img 
                                  src="https://customer-assets.emergentagent.com/job_sabores-premium-2/artifacts/z3c10okw_%C3%ADcone%20wpp.png"
                                  alt="WhatsApp"
                                  className="h-6 w-6"
                                  style={{ filter: 'brightness(0) saturate(100%) invert(100%)' }}
                                />
                              ) : (
                                <Icon className="h-6 w-6 text-white" />
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="text-sm text-gray-600 mb-1">{info.title}</p>
                              <p className="text-gray-900 font-medium">{info.content}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </CardWrapper>
                  );
                })}
              </div>
            </div>

            {/* Hours */}
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-600 mb-2">Horário de Atendimento</p>
                    <div className="space-y-1 text-sm text-gray-900">
                      <p className="font-medium">Seg - Dom: 09h às 18h</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/5521967271489"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 cursor-pointer transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center text-white">
                  <img 
                    src="https://customer-assets.emergentagent.com/job_sabores-premium-2/artifacts/z3c10okw_%C3%ADcone%20wpp.png"
                    alt="WhatsApp"
                    className="h-8 w-8 mx-auto mb-3"
                    style={{ filter: 'brightness(0) saturate(100%) invert(100%)' }}
                  />
                  <h3 className="font-bold text-lg mb-2">Preferência por WhatsApp?</h3>
                  <p className="text-sm text-white/90">
                    Clique aqui para conversar diretamente conosco
                  </p>
                </CardContent>
              </Card>
            </a>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-2xl">
              <CardContent className="p-8">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Solicite seu Orçamento
                  </h2>
                  <p className="text-gray-600">
                    Preencha o formulário e entraremos em contato em até 24 horas
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-gray-700">
                        Nome Completo *
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Seu nome"
                        required
                        className="border-gray-300 focus:border-[#1a5f7a] focus:ring-[#1a5f7a]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-700">
                        E-mail *
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="seu@email.com"
                        required
                        className="border-gray-300 focus:border-[#1a5f7a] focus:ring-[#1a5f7a]"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-gray-700">
                        Telefone/WhatsApp *
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(21) 98765-4321"
                        required
                        className="border-gray-300 focus:border-[#1a5f7a] focus:ring-[#1a5f7a]"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="eventType" className="text-gray-700">
                        Tipo de Evento
                      </Label>
                      <Select value={formData.eventType} onValueChange={handleSelectChange}>
                        <SelectTrigger className="border-gray-300 focus:border-[#1a5f7a] focus:ring-[#1a5f7a]">
                          <SelectValue placeholder="Selecione o tipo" />
                        </SelectTrigger>
                        <SelectContent>
                          {eventTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-gray-700">
                      Mensagem *
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Conte-nos sobre seu evento, quantas pessoas, data desejada e quais produtos você tem interesse..."
                      rows={6}
                      required
                      className="border-gray-300 focus:border-[#1a5f7a] focus:ring-[#1a5f7a] resize-none"
                    />
                  </div>

                  <div className="pt-4">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#d4a747] hover:bg-[#c49636] text-white py-6 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5 mr-2" />
                          Enviar Solicitação
                        </>
                      )}
                    </Button>
                  </div>

                  <p className="text-sm text-gray-600 text-center">
                    Ao enviar, você concorda com nossa política de privacidade
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-12 border border-gray-100">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <CheckCircle2 className="h-16 w-16 text-[#d4a747] mx-auto" />
            <h3 className="text-2xl font-bold text-gray-900">
              Por que nos escolher?
            </h3>
            <div className="grid md:grid-cols-3 gap-8 pt-4">
              <div>
                <p className="font-semibold text-gray-900 mb-2">Resposta Rápida</p>
                <p className="text-sm text-gray-600">
                  Retornamos seu contato em até 24 horas
                </p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-2">Orçamento Gratuito</p>
                <p className="text-sm text-gray-600">
                  Sem compromisso, sem taxas ocultas
                </p>
              </div>
              <div>
                <p className="font-semibold text-gray-900 mb-2">Produtos Personalizados</p>
                <p className="text-sm text-gray-600">
                  Criamos sob medida para seu evento
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
