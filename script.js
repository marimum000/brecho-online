
/* =========================================
   CATÁLOGO DE PRODUTOS
========================================= */

const produtos = [

    {
        id: 2,
        nome: "Blusa Vinho",
        publico: "feminino",
        categoria: "blusas",
        preco: 55.00,
        descricao: "Blusa vinho em tecido transparente, estampa floral dourada, decote V e mangas flare.",
        imagem: src="imagens/blusaVinho.jpg",
        personalizavel: false
    },

    {
        id: 3,
        nome: "Cropped Básico",
        publico: "feminino",
        categoria: "cropped",
        preco: 35.00,
        descricao: "Cropped meia manga, com gola, bolso e botões na frente",
        imagem: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=600&q=80",
        personalizavel: true
    },

    {
        id: 4,
        nome: "Conjunto Jeans",
        publico: "unissex",
        categoria: "conjuntos",
        preco: 47.00,
        descricao: "Conjunto upcycled em jeans, composto por corset, bucket hat e bolsa. Confeccionado com retalhos de diferentes lavagens.",
         imagem: src="imagens/conjunto.jpg",
        personalizavel: false
    },

    {
        id: 5,
        nome: "Vestido Vermelho",
        publico: "feminino",
        categoria: "vestidos",
        preco: 70.00,
        descricao: "Vestido vermelho com renda, estilo delicado.",
        imagem: src="imagens/vestido.jpg",
        personalizavel: true
    },


   {
        id: 6,
        nome: "Blusa Y2K",
        publico: "feminino",
        categoria: "blusas",
        preco: 65.00,
        descricao: "Blusa branca estampada com modelagem ombro a ombro e mangas longas.",
        imagem: src="imagens/blusaBranca.jpg",
        personalizavel: true
    },

     {
        id: 7,
        nome: "Blusa Canelada",
        publico: "feminino",
        categoria: "saias",
        preco: 25.00,
        descricao: "Blusa canelada vinho sem mangas, com gola alta.",
        imagem: src="imagens/blusaCanelada.jpg",
        personalizavel: true
    },
    
  
     {
        id: 8,
        nome: "Conjunto Jeans Botões ",
        publico: "feminino",
        categoria: "conjunto",
        preco: 50.00,
        descricao: "Conjunto cinza risca de giz, composto por blusa acinturada de gola alta, mangas curtas bufantes e saia plissada. Aplicações de botões variados por toda a peça.",
        imagem: src="imagens/conjuntoBotoes.jpg",
        personalizavel: false
    },

     {
        id: 9,
        nome: "Jaqueta de couro feminina",
        publico: "feminino",
        categoria: "jaqueta",
        preco: 65.00,
        descricao: "Jaqueta preta estilo biker, com detalhes em bege nas mangas, bolsos frontais, gola ampla e fechamento em zíper.",
        imagem: src="imagens/jaqueta.jpg",
        personalizavel: false
    },

     {
        id: 10,
        nome: "Vestido Preto e Branco",
        publico: "feminino",
        categoria: "vestido",
        preco: 42.00,
        descricao: "Vestido preto e branco com mangas bufantes, gola boneca, colete sobreposto e saia plissada com detalhes de teclas de piano.",
        imagem: src="imagens/pretoBranco.jpg",
        personalizavel: false
    },

    {
        id: 11,
        nome: "Saia Longa xadrex",
        publico: "feminino",
        categoria: "saias",
        preco: 25.00,
        descricao: "Saia xadrez em tons de preto e cinza, com modelagem evasê, camadas sobrepostas e detalhe de amarração na cintura.",
        imagem: src="imagens/saiaLonga.jpg",
        personalizavel: false
    },

];


/* =========================================
   ELEMENTOS DA PÁGINA
========================================= */

const listaProdutos = document.getElementById("lista-produtos");

const campoPesquisa = document.getElementById("pesquisa");

const botoesCategorias = document.querySelectorAll(".categoria");

const botoesPublico = document.querySelectorAll(".publico");

const tituloCatalogo = document.querySelector(".titulo-catalogo h2");

const descricaoCatalogo = document.querySelector(".titulo-catalogo p");


/* =========================================
   FILTROS SELECIONADOS
========================================= */

let publicoSelecionado = "todos";

let categoriaSelecionada = "todos";

let termoPesquisa = "";


/* =========================================
   EXIBIR PRODUTOS
========================================= */

function exibirProdutos(lista) {

    listaProdutos.innerHTML = "";

    if (lista.length === 0) {

        listaProdutos.innerHTML =
            "<p>Nenhum produto encontrado.</p>";

        return;
    }

    lista.forEach(produto => {

        const card = document.createElement("article");

        card.classList.add("produto");

        card.innerHTML = `

            <div class="imagem-produto">

                <img src="${produto.imagem}" alt="${produto.nome}">

            </div>

            <div class="informacoes-produto">

                <h3>${produto.nome}</h3>

                <p class="preco">
                    R$ ${produto.preco.toFixed(2).replace(".", ",")}
                </p>

                <p class="descricao-produto">
                    ${produto.descricao}
                </p>

                ${produto.personalizavel
                    ? '<span class="selo-personalizavel">Personalizável</span>'
                    : ''
                }

                <button class="botao-detalhes" data-id="${produto.id}">
                    Ver produto
                </button>

            </div>

        `;

        listaProdutos.appendChild(card);

    });

}


/* =========================================
   APLICAR TODOS OS FILTROS
========================================= */

function aplicarFiltros() {

    let produtosFiltrados = produtos.filter(produto => {

        const correspondePublico =
            publicoSelecionado === "todos" ||
            produto.publico === publicoSelecionado;

        const correspondeCategoria =
            categoriaSelecionada === "todos" ||
            produto.categoria === categoriaSelecionada;

        const correspondePesquisa =
            produto.nome.toLowerCase().includes(termoPesquisa) ||
            produto.descricao.toLowerCase().includes(termoPesquisa) ||
            produto.categoria.toLowerCase().includes(termoPesquisa);

        return correspondePublico &&
               correspondeCategoria &&
               correspondePesquisa;

    });


    exibirProdutos(produtosFiltrados);


    /* ATUALIZAR TÍTULO DO CATÁLOGO */

    if (publicoSelecionado === "todos") {

        tituloCatalogo.textContent = "Nosso acervo";

        descricaoCatalogo.textContent =
            "Peças únicas esperando por uma nova história.";

    } else {

        const nomesPublico = {

            feminino: "Moda feminina",

            masculino: "Moda masculina",

            infantil: "Moda infantil",

            unissex: "Moda unissex"

        };

        tituloCatalogo.textContent =
            nomesPublico[publicoSelecionado];

        descricaoCatalogo.textContent =
            "Peças únicas esperando por uma nova história.";

    }

}


/* =========================================
   FILTRO DE PÚBLICO
========================================= */

botoesPublico.forEach(botao => {

    botao.addEventListener("click", () => {

        botoesPublico.forEach(b => b.classList.remove("ativa"));

        botao.classList.add("ativa");

        publicoSelecionado = botao.dataset.publico;

        aplicarFiltros();

    });

});


/* =========================================
   FILTRO DE CATEGORIA
========================================= */

botoesCategorias.forEach(botao => {

    botao.addEventListener("click", () => {

        botoesCategorias.forEach(b => b.classList.remove("ativa"));

        botao.classList.add("ativa");

        categoriaSelecionada = botao.dataset.categoria;

        aplicarFiltros();

    });

});


/* =========================================
   PESQUISA DE PRODUTOS
========================================= */

campoPesquisa.addEventListener("input", () => {

    termoPesquisa = campoPesquisa.value.toLowerCase().trim();

    aplicarFiltros();

});


/* =========================================
   INICIALIZAÇÃO
========================================= */

aplicarFiltros();

// ================================
// VISUALIZAÇÃO DETALHADA DO PRODUTO
// ================================

const modalProduto = document.getElementById("modal-produto");
const detalhesProduto = document.getElementById("detalhes-produto");
const fecharModalProduto = document.getElementById("fechar-modal");

// Abrir detalhes ao clicar em "Ver produto"
document.addEventListener("click", function (evento) {
    const botao = evento.target.closest(".botao-detalhes");

    if (!botao) return;

    const idProduto = botao.dataset.id;

    const produtoSelecionado = produtos.find(
        produto => String(produto.id) === String(idProduto)
    );

    if (!produtoSelecionado) return;

    abrirDetalhesProduto(produtoSelecionado);
});

// Montar a janela com as informações do produto
function abrirDetalhesProduto(produto) {

    const precoFormatado = Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    // Opções de personalização específicas, caso estejam cadastradas
    const opcoesPersonalizacao = produto.personalizacoes || [];

    let areaPersonalizacao = "";

    if (produto.personalizavel) {

        areaPersonalizacao = `
            <div class="area-personalizacao">
                <h3>Personalize esta peça</h3>

                ${
                    opcoesPersonalizacao.length > 0
                    ? opcoesPersonalizacao.map(opcao => `
                        <label class="opcao-personalizacao">
                            <input type="checkbox" name="personalizacao"
                            value="${opcao}">
                            ${opcao}
                        </label>
                    `).join("")
                    : "<p>Consulte as opções de personalização disponíveis.</p>"
                }

                <label for="pedido-personalizado">
                    Conte-nos como gostaria de personalizar:
                </label>

                <textarea id="pedido-personalizado"
                placeholder="Descreva sua ideia..."
                rows="4"></textarea>

                <p class="aviso-personalizacao">
                    As personalizações estão sujeitas à avaliação e confirmação.
                </p>
            </div>
        `;
    }

    detalhesProduto.innerHTML = `
        <div class="detalhes-layout">

            <div class="detalhes-imagem">
                <img src="${produto.imagem}"
                alt="${produto.nome}">
            </div>

            <div class="detalhes-informacoes">

                <h2>${produto.nome}</h2>

                <p class="detalhes-preco">${precoFormatado}</p>

                <p>${produto.descricao || "Sem descrição disponível."}</p>

                <p><strong>Categoria:</strong> ${produto.categoria || "Não informada"}</p>

                <p><strong>Público:</strong> ${produto.publico || "Não informado"}</p>

                ${
                    produto.tamanho
                    ? `<p><strong>Tamanho:</strong> ${produto.tamanho}</p>`
                    : ""
                }

                ${
                    produto.condicao
                    ? `<p><strong>Condição:</strong> ${produto.condicao}</p>`
                    : ""
                }

                ${
                    produto.personalizavel
                    ? '<span class="selo-personalizavel">Personalizável</span>'
                    : ""
                }

                ${areaPersonalizacao}

                <button id="adicionar-carrinho" class="botao-adicionar-carrinho">
                  Adicionar ao carrinho
                </button>

            </div>
        </div>
    `;

    modalProduto.style.display = "flex";
    document.body.style.overflow = "hidden";
}

// Fechar a janela
function fecharDetalhesProduto() {
    modalProduto.style.display = "none";
    document.body.style.overflow = "";
}

fecharModalProduto.addEventListener("click", fecharDetalhesProduto);

// Fechar clicando fora da janela
modalProduto.addEventListener("click", function (evento) {
    if (evento.target === modalProduto) {
        fecharDetalhesProduto();
    }
});

// Fechar usando a tecla ESC
document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && modalProduto.style.display === "flex") {
        fecharDetalhesProduto();
    }
});

/* =========================================
   FUNCIONAMENTO DO CARRINHO
========================================= */

let carrinho = [];

const modalCarrinho = document.getElementById("modal-carrinho");
const fecharCarrinho = document.getElementById("fechar-carrinho");
const botaoCarrinho = document.getElementById("botao-carrinho");
const itensCarrinho = document.getElementById("itens-carrinho");
const totalCarrinho = document.getElementById("total-carrinho");
const contadorCarrinho = document.getElementById("contador-carrinho");


// ABRIR CARRINHO
botaoCarrinho.addEventListener("click", () => {
    atualizarCarrinho();
    modalCarrinho.style.display = "flex";
    document.body.style.overflow = "hidden";
});


// FECHAR CARRINHO
fecharCarrinho.addEventListener("click", () => {
    modalCarrinho.style.display = "none";
    document.body.style.overflow = "";
});


// FECHAR CLICANDO FORA
modalCarrinho.addEventListener("click", (evento) => {
    if (evento.target === modalCarrinho) {
        modalCarrinho.style.display = "none";
        document.body.style.overflow = "";
    }
});


// ADICIONAR PRODUTO
document.addEventListener("click", (evento) => {

    if (evento.target.id !== "adicionar-carrinho") return;

    const produtoAtual = detalhesProduto.querySelector("h2").textContent;

    const produto = produtos.find(p => p.nome === produtoAtual);

    if (!produto) return;

    const personalizacoesSelecionadas = Array.from(
        detalhesProduto.querySelectorAll(
            'input[name="personalizacao"]:checked'
        )
    ).map(input => input.value);

    const descricaoPersonalizacao = 
        document.getElementById("pedido-personalizado")
        ? document.getElementById("pedido-personalizado").value.trim()
        : "";

    carrinho.push({
        id: Date.now(),
        produto: produto,
        personalizacoes: personalizacoesSelecionadas,
        descricaoPersonalizacao: descricaoPersonalizacao
    });

    atualizarCarrinho();

    fecharDetalhesProduto();

    mostrarNotificacao("Produto adicionado ao carrinho!");
});


// ATUALIZAR CARRINHO
function atualizarCarrinho() {

    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach(item => {

        const div = document.createElement("div");

        div.classList.add("item-carrinho");

        div.innerHTML = `
            <div class="informacoes-item-carrinho">
                <h3>${item.produto.nome}</h3>

                <p>
                    ${item.produto.preco.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL"
                    })}
                </p>

                ${
                    item.personalizacoes.length > 0
                    ? `<p><strong>Opções:</strong> ${item.personalizacoes.join(", ")}</p>`
                    : ""
                }

                ${
                    item.descricaoPersonalizacao
                    ? `<p><strong>Pedido:</strong> ${item.descricaoPersonalizacao}</p>`
                    : ""
                }

                <button class="remover-item" data-id="${item.id}">
                    Remover
                </button>
            </div>
        `;

        itensCarrinho.appendChild(div);
    });

    const total = carrinho.reduce(
        (soma, item) => soma + item.produto.preco,
        0
    );

    totalCarrinho.textContent = total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    contadorCarrinho.textContent = carrinho.length;
}


// REMOVER PRODUTO
document.addEventListener("click", (evento) => {

    if (!evento.target.classList.contains("remover-item")) return;

    const id = Number(evento.target.dataset.id);

    carrinho = carrinho.filter(item => item.id !== id);

    atualizarCarrinho();
});

/* =========================================
   FINALIZAR PEDIDO PELO WHATSAPP
========================================= */

const botaoFinalizar = document.getElementById("finalizar-pedido");

botaoFinalizar.addEventListener("click", () => {

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    const telefone = "5542999942923"; // Substitua pelo número do brechó

    let mensagem = "Olá! Gostaria de fazer um pedido no Pão com Chá:\n\n";

    carrinho.forEach((item, indice) => {

        mensagem += `${indice + 1}. ${item.produto.nome}\n`;

        mensagem += `Preço: ${item.produto.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })}\n`;

        if (item.personalizacoes.length > 0) {
            mensagem += `Personalizações: ${item.personalizacoes.join(", ")}\n`;
        }

        if (item.descricaoPersonalizacao) {
            mensagem += `Descrição: ${item.descricaoPersonalizacao}\n`;
        }

        mensagem += "\n";
    });

    const total = carrinho.reduce(
        (soma, item) => soma + item.produto.preco,
        0
    );

    mensagem += `Total: ${total.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    })}\n\n`;

    mensagem += "Aguardo retorno para confirmar o pedido!";

    const link = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");

});

/* =========================================
   NOTIFICAÇÃO PERSONALIZADA
========================================= */

function mostrarNotificacao(mensagem) {
    let notificacao = document.getElementById("notificacao-site");

    if (!notificacao) {
        notificacao = document.createElement("div");
        notificacao.id = "notificacao-site";
        document.body.appendChild(notificacao);
    }

    notificacao.textContent = mensagem;
    notificacao.classList.add("mostrar-notificacao");

    clearTimeout(notificacao.timer);

    notificacao.timer = setTimeout(() => {
        notificacao.classList.remove("mostrar-notificacao");
    }, 3000);
}