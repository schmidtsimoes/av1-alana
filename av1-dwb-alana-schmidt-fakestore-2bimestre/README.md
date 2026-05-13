# 🛍️ Fake Store - Projeto AV1

## 📋 Descrição do Projeto

Aplicação web dinâmica e responsiva que consome dados da **Fake Store API** e exibe produtos em um catálogo interativo com filtros avançados, busca em tempo real e design moderno.

**Tema:** E-commerce - Fake Store  
**Nível:** Atividade AV1 - Desenvolvimento de Websites (DWB) - 2º Bimestre

---

## 🎯 Objetivo

Desenvolver uma aplicação web funcional que demonstre:
- Consumo de dados via API REST
- Manipulação dinâmica do DOM com JavaScript moderno
- Filtros e busca em tempo real
- Design responsivo e profissional
- Boas práticas de desenvolvimento web
- Organização e limpeza de código

---

## 🛠️ Tecnologias Utilizadas

### Front-end
- **HTML5** - Estrutura semântica e acessível
- **CSS3** - Estilos customizados com animações suaves
- **Bootstrap 5** - Grid system e componentes responsivos
- **JavaScript ES6+** - Lógica e manipulação do DOM
  - `fetch` para requisições HTTP
  - `async/await` para operações assíncronas
  - `try/catch` para tratamento de erros
- **Bootstrap Icons** - Ícones profissionais

### API
- **Fake Store API** - https://fakestoreapi.com/products

---

## 📊 API Utilizada

### Endpoint Principal
```
GET https://fakestoreapi.com/products
```

### Estrutura de Resposta
```json
[
  {
    "id": 1,
    "title": "Produto",
    "price": 10.99,
    "description": "Descrição do produto",
    "category": "electronics",
    "image": "https://...",
    "rating": {
      "rate": 4.5,
      "count": 100
    }
  }
]
```

### Categorias Disponíveis
- `electronics` - Eletrônicos
- `jewelery` - Joias
- `men's clothing` - Roupas Masculinas
- `women's clothing` - Roupas Femininas

---

## 📂 Estrutura de Pastas

```
av1-dwb-alana-schmidt-fakestore-2bimestre/
│
├── index.html                 # Página principal
├── README.md                  # Documentação do projeto
│
├── css/
│   └── style.css             # Estilos customizados
│
└── js/
    └── script.js             # Lógica JavaScript
```

### Descrição dos Arquivos

| Arquivo | Função |
|---------|--------|
| `index.html` | Estrutura HTML com navbar, hero, filtros, cards e footer |
| `css/style.css` | Estilos, animações e responsividade |
| `js/script.js` | Lógica de fetch, filtros e renderização |
| `README.md` | Documentação do projeto |

---

## ✨ Funcionalidades Implementadas

### 1. **Navegação e Layout**
- Navbar responsiva com logo e menu
- Hero section com Call-to-Action
- Footer com informações do projeto
- Layout limpo e profissional

### 2. **Sistema de Busca**
- Campo de busca por nome do produto
- Busca também na descrição
- Busca em tempo real (sem delay)
- Sem diferenciar maiúsculas/minúsculas

### 3. **Sistema de Filtros**
- Filtro por categoria (4 categorias)
- Dropdown com todas as categorias da API
- Combinação de busca + categoria
- Botão resetar todos os filtros

### 4. **Renderização Dinâmica de Cards**
- Consumo da API com 20+ produtos
- Cards responsivos (4-3-2-1 colunas)
- Informações: nome, imagem, preço, categoria, descrição
- Rating com estrelas (5 níveis)
- Número de avaliações
- Botão "Ver Produto" com modal de detalhes

### 5. **Carregamento e Feedback**
- Spinner de carregamento durante fetch
- Mensagens de erro amigáveis
- Mensagem quando nenhum resultado encontrado
- Try/catch para tratamento de exceções
- Console logging para debug

### 6. **Design Responsivo**
- Mobile-first approach
- Breakpoints Bootstrap (xs, sm, md, lg)
- Adaptação completa de todos os elementos
- Testes em múltiplos tamanhos de tela

### 7. **Animações e Interatividade**
- Transições suaves (0.3s)
- Hover effect nos cards (elevação e sombra)
- Animação de entrada dos cards
- Slider de imagem ao hover
- Animação do loading spinner

### 8. **Performance e Otimização**
- Lazy loading de imagens
- Eventos delegados eficientemente
- Minização de reflows
- Cache de DOM elements

---

## 🎨 Design Visual

### Paleta de Cores
- **Azul Primário:** `#007BFF` - Elemento destaque
- **Azul Secundário:** `#0056B3` - Variação
- **Azul Claro:** `#E7F1FF` - Backgrounds suaves
- **Laranja:** `#FFA500` - Acentos
- **Cinza Escuro:** `#1F2937` - Background footer
- **Branco:** `#FFFFFF` - Fundo principal

### Elementos de Design
- Gradientes lineares em navbar e footer
- Cards com sombra e elevação ao hover
- BorderRadius arredondado (8-12px)
- Icons Bootstrap Icons em badges e botões
- Transições CSS suaves

### Animações
- `slideDown` - Elementos descendo
- `slideUp` - Elementos subindo
- `fadeIn` - Desvanecimento
- `float` - Flutuação de fundo
- `spin` - Rotação do spinner

---

## 🚀 Como Executar

### Pré-requisitos
- Um navegador web moderno (Chrome, Firefox, Safari, Edge)
- Conexão com internet (para consumir a API)

### Opção 1: Abrir diretamente
```bash
# Simplesmente abra o arquivo index.html em um navegador
# File > Open File > index.html
```

### Opção 2: Usar um servidor HTTP local (Recomendado)
```bash
# Com Python 3
python -m http.server 8000

# Com Python 2
python -m SimpleHTTPServer 8000

# Com Node.js (http-server)
npx http-server

# Com Live Server (VS Code)
# Instale a extensão e clique em "Go Live"
```

Depois acesse: `http://localhost:8000`

---

## 💻 Detalhes Técnicos

### Fetch com Async/Await

O projeto utiliza a função `async function carregarProdutos()` para consumir a API:

```javascript
async function carregarProdutos() {
    try {
        const resposta = await fetch('https://fakestoreapi.com/products');
        
        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }
        
        const dados = await resposta.json();
        todosProdutos = dados;
        
        renderizarCards();
    } catch (erro) {
        console.error('Erro:', erro);
        mostrarErro(erro.message);
    }
}
```

### Manipulação do DOM

O JavaScript renderiza os cards dinamicamente:

```javascript
function renderizarCards() {
    cardsContainer.innerHTML = '';
    
    produtosFiltrados.forEach((produto, index) => {
        const card = criarCardProduto(produto);
        cardsContainer.appendChild(card);
    });
}
```

### Filtros em Tempo Real

Os filtros são aplicados quando o usuário digita ou seleciona:

```javascript
function aplicarFiltros() {
    const texto = searchInput.value.toLowerCase();
    const categoria = filterCategory.value;
    
    produtosFiltrados = todosProdutos.filter(p => 
        p.title.toLowerCase().includes(texto) &&
        (categoria === '' || p.category === categoria)
    );
    
    renderizarCards();
}
```

---

## 🌍 Consumo da API - Passo a Passo

1. **Inicialização**: Quando a página carrega, o `DOMContentLoaded` dispara
2. **Requisição**: `fetch()` faz uma requisição GET para a API
3. **Aguardar**: `await` aguarda a resposta
4. **Conversão**: `.json()` converte a resposta em objeto JavaScript
5. **Armazenamento**: Dados salvos em `todosProdutos`
6. **Renderização**: `renderizarCards()` cria os HTML dos cards
7. **Interatividade**: Filtros aplicados aos dados já carregados

### Fluxo Completo
```
DOMContentLoaded
    ↓
carregarProdutos()
    ↓
fetch(API) → [await] → resposta.json()
    ↓
todosProdutos = dados
    ↓
renderizarCards()
    ↓
Event Listeners adicionados
    ↓
Usuário interage (busca/filtro)
    ↓
aplicarFiltros() → renderizarCards()
```

---

## 📱 Responsividade

### Breakpoints Implementados
- **Móvel (< 480px):** 1 coluna de cards
- **Tablet Pequeno (480px - 576px):** 2 colunas
- **Tablet (576px - 768px):** 2-3 colunas
- **Desktop Pequeno (768px - 992px):** 3 colunas
- **Desktop Grande (> 992px):** 4 colunas

### Elementos Responsivos
- Navbar colapsa em mobile
- Grid de cards se adapta
- Filtros empilham em mobile
- Imagens redimensionam proporcionalmente
- Tipografia escala com viewport

---

## 🐛 Tratamento de Erros

### Cenários Cobertos
1. **Falha na API:** Mensagem genérica amigável
2. **Status HTTP inválido:** Validação com `resposta.ok`
3. **JSON inválido:** Try/catch captura erro
4. **Sem resultados:** Exibe mensagem "Nenhum produto encontrado"
5. **Sem conexão:** Erro de rede capturado

### Console Logging
Múltiplos `console.log()` para debug:
```javascript
console.log('📥 Iniciando requisição para a API...');
console.log(`✅ ${todosProdutos.length} produtos carregados!`);
console.log('🔍 Aplicando filtros:', { busca, categoria });
```

---

## 📝 Comentários no Código

### JSDoc no JavaScript
Todas as funções possuem comentários JSDoc:
```javascript
/**
 * Carrega os produtos da Fake Store API
 * Utiliza fetch com async/await
 * @returns {Promise<void>}
 */
async function carregarProdutos() { ... }
```

### Comentários CSS
Variáveis, animações e media queries bem documentadas

### Comentários HTML
Seções bem demarcadas com comentários

---

## ✅ Requisitos Atendidos

- ✅ Utilizar HTML5
- ✅ Utilizar CSS separado
- ✅ Utilizar JavaScript separado
- ✅ Utilizar Bootstrap 5
- ✅ Utilizar fetch com async/await
- ✅ Manipular JSON
- ✅ Exibir dados dinamicamente no DOM
- ✅ Criar feedback visual de carregamento
- ✅ Tratar erros de requisição
- ✅ Código organizado e comentado
- ✅ Interface moderna e responsiva
- ✅ Navbar simples
- ✅ Footer simples
- ✅ Cards com todas as informações
- ✅ Barra de pesquisa
- ✅ Filtro por categoria
- ✅ Animações suaves
- ✅ Bootstrap Icons
- ✅ Apenas HTML, CSS e JavaScript puro
- ✅ Sem frameworks (React, Vue, Angular)
- ✅ Sem bibliotecas externas (apenas Bootstrap)
- ✅ Código simples e fácil de entender

---

## 🎓 Conceitos Aprendidos

Este projeto demonstra:
- Requisições HTTP com fetch
- Async/await e promises
- Tratamento de erros em JavaScript
- Manipulação eficiente do DOM
- Filtros e buscas em tempo real
- Design responsivo mobile-first
- Animações CSS3 suaves
- Bootstrap grid system
- Boas práticas de código
- Organização de projetos web

---

## 📄 Estrutura do Projeto

```
av1-dwb-alana-schmidt-fakestore-2bimestre/
├── index.html          (400+ linhas)
├── css/
│   └── style.css       (600+ linhas)
├── js/
│   └── script.js       (500+ linhas)
└── README.md           (este arquivo)

Total: ~1600+ linhas de código
```

---

## 🎯 Diferenciais

- ✨ Design premium com gradientes
- ✨ Animações fluidas e responsivas
- ✨ Filtros combinados e inteligentes
- ✨ Rating com estrelas
- ✨ Conversão de preço (USD → BRL)
- ✨ Lazy loading de imagens
- ✨ Console logging detalhado
- ✨ Código bem documentado
- ✨ Interface profissional

---

## 🔧 Troubleshooting

### Problema: Produtos não carregam
**Solução:** Verifique se tem conexão com internet e se a API está disponível

### Problema: Estilos não carregam
**Solução:** Use um servidor HTTP local (não abra direto como arquivo)

### Problema: Filtros não funcionam
**Solução:** Abra o DevTools (F12) e verifique o console para erros

---

## 📧 Informações do Projeto

**Desenvolvido por:** Alana Schmidt  
**Data:** Maio de 2026  
**Matéria:** Desenvolvimento de Websites (DWB)  
**Semestre:** 2º Bimestre  
**Atividade:** AV1

---

## 🏆 Conclusão

Este projeto apresenta uma aplicação web completa, funcional e profissional que integra:
- Consumo de dados reais via API
- Manipulação dinâmica do DOM
- Filtros inteligentes e busca
- Design moderno e responsivo
- Boas práticas de desenvolvimento

A aplicação está pronta para apresentação em sala e atende todos os requisitos da atividade AV1!

---

**Status:** ✅ Completo e Funcional  
**Versão:** 1.0  
**Data de Criação:** Maio 2026

🎉 Projeto finalizado com sucesso!
