# Minha Lista de Tarefas — React + Back4App

Lista de tarefas feita em React (Vite) que guarda os dados no Back4App.
Ao abrir a página as tarefas são carregadas, e é possível adicionar e excluir tarefas. Ao recarregar a página, a lista continua lá.

**Site publicado:** https://minha-to-do-list-one.vercel.app

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Copie o arquivo `.env.example` para `.env` e preencha com as chaves do seu app no Back4App:

```env
VITE_APP_ID=sua_application_id
VITE_REST_KEY=sua_rest_api_key
```

3. Inicie o projeto:

```bash
npm run dev
```

4. Abra no navegador o endereço mostrado no terminal (normalmente http://localhost:5173).

## Funcionalidades

- Carrega as tarefas do Back4App ao abrir a página (GET).
- Salva uma nova tarefa ao clicar em Adicionar ou apertar Enter (POST).
- Exclui uma tarefa do Back4App e da lista (DELETE).

## Tecnologias

React, Vite e a API REST do Back4App (Parse).