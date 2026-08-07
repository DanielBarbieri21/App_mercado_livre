# Mercado Livre Showcase

Aplicativo mobile de marketplace desenvolvido com React Native, Expo e TypeScript. O projeto simula uma experiência de compra moderna, com foco em descoberta de produtos, navegação fluida e interface visual inspirada em plataformas de e-commerce.

## Visão geral

Este projeto foi criado como uma vitrine funcional de frontend para demonstrar a estrutura de um app de marketplace, incluindo navegação entre telas, componentes reutilizáveis, estado local e uma identidade visual consistente.

## Funcionalidades

- Home com identidade visual de marketplace, busca e localização de entrega
- Banner de ofertas, categorias e cards de produtos com imagens remotas
- Favoritos e carrinho com feedback visual imediato
- Tela de busca com filtros por categoria, sugestões e estado vazio
- Navegação responsiva para Android, iOS e Web com Expo Router
- Tema consistente com tokens de cor e acessibilidade básica em ações interativas

## Tecnologias

- React Native 0.81
- Expo 54
- Expo Router
- TypeScript
- Expo Image
- Material Icons

## Estrutura do projeto

- app/ — telas e rotas do aplicativo
- components/ — componentes reutilizáveis
- constants/ — tokens e valores compartilhados
- hooks/ — lógica de tema e comportamento reutilizável
- assets/ — imagens e recursos visuais

## Como executar localmente

1. Instale as dependências:

```bash
npm install
```

2. Inicie o projeto:

```bash
npm start
```

3. Acesse o app por:

- Expo Go no celular
- emulador Android/iOS
- navegador Web

Atalhos disponíveis no terminal do Expo:

- `a` para Android
- `i` para iOS
- `w` para Web

## Scripts disponíveis

```bash
npm start
npm run android
npm run ios
npm run web
npm run lint
```

## Próximos passos

Esta versão funciona como uma demonstração visual e de interação. Os próximos passos incluem conectar os dados a uma API real, implementar autenticação, checkout e pedidos, além de adicionar testes e publicação por EAS.

## Autor

Daniel Barbieri  
[GitHub](https://github.com/DanielBarbieri21) · [LinkedIn](https://www.linkedin.com/in/daniel-barbieri-4990462a/)
