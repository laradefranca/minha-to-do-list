# Minha Lista de Tarefas — React + Back4App

Projeto da atividade prática de Introdução ao React, criado com Vite e integrado ao Back4App (Parse).

## Como executar

1. Extraia o arquivo ZIP.
2. Abra a pasta `minha-lista-react` no VS Code.
3. Crie um arquivo `.env` na raiz do projeto com:

```env
VITE_APP_ID=sua_application_id
VITE_JAVASCRIPT_KEY=sua_javascript_key
```

4. Abra o terminal dentro da pasta do projeto e execute:

```bash
npm install
npm run dev
```

5. Abra no navegador o endereço mostrado no terminal (normalmente http://localhost:5173).

## Funcionalidades

- Exibe o título "Minha Lista de Tarefas".
- Permite digitar uma tarefa (botão ou tecla Enter).
- Salva a tarefa no Back4App (classe `Tarefa`).
- Carrega as tarefas salvas ao abrir a página.
- Marca/desmarca uma tarefa como concluída ao clicar nela.
- Exclui tarefas.
- Exibe as tarefas em uma lista dinâmica usando `map()`.

O estado da lista e do campo de texto é controlado pelos hooks `useState` e `useEffect`.