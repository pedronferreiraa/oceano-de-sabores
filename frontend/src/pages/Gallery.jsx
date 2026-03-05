import React, { useState } from 'react';
import { galleryImages } from '../data/mock';
import { Dialog, DialogContent } from '../components/ui/dialog';
import { X, ZoomIn } from 'lucide-react';
import { Badge } from '../components/ui/badge';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('todos');

  const categories = [
    { id: 'todos', name: 'Todos' },
    { id: 'produtos', name: 'Produtos' },
    { id: 'processo', name: 'Processo Artesanal' }
  ];

  const filteredImages = filter === 'todos'
    ? galleryImages
    : galleryImages.filter(img => img.category === filter);

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a5f7a] to-[#0d3b4d] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Galeria</h1>
            <p className="text-xl text-gray-200">
              Conheça nosso trabalho artesanal e os bastidores da nossa confeitaria
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white rounded-full shadow-lg p-1 space-x-1">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === category.id
                    ? 'bg-[#1a5f7a] text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="group relative aspect-square overflow-hidden rounded-2xl shadow-lg cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-white font-semibold text-lg mb-2">
                    {image.title}
                  </h3>
                  <Badge variant="secondary" className="bg-[#d4a747] text-white">
                    {image.category === 'produtos' ? 'Produtos' : 'Processo'}
                  </Badge>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <ZoomIn className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredImages.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600">Nenhuma imagem encontrada nesta categoria</p>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-16 bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 md:p-12 border border-gray-100">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Cada Produto é uma Obra de Arte
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Trabalhamos com dedicação e paixão em cada detalhe. Dos ingredientes selecionados
              à decoração final, tudo é feito artesanalmente para garantir a qualidade e
              o sabor que nossos clientes merecem.
            </p>
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="text-center">
                <p className="text-4xl font-bold text-[#d4a747] mb-2">100%</p>
                <p className="text-sm text-gray-600">Artesanal</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-[#d4a747] mb-2">0</p>
                <p className="text-sm text-gray-600">Conservantes</p>
              </div>
              <div className="text-center">
                <p className="text-4xl font-bold text-[#d4a747] mb-2">24h</p>
                <p className="text-sm text-gray-600">Frescor</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden">
          {selectedImage && (
            <div className="relative">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-all shadow-lg"
              >
                <X className="h-5 w-5 text-gray-700" />
              </button>
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-auto"
              />
              <div className="p-6 bg-white">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {selectedImage.title}
                </h3>
                <Badge variant="secondary" className="bg-[#d4a747] text-white">
                  {selectedImage.category === 'produtos' ? 'Produtos' : 'Processo Artesanal'}
                </Badge>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;
