import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const ProductCard = ({ product, featured = false }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price);
  };

  return (
    <Card
      className={`group overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 ${
        featured ? 'ring-2 ring-[#d4a747]' : ''
      }`}
    >
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {featured && (
          <Badge className="absolute top-3 left-3 bg-[#d4a747] text-white border-0">
            <Star className="h-3 w-3 mr-1 fill-current" />
            Destaque
          </Badge>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <Link to="/contato" state={{ product: product.name }}>
            <Button className="w-full bg-white text-[#1a5f7a] hover:bg-[#d4a747] hover:text-white">
              <ShoppingBag className="h-4 w-4 mr-2" />
              Encomendar
            </Button>
          </Link>
        </div>
      </div>

      <CardContent className="p-4 space-y-2">
        <h3 className="font-semibold text-lg text-[#d4a747] leading-tight group-hover:text-[#c49636] transition-colors">
          {product.name}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="px-4 pb-4 pt-0 flex items-center justify-between">
        <div>
          <p className="text-2xl font-bold text-[#1a5f7a]">
            {formatPrice(product.price)}
          </p>
          <p className="text-xs text-gray-500">por {product.unit}</p>
        </div>
        <Link to="/contato" state={{ product: product.name }}>
          <Button
            variant="outline"
            size="sm"
            className="border-[#1a5f7a] text-[#1a5f7a] hover:bg-[#1a5f7a] hover:text-white"
          >
            Solicitar
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
