import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Cake, UtensilsCrossed, Wine, Filter, X } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import ProductCard from '../components/ProductCard';
import { categoryInfo } from '../data/mock';
import { fetchProducts } from '../api/products';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('categoria') || 'todos');
  const [selectedSubcategory, setSelectedSubcategory] = useState('todos');
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const categories = [
    { id: 'todos', name: 'Todos os Produtos', icon: Filter },
    { id: 'doces', name: 'Doces & Confeitaria', icon: Cake },
    { id: 'salgados', name: 'Salgados', icon: UtensilsCrossed },
    { id: 'tabuas', name: 'Tábuas de Frios', icon: Wine }
  ];

  const subcategories = {
    doces: [
      { id: 'todos', name: 'Todos' },
      { id: 'bolos_confeitados', name: 'Bolos Confeitados' },
      { id: 'docinhos_gourmet', name: 'Docinhos Gourmet' },
      { id: 'docinhos_tradicionais', name: 'Docinhos Tradicionais' },
      { id: 'tortas', name: 'Tortas' },
      { id: 'pave', name: 'Pavês' },
      { id: 'biscoitos', name: 'Biscoitos' },
      { id: 'brownies', name: 'Brownies' },
      { id: 'cookies', name: 'Cookies' }
    ],
    salgados: [
      { id: 'todos', name: 'Todos' },
      { id: 'empadao', name: 'Empadões' },
      { id: 'quiches', name: 'Quiches' },
      { id: 'salgadinhos_congelados', name: 'Salgadinhos Congelados' },
      { id: 'torta_salgada', name: 'Tortas Salgadas' }
    ],
    tabuas: [
      { id: 'todos', name: 'Todos' },
      { id: 'tabuas_frios', name: 'Tábuas de Frios' }
    ]
  };

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        const products = await fetchProducts();
        console.log("PRODUTOS API:", products);
        setAllProducts(products);
      } catch (err) {
        console.error(err);
        setError('Não foi possível carregar os produtos.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  useEffect(() => {
    filterProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, selectedSubcategory, allProducts]);

  const filterProducts = () => {
    let result = [...allProducts];

    if (selectedCategory !== 'todos') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (selectedSubcategory !== 'todos') {
      result = result.filter(p => p.subcategory === selectedSubcategory);
    }

    setFilteredProducts(result);
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setSelectedSubcategory('todos');
    if (categoryId !== 'todos') {
      setSearchParams({ categoria: categoryId });
    } else {
      setSearchParams({});
    }
  };

  const handleSubcategoryChange = (subcategoryId) => {
    setSelectedSubcategory(subcategoryId);
  };

  const clearFilters = () => {
    setSelectedCategory('todos');
    setSelectedSubcategory('todos');
    setSearchParams({});
  };

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    return category ? category.icon : Filter;
  };

  const CategoryIcon = getCategoryIcon(selectedCategory);

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a5f7a] to-[#0d3b4d] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold">Nossos Produtos</h1>
            <p className="text-xl text-gray-200">
              Explore nossa seleção completa de doces, salgados e tábuas artesanais
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-28">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Filtros</h3>
                {(selectedCategory !== 'todos' || selectedSubcategory !== 'todos') && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="text-[#1a5f7a] hover:text-[#0d3b4d]"
                  >
                    <X className="h-4 w-4 mr-1" />
                    Limpar
                  </Button>
                )}
              </div>

              {/* Category Filters */}
              <div className="space-y-2 mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Categorias</h4>
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <button
                      key={category.id}
                      onClick={() => handleCategoryChange(category.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                        selectedCategory === category.id
                          ? 'bg-[#1a5f7a] text-white shadow-md'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-sm font-medium">{category.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Subcategory Filters */}
              {selectedCategory !== 'todos' && subcategories[selectedCategory] && (
                <div className="space-y-2 pt-6 border-t border-gray-200">
                  <h4 className="text-sm font-semibold text-gray-700 mb-3">Subcategorias</h4>
                  {subcategories[selectedCategory].map((subcategory) => (
                    <button
                      key={subcategory.id}
                      onClick={() => handleSubcategoryChange(subcategory.id)}
                      className={`w-full text-left px-4 py-2 rounded-lg text-sm transition-all ${
                        selectedSubcategory === subcategory.id
                          ? 'bg-[#d4a747] text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {subcategory.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* Products Grid */}
          <main className="flex-1">
            {/* Active Filters */}
            <div className="mb-8 flex items-center space-x-3">
              <span className="text-sm text-gray-600">Exibindo:</span>
              <Badge variant="secondary" className="bg-[#1a5f7a] text-white">
                <CategoryIcon className="h-3 w-3 mr-1" />
                {categories.find(c => c.id === selectedCategory)?.name}
              </Badge>
              {selectedSubcategory !== 'todos' && (
                <Badge variant="secondary" className="bg-[#d4a747] text-white">
                  {subcategories[selectedCategory]?.find(s => s.id === selectedSubcategory)?.name}
                </Badge>
              )}
              {!loading && (
                <span className="text-sm text-gray-600">
                  ({filteredProducts.length} {filteredProducts.length === 1 ? 'produto' : 'produtos'})
                </span>
              )}
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="py-16 text-center text-gray-600">
                Carregando produtos...
              </div>
            ) : error ? (
              <div className="py-16 text-center text-red-600">
                {error}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} featured={product.featured} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-gray-400 mb-4">
                  <Filter className="h-16 w-16 mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  Nenhum produto encontrado
                </h3>
                <p className="text-gray-600 mb-6">
                  Tente ajustar os filtros ou explorar outras categorias
                </p>
                <Button
                  onClick={clearFilters}
                  className="bg-[#1a5f7a] hover:bg-[#0d3b4d] text-white"
                >
                  Ver Todos os Produtos
                </Button>
              </div>
            )}

            {/* CTA Section */}
            {filteredProducts.length > 0 && (
              <div className="mt-16 bg-gradient-to-br from-[#d4a747] to-[#c49636] rounded-2xl p-8 text-center text-white">
                <h3 className="text-2xl font-bold mb-3">
                  Não encontrou o que procura?
                </h3>
                <p className="text-white/90 mb-6">
                  Entre em contato conosco! Criamos produtos personalizados para seu evento.
                </p>
                <Link to="/contato">
                  <Button
                    size="lg"
                    className="bg-white text-[#1a5f7a] hover:bg-gray-100 shadow-lg"
                  >
                    Solicitar Produto Personalizado
                  </Button>
                </Link>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;
