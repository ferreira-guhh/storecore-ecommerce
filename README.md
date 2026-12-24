# StoreCore

E-commerce com vitrine, carrinho e painel administrativo.

**No ar:** https://storecore-ecommerce.vercel.app (o servidor é gratuito e pode levar até 1 minuto para acordar)

![Painel administrativo do StoreCore](docs/painel.webp)

## O problema

O projeto nasceu de um site feito para a loja da minha família, que precisava mostrar os produtos e receber pedidos sem depender de alguém mexendo no código. Esta versão é uma demonstração, com marca genérica.

## O que faz

- Catálogo com busca, categorias, favoritos e carrinho salvos no navegador
- Pedido enviado pelo WhatsApp com a lista de produtos
- Painel para criar, editar, ocultar e destacar produtos e para personalizar o banner

## Como testar o painel

Clique no cadeado do rodapé e em **Acessar como Recrutador**. Esse acesso vê tudo, mas o servidor não salva alterações.

## Tecnologias

React, Vite e Tailwind CSS no front-end. A API usa Node.js, Express e PostgreSQL e fica em um repositório separado.

## Como rodar

```bash
npm install
npm run dev
```

Por padrão o site usa a API publicada. Para usar outra, crie um `.env.local` com `VITE_API_URL=http://localhost:3001`.
