import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Pencil } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Switch } from '../components/ui/switch';
import { Card, CardContent } from '../components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../api/products';

const emptyForm = {
  id: null,
  name: '',
  category: 'doces',
  subcategory: '',
  description: '',
  price: '',
  image: '',
  featured: false,
  unit: '',
};

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const isEditing = !!form.id;

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      console.error(err);
      setError('Não foi possível carregar os produtos.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      name: form.name,
      category: form.category,
      subcategory: form.subcategory,
      description: form.description,
      price: parseFloat(form.price || '0'),
      image: form.image,
      featured: form.featured,
      unit: form.unit,
    };

    try {
      if (isEditing) {
        await updateProduct(form.id, payload);
      } else {
        await createProduct(payload);
      }
      setForm(emptyForm);
      await loadProducts();
    } catch (err) {
      console.error(err);
      setError('Erro ao salvar o produto.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (product) => {
    setForm({
      id: product.id,
      name: product.name,
      category: product.category,
      subcategory: product.subcategory,
      description: product.description,
      price: String(product.price),
      image: product.image || '',
      featured: !!product.featured,
      unit: product.unit,
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este produto?')) return;
    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (err) {
      console.error(err);
      setError('Erro ao excluir o produto.');
    }
  };

  const handleCancelEdit = () => {
    setForm(emptyForm);
  };

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Painel Admin - Produtos
          </h1>
          <p className="text-gray-600 mt-2">
            Gerencie os produtos exibidos no site: crie, edite e remova itens.
          </p>
        </div>

        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-2">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          <Card className="lg:col-span-1">
            <CardContent className="p-6 space-y-4">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {isEditing ? 'Editar Produto' : 'Novo Produto'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nome
                  </label>
                  <Input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Ex: Torta de Limão Siciliano"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Categoria
                    </label>
                    <select
                      name="category"
                      value={form.category}
                      onChange={handleChange}
                      className="w-full border rounded-md px-3 py-2 text-sm"
                    >
                      <option value="doces">Doces</option>
                      <option value="salgados">Salgados</option>
                      <option value="tabuas">Tábuas</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Subcategoria
                    </label>
                    <Input
                      name="subcategory"
                      value={form.subcategory}
                      onChange={handleChange}
                      placeholder="Ex: tortas, bolos_confeitados"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Descrição
                  </label>
                  <Textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Descrição detalhada do produto"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Preço (R$)
                    </label>
                    <Input
                      name="price"
                      type="number"
                      step="0.01"
                      value={form.price}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Unidade
                    </label>
                    <Input
                      name="unit"
                      value={form.unit}
                      onChange={handleChange}
                      placeholder="Ex: unidade, kg, fatia"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    URL da Imagem
                  </label>
                  <Input
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="https://..."
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="featured"
                      checked={form.featured}
                      onCheckedChange={(checked) =>
                        setForm((prev) => ({ ...prev, featured: checked }))
                      }
                    />
                    <label
                      htmlFor="featured"
                      className="text-sm font-medium text-gray-700"
                    >
                      Produto em destaque
                    </label>
                  </div>
                </div>

                <div className="flex items-center space-x-3 pt-2">
                  <Button
                    type="submit"
                    disabled={saving}
                    className="bg-[#1a5f7a] hover:bg-[#0d3b4d] text-white"
                  >
                    {isEditing ? (
                      <>
                        <Pencil className="h-4 w-4 mr-2" />
                        Salvar Alterações
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Adicionar Produto
                      </>
                    )}
                  </Button>
                  {isEditing && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleCancelEdit}
                    >
                      Cancelar
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Lista de Produtos
                </h2>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={loadProducts}
                  disabled={loading}
                >
                  Recarregar
                </Button>
              </div>

              {loading ? (
                <p className="text-gray-600">Carregando produtos...</p>
              ) : products.length === 0 ? (
                <p className="text-gray-600">
                  Nenhum produto cadastrado ainda. Use o formulário ao lado para
                  adicionar o primeiro.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead>Categoria</TableHead>
                        <TableHead>Preço</TableHead>
                        <TableHead>Destaque</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {products.map((product) => (
                        <TableRow key={product.id}>
                          <TableCell className="font-medium">
                            {product.name}
                          </TableCell>
                          <TableCell>
                            {product.category} / {product.subcategory}
                          </TableCell>
                          <TableCell>
                            {new Intl.NumberFormat('pt-BR', {
                              style: 'currency',
                              currency: 'BRL',
                            }).format(product.price)}
                          </TableCell>
                          <TableCell>
                            {product.featured ? 'Sim' : 'Não'}
                          </TableCell>
                          <TableCell className="text-right space-x-2">
                            <Button
                              size="icon"
                              variant="outline"
                              onClick={() => handleEdit(product)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              size="icon"
                              variant="destructive"
                              onClick={() => handleDelete(product.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Admin;

