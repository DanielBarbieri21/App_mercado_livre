# 🛒 E-COMMERCE MERCADO LIVRE - React Native

App e-commerce completo estilo Mercado Livre, desenvolvido em React Native com Expo e backend NestJS.

## 🎨 Design

- **Tema:** Preto (#0D0D0D) + Amarelo (#FFD400)
- **Estilo:** Moderno, escuro, com destaque amarelo
- **UX:** Inspirado no Mercado Livre

## 🚀 Tecnologias

### Frontend
- React Native + Expo
- TypeScript
- Expo Router (navegação)
- TanStack Query (cache/API)
- Zustand (estado global)
- Axios (HTTP client)

### Backend
- NestJS
- Prisma ORM
- PostgreSQL
- JWT Authentication
- Swagger (documentação)

## 📁 Estrutura do Projeto

```
EComerce/
├── app/                    # Telas (Expo Router)
│   ├── (tabs)/            # Tabs principais
│   ├── product/           # Detalhes do produto
│   └── checkout/          # Checkout
├── src/
│   ├── components/        # Componentes reutilizáveis
│   ├── services/          # Serviços de API
│   ├── store/             # Estado global (Zustand)
│   ├── types/             # TypeScript types
│   └── utils/             # Utilitários
├── backend/               # Backend NestJS
│   ├── src/
│   │   ├── auth/          # Autenticação
│   │   ├── products/      # Produtos
│   │   ├── orders/        # Pedidos
│   │   └── ...
│   └── prisma/            # Schema do banco
└── constants/             # Constantes (tema, etc)
```

## 🛠️ Instalação

### Frontend

```bash
# Instalar dependências
npm install

# Iniciar app
npm start
```

### Backend

```bash
cd backend

# Instalar dependências
npm install

# Configurar .env (copiar de .env.example)
cp .env.example .env

# Configurar DATABASE_URL no .env
# DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce"

# Executar migrations
npm run prisma:migrate

# Gerar Prisma Client
npm run prisma:generate

# Iniciar servidor
npm run start:dev
```

## 📱 Funcionalidades

### ✅ Implementado
- [x] Autenticação (JWT)
- [x] Listagem de produtos
- [x] Detalhes do produto
- [x] Carrinho de compras
- [x] Checkout básico
- [x] Tema preto + amarelo
- [x] Componentes UI reutilizáveis
- [x] Backend completo (NestJS)
- [x] Modelagem do banco (Prisma)

### 🚧 Em Desenvolvimento
- [ ] Telas de autenticação completas
- [ ] Integração real com API
- [ ] Seed de dados de teste
- [ ] Pagamentos reais
- [ ] Notificações push

### 📋 Planejado
- [ ] Chat com vendedor
- [ ] Avaliações completas
- [ ] Cupons de desconto
- [ ] Wishlist
- [ ] Painel do vendedor
- [ ] Dashboard de vendas

## 🗄️ Banco de Dados

O schema Prisma está em `backend/prisma/schema.prisma`.

Principais entidades:
- User (usuários)
- Seller (vendedores)
- Product (produtos)
- Category (categorias)
- Order (pedidos)
- Payment (pagamentos)
- Review (avaliações)
- Address (endereços)

## 🔐 Segurança

- JWT + Refresh Token
- Bcrypt para senhas
- Validação de dados (class-validator)
- CORS configurado
- Guards para rotas protegidas

## 📚 Documentação

- **Arquitetura:** Ver `ARCHITECTURE.md`
- **Checklist:** Ver `CHECKLIST.md`
- **API Docs:** http://localhost:3000/api/docs (Swagger)

## 🧪 Testes

```bash
# Backend
cd backend
npm test

# Frontend
npm test
```

## 🚀 Deploy

### Frontend
```bash
# Build Android
eas build --platform android

# Build iOS
eas build --platform ios
```

### Backend
```bash
# Docker
docker-compose up

# Ou deploy em Railway/Render/AWS
```

## 📝 Scripts Úteis

### Frontend
- `npm start` - Iniciar Expo
- `npm run android` - Rodar no Android
- `npm run ios` - Rodar no iOS
- `npm run lint` - Linter

### Backend
- `npm run start:dev` - Desenvolvimento
- `npm run build` - Build
- `npm run prisma:migrate` - Migrations
- `npm run prisma:studio` - Prisma Studio
- `npm run prisma:seed` - Seed de dados

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request


---

🛠️ **Software desenvolvido por Daniel Barbieri**  
Engenheiro de Software | Full Stack Developer  

Código construído com foco em eficiência, organização, escalabilidade e boas práticas de desenvolvimento.

🌐 GitHub: https://github.com/DanielBarbieri21  
💼 LinkedIn: https://www.linkedin.com/in/daniel-barbieri-4990462a/

---


Desenvolvido como projeto completo de e-commerce estilo Mercado Livre.

---

**Status:** 🚧 Em desenvolvimento ativo
**Versão:** 1.0.0
