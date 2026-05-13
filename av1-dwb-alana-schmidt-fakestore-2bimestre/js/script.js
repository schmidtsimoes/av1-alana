/* ========================================
   FAKE STORE - JAVASCRIPT
   ======================================== */

// ===== VARIÁVEIS GLOBAIS =====
let todosProdutos = [];
let produtosFiltrados = [];

// ===== DOM ELEMENTS =====
const cardsContainer = document.getElementById('cardsContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const noResults = document.getElementById('noResults');
const searchInput = document.getElementById('searchInput');
const filterCategory = document.getElementById('filterCategory');
const resetFilters = document.getElementById('resetFilters');
const clearSearchBtn = document.getElementById('clearSearchBtn');

// ===== URL DA API =====
const API_URL = 'https://fakestoreapi.com/products';

// ===== INICIALIZAÇÃO =====
/**
 * Inicializa a aplicação
 * Executa ao carregar a página
 */
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🛍️ Aplicação Fake Store iniciada');
    await carregarProdutos();
    adicionarEventListeners();
});

// ===== FUNÇÃO PRINCIPAL: CARREGAR PRODUTOS =====
/**
 * Carrega os produtos da Fake Store API
 * Utiliza fetch com async/await
 * Trata erros de conexão
 */
async function carregarProdutos() {
    try {
        // Mostrar loading
        mostrarLoading(true);
        ocultarErro();
        
        console.log('📥 Iniciando requisição para a API...');
        console.log(`🔗 URL: ${API_URL}`);
        
        // Fazer requisição GET para a API
        const resposta = await fetch(API_URL);
        
        // Verificar se a resposta foi bem-sucedida
        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status} - ${resposta.statusText}`);
        }
        
        // Converter resposta para JSON
        const dados = await resposta.json();
        
        // Validar se os dados são um array
        if (!Array.isArray(dados)) {
            throw new Error('Formato de dados inválido: esperado um array');
        }
        
        // Armazenar os dados globalmente
        todosProdutos = dados;
        produtosFiltrados = [...todosProdutos];
        
        console.log(`✅ ${todosProdutos.length} produtos carregados com sucesso!`);
        console.log('📊 Categorias encontradas:', [...new Set(todosProdutos.map(p => p.category))]);
        
        // Renderizar os produtos
        renderizarCards();
        
        // Ocultar loading
        mostrarLoading(false);
        
    } catch (erro) {
        console.error('❌ Erro ao carregar produtos:', erro);
        mostrarErro(erro.message || 'Erro desconhecido ao carregar produtos. Tente novamente mais tarde.');
        mostrarLoading(false);
    }
}

// ===== RENDERIZAR CARDS =====
/**
 * Renderiza os cards dos produtos no DOM
 * Cria HTML dinamicamente para cada produto
 */
function renderizarCards() {
    // Limpar container anterior
    cardsContainer.innerHTML = '';
    
    // Verificar se existem produtos filtrados
    if (produtosFiltrados.length === 0) {
        noResults.style.display = 'block';
        cardsContainer.style.display = 'none';
        return;
    }
    
    noResults.style.display = 'none';
    cardsContainer.style.display = 'grid';
    
    // Criar um card para cada produto
    produtosFiltrados.forEach((produto, index) => {
        const card = criarCardProduto(produto);
        
        // Adicionar coluna com o card
        const coluna = document.createElement('div');
        coluna.className = 'col-12 col-sm-6 col-md-4 col-lg-3';
        coluna.style.animation = `slideUp 0.5s ease-out ${index * 0.05}s both`;
        coluna.appendChild(card);
        
        cardsContainer.appendChild(coluna);
    });
    
    console.log(`🎨 ${produtosFiltrados.length} cards renderizados`);
}

// ===== CRIAR CARD INDIVIDUAL =====
/**
 * Cria o elemento HTML para um card de produto
 * @param {Object} produto - Dados do produto
 * @returns {Element} - Elemento card criado
 */
function criarCardProduto(produto) {
    const card = document.createElement('div');
    card.className = 'card card-product';
    
    // Extrair dados do produto
    const { title, image, price, category, description, rating } = produto;
    
    // Traduzir categoria
    const categoryLabel = traduzirCategoria(category);
    
    // Gerar estrelas de rating
    const stars = gerarEstrelas(rating?.rate || 0);
    
    // Construir HTML do card
    card.innerHTML = `
        <!-- Imagem -->
        <img src="${image}" class="card-img-top" alt="${title}" loading="lazy">
        
        <!-- Conteúdo do Card -->
        <div class="card-body">
            <!-- Categoria Badge -->
            <span class="badge-category">
                ${categoryLabel}
            </span>
            
            <!-- Título -->
            <h5 class="card-title">${title}</h5>
            
            <!-- Descrição -->
            <p class="card-text">${resumirDescricao(description, 100)}</p>
            
            <!-- Preço e Rating -->
            <div class="card-price-info">
                <div class="card-price">
                    R$ ${(price * 5).toFixed(2)}
                </div>
                <div class="card-rating">
                    ${stars}
                    <span class="ms-2">${rating?.rate || 'N/A'} (${rating?.count || 0} avaliações)</span>
                </div>
            </div>
            
            <!-- Botão Ver Produto -->
            <button class="btn-view-product" onclick="alert('Produto: ${title.replace(/'/g, "\\'")}\\n\\nPreço: R$ ${(price * 5).toFixed(2)}\\n\\nCategoria: ${categoryLabel}\\n\\n${resumirDescricao(description, 150).replace(/'/g, "\\'")}')">
                <i class="bi bi-eye"></i> Ver Produto
            </button>
        </div>
    `;
    
    return card;
}

// ===== TRADUZIR CATEGORIA =====
/**
 * Traduz o nome da categoria para português
 * @param {string} category - Categoria em inglês
 * @returns {string} - Categoria traduzida
 */
function traduzirCategoria(category) {
    const categorias = {
        'electronics': 'Eletrônicos',
        'jewelery': 'Joias',
        "men's clothing": 'Roupas Masculinas',
        "women's clothing": 'Roupas Femininas'
    };
    return categorias[category] || category;
}

// ===== GERAR ESTRELAS =====
/**
 * Gera HTML com estrelas de rating
 * @param {number} rating - Rating do produto (0-5)
 * @returns {string} - HTML das estrelas
 */
function gerarEstrelas(rating) {
    let stars = '';
    const ratingArredondado = Math.round(rating);
    
    for (let i = 1; i <= 5; i++) {
        if (i <= ratingArredondado) {
            stars += '<i class="bi bi-star-fill" style="color: #FFB800;"></i>';
        } else {
            stars += '<i class="bi bi-star" style="color: #FFB800;"></i>';
        }
    }
    
    return stars;
}

// ===== RESUMIR DESCRIÇÃO =====
/**
 * Reduz o tamanho da descrição com ellipsis
 * @param {string} texto - Texto original
 * @param {number} limite - Limite de caracteres
 * @returns {string} - Texto resumido
 */
function resumirDescricao(texto, limite) {
    if (texto.length > limite) {
        return texto.substring(0, limite) + '...';
    }
    return texto;
}

// ===== ADICIONAR EVENT LISTENERS =====
/**
 * Adiciona listeners para os elementos de filtro e busca
 */
function adicionarEventListeners() {
    // Evento de busca por nome
    searchInput.addEventListener('input', aplicarFiltros);
    
    // Evento de filtro por categoria
    filterCategory.addEventListener('change', aplicarFiltros);
    
    // Evento de reset de filtros
    resetFilters.addEventListener('click', resetarFiltros);
    
    // Evento de limpar busca (no-results)
    clearSearchBtn.addEventListener('click', resetarFiltros);
    
    console.log('🎧 Event listeners adicionados com sucesso');
}

// ===== APLICAR FILTROS =====
/**
 * Aplica os filtros de busca e seleção de categoria
 * Realiza filtragem em tempo real
 */
function aplicarFiltros() {
    const textoBusca = searchInput.value.toLowerCase().trim();
    const categoriaSelecionada = filterCategory.value;
    
    console.log('🔍 Aplicando filtros:', {
        busca: textoBusca,
        categoria: categoriaSelecionada
    });
    
    // Filtrar os produtos baseado nos critérios
    produtosFiltrados = todosProdutos.filter(produto => {
        // Filtro por nome/título
        const tituloMatches = produto.title.toLowerCase().includes(textoBusca);
        const descricaoMatches = produto.description.toLowerCase().includes(textoBusca);
        const searchMatches = tituloMatches || descricaoMatches;
        
        // Filtro por categoria
        const categoryMatches = categoriaSelecionada === '' || produto.category === categoriaSelecionada;
        
        // Retornar true apenas se ambos os filtros forem verdadeiros
        return searchMatches && categoryMatches;
    });
    
    console.log(`📊 ${produtosFiltrados.length} produtos encontrados`);
    
    // Renderizar cards com os dados filtrados
    renderizarCards();
}

// ===== RESETAR FILTROS =====
/**
 * Limpa todos os filtros e volta a exibir todos os produtos
 */
function resetarFiltros() {
    console.log('🔄 Resetando filtros...');
    
    // Limpar valores dos inputs
    searchInput.value = '';
    filterCategory.value = '';
    
    // Restaurar todos os produtos
    produtosFiltrados = [...todosProdutos];
    
    // Renderizar todos os cards
    renderizarCards();
    
    // Fazer scroll até o topo dos produtos
    const produtosSection = document.getElementById('produtos');
    produtosSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== MOSTRAR LOADING =====
/**
 * Exibe ou oculta o spinner de carregamento
 * @param {boolean} mostrar - true para mostrar, false para ocultar
 */
function mostrarLoading(mostrar) {
    if (mostrar) {
        loadingSpinner.style.display = 'block';
        cardsContainer.style.display = 'none';
        noResults.style.display = 'none';
    } else {
        loadingSpinner.style.display = 'none';
    }
}

// ===== MOSTRAR ERRO =====
/**
 * Exibe mensagem de erro na tela
 * @param {string} mensagem - Mensagem de erro a exibir
 */
function mostrarErro(mensagem) {
    errorText.textContent = mensagem;
    errorMessage.style.display = 'block';
    cardsContainer.style.display = 'none';
    noResults.style.display = 'none';
}

// ===== OCULTAR ERRO =====
/**
 * Oculta a mensagem de erro
 */
function ocultarErro() {
    errorMessage.style.display = 'none';
}

// ===== LOG DE INICIALIZAÇÃO =====
console.log('%c🛍️ Fake Store - Sistema Iniciado', 'color: #007BFF; font-size: 16px; font-weight: bold;');
console.log('%c📍 API: https://fakestoreapi.com', 'color: #666; font-size: 12px;');
