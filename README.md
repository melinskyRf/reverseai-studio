# ReverseAI Studio

Protótipo de área de trabalho para visualização de código e assistência por chat.

## Como explorar

Acesse `/ai-assistant` para explorar a árvore de arquivos e o painel de mensagens. A apresentação inclui uma prévia do grafo de fluxo.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/pages/AIAssistant.tsx`](src/pages/AIAssistant.tsx)
- [Dependências e comandos](package.json)

A interface usa exemplos de demonstração. Os componentes visuais permitem revisar a disposição dos painéis sem executar arquivos.

## Validação e publicação

Use `npm test` para rodar a suíte local. Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.
