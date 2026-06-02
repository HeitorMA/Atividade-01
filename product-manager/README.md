# Gerenciador de Produtos

Aplicação React + Vite com estado global via Redux Toolkit, conteinerizada com Docker.

## Stack

- **React 18** + **Vite 6** — frontend moderno e rápido
- **Redux Toolkit** + **React Redux** — gerenciamento de estado global
- **Docker** + **docker-compose** — ambiente de teste isolado

## Estrutura

```
product-manager/
├── src/
│   ├── store/
│   │   ├── store.js           # Configuração da store Redux
│   │   └── productsSlice.js   # Slice: estado do formulário + lista de produtos
│   ├── components/
│   │   ├── ProductForm.jsx    # Formulário conectado ao Redux
│   │   ├── ProductForm.css
│   │   ├── ProductTable.jsx   # Tabela lendo da store Redux
│   │   └── ProductTable.css
│   ├── App.jsx                # Composição principal
│   ├── App.css
│   ├── index.css              # Variáveis globais e reset
│   └── main.jsx               # Entry point com <Provider>
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── vite.config.js
└── package.json
```

## Execução local

```bash
npm install
npm run dev
# Acesse: http://localhost:5173
```

## Execução com Docker (ambiente de teste)

```bash
# Build e subir o container
docker-compose up --build

# Acesse: http://localhost:5173
```

O diretório do projeto é montado em `/app` no container via bind mount.
Alterações no código são refletidas automaticamente (hot reload do Vite).

## Fluxo Redux

1. `productsSlice` define o estado inicial com `form` e `lista`
2. Actions: `atualizarCampo`, `adicionarProduto`, `limparFormulario`
3. `ProductForm` despacha ações a cada alteração de campo
4. Ao enviar, despacha `adicionarProduto` + `limparFormulario`
5. `ProductTable` lê `state.products.lista` diretamente da store

## Campos do produto

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | text | Identificador / SKU |
| nome | text | Nome do produto |
| categoria | text | Categoria |
| unidade | text | Unidade (UN, CX, KG...) |
| peso | number | Peso em kg |
| largura | number | Largura em cm |
| altura | number | Altura em cm |
| profundidade | number | Profundidade em cm |
| volume | number | Volume em m³ |
| tipoRecipiente | text | Tipo de recipiente |
| precoUnitario | number | Preço unitário em R$ |
