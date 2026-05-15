# Shoppe Cart

> Projeto simples de carrinho de compras desenvolvido para o bootcamp **Jornada para o Futuro** da DIO.

Este projeto é uma aplicação pequena em TypeScript que simula um carrinho de compras. Ele demonstra organização de código em camadas, uso de módulos ES e construção com `esbuild`.

## 📌 Objetivo do projeto

O objetivo é criar uma implementação didática de um carrinho de compras, mostrando:

- modelo de domínio (`Cart`, `Item`, `ItemCart`)
- separação de responsabilidades com serviços e modelo
- uso de dados de exemplo em JSON
- build simples com `esbuild`
- execução em Node.js com módulos ES

## 🧩 O que este projeto faz

A aplicação permite:

- adicionar itens ao carrinho
- remover itens do carrinho
- excluir itens do carrinho
- listar itens no carrinho
- calcular valores totais por item e valor total do pedido

## 🗂️ Estrutura do projeto

```text
shoppe-cart/
├── src/
│   ├── index.ts
│   ├── model/
│   │   └── Cart.ts
│   ├── service/
│   │   └── cartService.ts
│   └── utils/
│       └── sampleItems.json
├── dist/
├── esbuild.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

### Descrição das pastas

- `src/index.ts`: ponto de entrada da aplicação.
- `src/model/Cart.ts`: encapsula a lógica do carrinho e o estado dos itens.
- `src/service/cartService.ts`: abstrai operações sobre o carrinho para o fluxo principal.
- `src/utils/sampleItems.json`: lista de produtos de exemplo com preços reais.
- `esbuild.config.mjs`: configura o build com `esbuild`.

## 🚀 Tecnologias usadas

- TypeScript
- Node.js (ES Modules)
- esbuild

## 📦 Como instalar

No diretório do projeto, execute:

```bash
npm install
```

## 🏃 Como rodar

Para construir e executar o projeto:

```bash
npm run start
```

Esse comando:

1. compila o projeto com `esbuild`
2. gera `dist/index.js`
3. executa `node dist/index.js`

## ⚙️ Scripts disponíveis

- `npm run build`: compila o código usando `esbuild`
- `npm run start`: compila e executa a aplicação

## 💡 Como o código está organizado

O projeto adota uma separação simples entre:

- `model`: regras de negócio e dados do carrinho;
- `service`: operações aplicadas ao modelo;
- `utils`: dados externos em JSON;
- `index.ts`: fluxo principal que executa os exemplos.

## 🌟 Motivo da simplicidade

Esse é um projeto intencionalmente pequeno e direto, criado para facilitar a aprendizagem durante a jornada da DIO.
É ideal para entender o básico de arquitetura de aplicações, manipulação de arrays e tipos no TypeScript.

## ✅ Resultado esperado

Ao rodar o projeto, o console deve exibir a sequência de operações:

- itens adicionados ao carrinho
- remoções parciais
- exclusão de item
- listagem do carrinho atual

## ✨ Observação

Este README foi escrito com foco em clareza e organização, para ajudar tanto no entendimento do código quanto na apresentação do projeto para revisão no bootcamp.
