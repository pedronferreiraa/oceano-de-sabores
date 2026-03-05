# PRD - Oceano de Sabores

## Visão Geral do Projeto
Site de apresentação de produtos artesanais para a confeitaria "Oceano de Sabores", especializada em doces, salgados e tábuas de frios no Rio de Janeiro.

---

## Problema Original
Criar um site de apresentação profissional para a marca "Oceano de Sabores" baseado em referências como cookies.com, delicious.com.br e mrsfields.com, com cores suaves condizentes com a identidade visual da marca (azul petróleo e dourado).

---

## Personas de Usuário

### 1. Cliente Final (B2C)
- **Perfil:** Pessoas físicas procurando produtos para eventos especiais (casamentos, aniversários, confraternizações)
- **Necessidades:** 
  - Visualizar produtos de forma atrativa
  - Entender preços e opções
  - Facilidade para fazer orçamentos
  - Contato direto via WhatsApp

### 2. Administrador
- **Perfil:** Proprietário/gestores da Oceano de Sabores
- **Necessidades:**
  - Gerenciar produtos (adicionar, editar, remover)
  - Atualizar preços e descrições
  - Gerenciar categorias
  - Receber solicitações de orçamento

---

## Requisitos Funcionais

### ✅ Implementado (Fase 1 - Frontend)

#### Home Page
- [x] Hero section com identidade visual da marca
- [x] Apresentação das 3 categorias principais (Doces, Salgados, Tábuas)
- [x] Seção de produtos em destaque
- [x] Depoimentos de clientes
- [x] CTA para orçamento e WhatsApp
- [x] Trust indicators (10+ anos, 500+ clientes, 100% artesanal)

#### Página de Produtos
- [x] Filtros por categoria (Doces, Salgados, Tábuas)
- [x] Filtros por subcategoria
- [x] Grid responsivo de produtos
- [x] Cards com imagem, nome, descrição, preço
- [x] Badges para produtos em destaque
- [x] Botão de solicitar orçamento
- [x] Estado vazio quando não há produtos

#### Galeria
- [x] Grid de imagens dos produtos e processo artesanal
- [x] Filtros (Todos, Produtos, Processo Artesanal)
- [x] Modal de visualização ampliada
- [x] Seção informativa sobre qualidade artesanal

#### Sobre
- [x] História da marca
- [x] Valores da empresa
- [x] Timeline/trajetória (2014-2025)
- [x] Estatísticas (anos, clientes, eventos)
- [x] CTAs para produtos e contato

#### Contato
- [x] Formulário de orçamento (nome, email, telefone, tipo de evento, mensagem)
- [x] Cards informativos (localização, telefone, email, Instagram, horários)
- [x] CTA para WhatsApp
- [x] Validação de formulário
- [x] Toast de confirmação

#### Componentes Gerais
- [x] Header fixo com navegação
- [x] Logo da marca integrada
- [x] Footer completo com informações
- [x] Sistema de rotas (React Router)
- [x] Design responsivo mobile-first
- [x] Animações e transições suaves

---

## Arquitetura Técnica

### Frontend (Implementado)
- **Framework:** React 19
- **Roteamento:** React Router v7
- **Estilização:** Tailwind CSS + Shadcn/UI
- **Componentes:** Shadcn/UI (cards, buttons, forms, dialogs)
- **Ícones:** Lucide React
- **Notificações:** Sonner (toasts)

### Estrutura de Arquivos Frontend
```
/app/frontend/src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   └── ui/ (Shadcn components)
├── pages/
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── Gallery.jsx
│   ├── About.jsx
│   └── Contact.jsx
├── data/
│   └── mock.js (produtos e conteúdo)
├── hooks/
│   └── use-toast.js
├── App.js
└── index.css
```

### Paleta de Cores
- **Primary:** `#1a5f7a` (Azul petróleo/teal profundo)
- **Secondary:** `#d4a747` (Dourado/mostarda)
- **Dark:** `#0d3b4d` (Azul mais escuro)
- **Accent:** `#f4f1ea` (Creme/off-white)

---

## Catálogo de Produtos (Mock Data)

### Categorias e Subcategorias

#### 1. Doces & Confeitaria (12 produtos)
- Bolos Confeitados
- Docinhos Gourmet
- Docinhos Tradicionais
- Tortas (Limão, Maracujá, Banoffee, Ninho com Nutella, Ninho com Morango)
- Pavês
- Biscoitos Amanteigados
- Brownies
- Mini Cookies

#### 2. Salgados (7 produtos)
- Empadões
- Quiches (Lorraine, Alho-poró)
- Salgadinhos Congelados (Mix Festa, Premium)
- Tortas Salgadas (Palmito, Frango com Catupiry)

#### 3. Tábuas de Frios (4 produtos)
- Tábua Clássica
- Tábua Premium
- Tábua Queijos e Vinhos
- Tábua Vegetariana Gourmet

---

## Próximas Fases

### Fase 2 - Backend & Painel Admin (Pendente)

#### Backend API (FastAPI + MongoDB)
- [ ] Sistema de autenticação JWT
- [ ] CRUD de produtos
  - GET /api/products (listar todos)
  - GET /api/products/:id (buscar por ID)
  - POST /api/products (criar - admin)
  - PUT /api/products/:id (atualizar - admin)
  - DELETE /api/products/:id (remover - admin)
- [ ] CRUD de categorias
- [ ] Sistema de upload de imagens
- [ ] Endpoint de contato/orçamento
  - POST /api/contact (enviar solicitação)
  - GET /api/contact (listar solicitações - admin)

#### Painel Administrativo
- [ ] Login/autenticação
- [ ] Dashboard com estatísticas
- [ ] Gerenciamento de produtos
  - Listar produtos
  - Adicionar novo produto
  - Editar produto existente
  - Remover produto
  - Upload de imagens
- [ ] Gerenciamento de categorias
- [ ] Visualização de solicitações de orçamento

#### Modelos de Dados

**Product Model:**
```python
{
  _id: ObjectId,
  name: string,
  category: string,
  subcategory: string,
  description: string,
  price: number,
  image: string,
  featured: boolean,
  unit: string,
  createdAt: datetime,
  updatedAt: datetime
}
```

**Contact Model:**
```python
{
  _id: ObjectId,
  name: string,
  email: string,
  phone: string,
  eventType: string,
  message: string,
  status: string (pending, contacted, completed),
  createdAt: datetime
}
```

---

## Informações de Contato
- **Instagram:** @ummardedoces
- **Telefone:** (21) 98765-4321
- **Email:** contato@oceanodesabores.com.br
- **Localização:** Rio de Janeiro, RJ
- **Horário:** Seg-Sex 8h-18h | Sáb 9h-14h

---

## Status Atual
**Data:** Dezembro 2025  
**Fase:** 1 - Frontend Completo ✅  
**Próximo Passo:** Desenvolvimento do Backend + Painel Admin

---

## Backlog Priorizado

### P0 (Alta Prioridade)
- [ ] Backend API com autenticação
- [ ] CRUD de produtos
- [ ] Painel administrativo básico
- [ ] Sistema de upload de imagens

### P1 (Média Prioridade)
- [ ] Integração com email para notificações
- [ ] Dashboard com métricas
- [ ] Sistema de busca de produtos
- [ ] Filtros avançados

### P2 (Baixa Prioridade)
- [ ] Sistema de avaliações/reviews
- [ ] Blog/receitas
- [ ] Newsletter
- [ ] Integração com redes sociais
- [ ] Analytics e rastreamento
- [ ] SEO otimização

---

## Notas de Desenvolvimento

### Decisões de Design
1. Cores suaves baseadas na logo (azul petróleo + dourado)
2. Foco em imagens de alta qualidade dos produtos
3. Design clean e elegante, inspirado em confeitarias premium
4. Navegação intuitiva com categorias bem definidas
5. CTAs estratégicos para WhatsApp e orçamentos

### Tecnologias Escolhidas
- React: Componentização e reusabilidade
- Tailwind: Rapidez no desenvolvimento e consistência
- Shadcn/UI: Componentes acessíveis e customizáveis
- MongoDB: Flexibilidade para schema de produtos

### Melhorias Futuras Sugeridas
1. Sistema de carrinho de compras (e-commerce completo)
2. Integração com pagamento online
3. Sistema de agendamento de pedidos
4. Programa de fidelidade
5. App mobile (React Native)
