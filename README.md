# Binance Watcher

Projeto React para acompanhar preços em tempo real de criptomoedas utilizando a API da Binance.

## Funcionalidades

- Visualização em tempo real dos preços das principais criptomoedas
- Interface moderna com Tailwind CSS
- Testes automatizados com Jest
- Configuração pronta para desenvolvimento com Vite

## Instalação

```sh
npm install
```

## Uso

Para iniciar o projeto em modo de desenvolvimento:

```sh
npm run dev
```

## Testes

Para rodar os testes automatizados:

```sh
npm test
```

## Estrutura do Projeto

```
src/
  components/    # Componentes React reutilizáveis
  context/       # Contextos de estado global
  types/         # Tipagens TypeScript
  App.tsx        # Componente principal
  main.tsx       # Ponto de entrada da aplicação
  index.css      # Estilos globais
```

## Configurações

- [Vite](vite.config.ts) para bundling
- [Tailwind CSS](tailwind.config.js) para estilos
- [Jest](jest.config.js) para testes

## Licença

MIT