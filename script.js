
"use strict";

/* ==================================================
   ELEGANZA - MODA FEMININA
   SCRIPT.JS - VERSAO COMPLETA E CONSOLIDADA

   01 - Configuracoes da loja
   02 - Banco de dados dos produtos
   03 - Elementos do HTML
   04 - Funcoes auxiliares
   05 - Integracao com WhatsApp
   06 - Criacao dos cards
   07 - Pesquisa de produtos
   08 - Filtros por categoria
   09 - Ordenacao dos produtos
   10 - Renderizacao do catalogo
   11 - Navegacao e atendimento
   12 - Menu hamburguer
   13 - Botao voltar ao topo
   14 - Ano automatico
   15 - Inicializacao do sistema
================================================== */


/* ==================================================
   ETAPA 01 - CONFIGURACOES DA LOJA
================================================== */


/* 01 - NOME DA LOJA */

const NOME_LOJA = "Eleganza";


/* 02 - NUMERO DO WHATSAPP */

/*
    Informe o numero com:

    Codigo do pais + DDD + numero.

    Utilize somente numeros.

    Exemplo de formato:
    55 + DDD + numero do telefone.

    Nao utilize espacos, parenteses ou hifens.
*/

const WHATSAPP = "5519996625079";


/* 03 - ENDERECO DAS IMAGENS EXTERNAS */

const URL_IMAGENS = "https://images.unsplash.com/";


/* 04 - CONFIGURACOES DO PROJETO */

const CONFIGURACOES = Object.freeze({

    idioma: "pt-BR",

    moeda: "BRL",

    larguraMenuMobile: 950,

    distanciaVoltarTopo: 400,

    categoriaInicial: "Todos"

});


/* 05 - GERADOR DE URL DAS IMAGENS */

function criarUrlImagem(codigo) {

    return (
        URL_IMAGENS +
        codigo +
        "?auto=format&fit=crop&w=900&q=80"
    );

}


/* FIM DA ETAPA 01 */


/* ==================================================
   ETAPA 02 - BANCO DE DADOS DOS 20 PRODUTOS
================================================== */


/*
    Cada produto possui:

    id          = Codigo exclusivo
    nome        = Nome do produto
    categoria   = Categoria do produto
    descricao   = Descricao comercial
    preco       = Preco atual
    precoAntigo = Preco anterior
    etiqueta    = Novidade, Destaque ou Promocao
    foto        = Endereco da imagem

    Os produtos e precos sao demonstrativos.
*/


const produtos = [


    /* ==============================================
       PRODUTO 01 - VESTIDO FLORAL ELEGANCE
    ============================================== */

   {
    id: 1,

    nome: "Vestido Tricô Eleganza",

    categoria: "Vestidos",

    descricao:
        "Vestido feminino com estampa floral, " +
        "tecido leve e caimento delicado. " +
        "Ideal para momentos especiais.",

    preco: 159.90,

    precoAntigo: 199.90,

    etiqueta: "Novidade",

    foto: "./imagens/produtos/produto-01.jpg"
},

    /* ==============================================
       PRODUTO 02 - VESTIDO MIDI CLASSIC
    ============================================== */

    {
        id: 2,

        nome: "Vestido Modal, veste até o 42",

        categoria: "Vestidos",

        descricao:
            "Modelo modal sofisticado, versatil " +
            "e elegante para diferentes ocasioes.",

        preco: 159.90,

        precoAntigo: 189.90,

        etiqueta: "Destaque",

        foto: "./imagens/produtos/produto-02.jpg"
    },


    /* ==============================================
       PRODUTO 03 - BLUSA CASUAL CHIC
    ============================================== */

    {
        id: 3,

        nome: "Blusa Casual disponivel",

        categoria: "Blusas",

        descricao:
            "Blusa feminina moderna e confortavel, " +
            "perfeita para compor looks casuais.",

        preco: 85.00,

        precoAntigo: 109.90,

        etiqueta: "Promoção",

        foto: "./imagens/produtos/produto-03.jpg"
    },


    /* ==============================================
       PRODUTO 04 - CALCA JEANS PREMIUM
    ============================================== */

    {
        id: 4,

        nome: "Calça Jeans Premium",

        categoria: "Calças",

        descricao:
            "Calça jeans feminina com modelagem " +
            "moderna e acabamento sofisticado.",

        preco: 139.90,

        precoAntigo: 179.90,

        etiqueta: "Destaque",

        foto: criarUrlImagem(
            "photo-1541099649105-f69ad21f3246"
        )
    },


    /* ==============================================
       PRODUTO 05 - CONJUNTO ROSE FASHION
    ============================================== */

    {
        id: 5,

        nome: "Conjunto Rosé Fashion",

        categoria: "Conjuntos",

        descricao:
            "Conjunto feminino elegante com " +
            "visual delicado, moderno e harmonioso.",

        preco: 219.90,

        precoAntigo: 279.90,

        etiqueta: "Novidade",

        foto: criarUrlImagem(
            "photo-1483985988355-763728e1935b"
        )
    },


    /* ==============================================
       PRODUTO 06 - SAIA MIDI ROMANCE
    ============================================== */

    {
        id: 6,

        nome: "Saia Midi Romance",

        categoria: "Saias",

        descricao:
            "Saia midi feminina com movimento " +
            "e acabamento delicado para looks elegantes.",

        preco: 109.90,

        precoAntigo: 139.90,

        etiqueta: "Promoção",

        foto: criarUrlImagem(
            "photo-1583496661160-fb5886a13d77"
        )
    },


    /* ==============================================
       PRODUTO 07 - VESTIDO LONGO GLAMOUR
    ============================================== */

    {
        id: 7,

        nome: "Vestido Longo Glamour",

        categoria: "Vestidos",

        descricao:
            "Vestido longo sofisticado, ideal " +
            "para festas, eventos e momentos especiais.",

        preco: 249.90,

        precoAntigo: 319.90,

        etiqueta: "Destaque",

        foto: criarUrlImagem(
            "photo-1566174053879-31528523f8ae"
        )
    },


    /* ==============================================
       PRODUTO 08 - BLUSA MINIMALISTA
    ============================================== */

    {
        id: 8,

        nome: "Blusa Minimalista",

        categoria: "Blusas",

        descricao:
            "Uma peça versátil com design minimalista " +
            "para combinações modernas e sofisticadas.",

        preco: 89.90,

        precoAntigo: null,

        etiqueta: "Novidade",

        foto: criarUrlImagem(
            "photo-1434389677669-e08b4cac3105"
        )
    },


    /* ==============================================
       PRODUTO 09 - CALCA PANTALONA
    ============================================== */

    {
        id: 9,

        nome: "Calça Pantalona",

        categoria: "Calças",

        descricao:
            "Calça feminina com modelagem ampla, " +
            "conforto e caimento elegante.",

        preco: 159.90,

        precoAntigo: 199.90,

        etiqueta: "Promoção",

        foto: criarUrlImagem(
            "photo-1552902865-b72c031ac5ea"
        )
    },


    /* ==============================================
       PRODUTO 10 - CONJUNTO URBAN STYLE
    ============================================== */

    {
        id: 10,

        nome: "Conjunto Urban Style",

        categoria: "Conjuntos",

        descricao:
            "Conjunto feminino contemporâneo " +
            "para mulheres que valorizam estilo e conforto.",

        preco: 199.90,

        precoAntigo: 249.90,

        etiqueta: "Destaque",

        foto: criarUrlImagem(
            "photo-1483985988355-763728e1935b"
        )
    },


    /* ==============================================
       PRODUTO 11 - BLAZER FEMININO LUXO
    ============================================== */

    {
        id: 11,

        nome: "Blazer Feminino Luxo",

        categoria: "Casacos",

        descricao:
            "Blazer feminino com visual sofisticado " +
            "para produções casuais e profissionais.",

        preco: 229.90,

        precoAntigo: 299.90,

        etiqueta: "Destaque",

        foto: criarUrlImagem(
            "photo-1591047139829-d91aecb6caea"
        )
    },


    /* ==============================================
       PRODUTO 12 - VESTIDO CURTO SUMMER
    ============================================== */

    {
        id: 12,

        nome: "Vestido Curto Summer",

        categoria: "Vestidos",

        descricao:
            "Vestido curto com visual leve e moderno, " +
            "ideal para os dias mais quentes.",

        preco: 129.90,

        precoAntigo: 169.90,

        etiqueta: "Promoção",

        foto: criarUrlImagem(
            "photo-1572804013309-59a88b7e92f1"
        )
    },


    /* ==============================================
       PRODUTO 13 - BLUSA ELEGANCE WHITE
    ============================================== */

    {
        id: 13,

        nome: "Blusa Elegance White",

        categoria: "Blusas",

        descricao:
            "Blusa feminina de visual clássico, " +
            "delicado e fácil de combinar.",

        preco: 99.90,

        precoAntigo: null,

        etiqueta: "Novidade",

        foto: criarUrlImagem(
            "photo-1598554747436-c9293d6a588f"
        )
    },


    /* ==============================================
       PRODUTO 14 - SAIA PLISSADA FASHION
    ============================================== */

    {
        id: 14,

        nome: "Saia Plissada Fashion",

        categoria: "Saias",

        descricao:
            "Saia feminina com acabamento plissado " +
            "e visual romântico e sofisticado.",

        preco: 119.90,

        precoAntigo: 159.90,

        etiqueta: "Promoção",

        foto: criarUrlImagem(
            "photo-1583496661160-fb5886a13d77"
        )
    },


    /* ==============================================
       PRODUTO 15 - CALCA SKINNY COMFORT
    ============================================== */

    {
        id: 15,

        nome: "Calça Skinny Comfort",

        categoria: "Calças",

        descricao:
            "Calça feminina com modelagem ajustada " +
            "e proposta confortável para o dia a dia.",

        preco: 129.90,

        precoAntigo: 169.90,

        etiqueta: "Promoção",

        foto: criarUrlImagem(
            "photo-1541099649105-f69ad21f3246"
        )
    },


    /* ==============================================
       PRODUTO 16 - CONJUNTO LINHO CHIC
    ============================================== */

    {
        id: 16,

        nome: "Conjunto Linho Chic",

        categoria: "Conjuntos",

        descricao:
            "Conjunto feminino de estilo elegante " +
            "com visual natural e contemporâneo.",

        preco: 259.90,

        precoAntigo: 329.90,

        etiqueta: "Novidade",

        foto: criarUrlImagem(
            "photo-1483985988355-763728e1935b"
        )
    },


    /* ==============================================
       PRODUTO 17 - CASACO WINTER STYLE
    ============================================== */

    {
        id: 17,

        nome: "Casaco Winter Style",

        categoria: "Casacos",

        descricao:
            "Casaco feminino sofisticado para " +
            "compor looks elegantes nos dias frios.",

        preco: 289.90,

        precoAntigo: 359.90,

        etiqueta: "Destaque",

        foto: criarUrlImagem(
            "photo-1539533018447-63fcce2678e3"
        )
    },


    /* ==============================================
       PRODUTO 18 - VESTIDO FESTA PREMIUM
    ============================================== */

    {
        id: 18,

        nome: "Vestido Festa Premium",

        categoria: "Vestidos",

        descricao:
            "Vestido feminino com proposta sofisticada " +
            "para celebrações e ocasiões especiais.",

        preco: 299.90,

        precoAntigo: 399.90,

        etiqueta: "Destaque",

        foto: criarUrlImagem(
            "photo-1566174053879-31528523f8ae"
        )
    },


    /* ==============================================
       PRODUTO 19 - BLUSA CROPPED FASHION
    ============================================== */

    {
        id: 19,

        nome: "Blusa Cropped Fashion",

        categoria: "Blusas",

        descricao:
            "Blusa cropped feminina com estilo moderno " +
            "para produções jovens e descontraídas.",

        preco: 69.90,

        precoAntigo: 89.90,

        etiqueta: "Promoção",

        foto: criarUrlImagem(
            "photo-1564257577-2d5d6e2b0b36"
        )
    },


    /* ==============================================
       PRODUTO 20 - SAIA CASUAL ELEGANZA
    ============================================== */

    {
        id: 20,

        nome: "Saia Casual Eleganza",

        categoria: "Saias",

        descricao:
            "Saia feminina versátil, delicada " +
            "e ideal para diferentes combinações.",

        preco: 89.90,

        precoAntigo: 119.90,

        etiqueta: "Promoção",

        foto: criarUrlImagem(
            "photo-1583496661160-fb5886a13d77"
        )
    }

];


/* FIM DA ETAPA 02 */


/* ==================================================
   ETAPA 03 - ELEMENTOS DO HTML
================================================== */


/* 06 - REFERENCIAS DOS ELEMENTOS */

const elementos = {

    gradeProdutos: null,

    pesquisaProduto: null,

    ordenacao: null,

    totalProdutos: null,

    semResultados: null,

    anoAtual: null,

    cabecalho: null,

    menuHamburguer: null,

    menuPrincipal: null,

    voltarTopo: null,

    filtros: []

};


/* 07 - ESTADO ATUAL DO CATALOGO */

let categoriaAtual = CONFIGURACOES.categoriaInicial;

let lojaInicializada = false;


/* 08 - CAPTURA DOS ELEMENTOS */

function capturarElementos() {

    elementos.gradeProdutos =
        document.getElementById("gradeProdutos");

    elementos.pesquisaProduto =
        document.getElementById("pesquisaProduto");

    elementos.ordenacao =
        document.getElementById("ordenacao");

    elementos.totalProdutos =
        document.getElementById("totalProdutos");

    elementos.semResultados =
        document.getElementById("semResultados");

    elementos.anoAtual =
        document.getElementById("anoAtual");

    elementos.cabecalho =
        document.querySelector(".cabecalho");

    elementos.menuHamburguer =
        document.getElementById("menuHamburguer");

    elementos.menuPrincipal =
        document.getElementById("menuPrincipal");

    elementos.voltarTopo =
        document.getElementById("voltarTopo");

    elementos.filtros = Array.from(
        document.querySelectorAll("[data-filtro]")
    );

}


/* 09 - VALIDACAO DOS ELEMENTOS DO CATALOGO */

function validarElementosCatalogo() {

    const elementosObrigatorios = [

        "gradeProdutos",

        "pesquisaProduto",

        "ordenacao",

        "totalProdutos",

        "semResultados"

    ];

    const elementosAusentes =
        elementosObrigatorios.filter(
            nome => !elementos[nome]
        );

    if (elementosAusentes.length > 0) {

        console.error(
            "[Eleganza] Elementos HTML não encontrados:",
            elementosAusentes
        );

        return false;

    }

    return true;

}


/* FIM DA ETAPA 03 */


/* ==================================================
   ETAPA 04 - FUNCOES AUXILIARES
================================================== */


/* 10 - FORMATADOR MONETARIO */

const formatadorMoeda = new Intl.NumberFormat(

    CONFIGURACOES.idioma,

    {
        style: "currency",

        currency: CONFIGURACOES.moeda
    }

);


/* 11 - FORMATAR PRECO */

function formatarPreco(valor) {

    return formatadorMoeda.format(valor);

}


/* 12 - NORMALIZAR TEXTO */

/*
    Exemplo:

    Calça = calca
    Promoção = promocao
    Rosé = rose

    Permite pesquisas com ou sem acentos.
*/

function normalizarTexto(texto) {

    return String(texto ?? "")

        .normalize("NFD")

        .replace(/[\u0300-\u036f]/g, "")

        .toLowerCase()

        .trim();

}


/* 13 - FORMATAR CODIGO DO PRODUTO */

function formatarCodigo(id) {

    return String(id).padStart(3, "0");

}


/* 14 - CALCULAR DESCONTO */

function calcularDesconto(preco, precoAntigo) {

    if (

        !Number.isFinite(preco) ||

        !Number.isFinite(precoAntigo) ||

        preco < 0 ||

        precoAntigo <= 0 ||

        precoAntigo <= preco

    ) {

        return 0;

    }

    const desconto = (

        (precoAntigo - preco) /

        precoAntigo

    ) * 100;

    return Math.floor(desconto);

}


/* 15 - CRIAR ELEMENTO HTML */

function criarElemento(tag, classe = "", texto = "") {

    const elemento = document.createElement(tag);

    if (classe) {

        elemento.className = classe;

    }

    if (texto !== "") {

        elemento.textContent = texto;

    }

    return elemento;

}


/* 16 - VERIFICAR PREFERENCIA DE MOVIMENTO */

function prefereMovimentoReduzido() {

    return window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;

}


/* 17 - DEFINIR COMPORTAMENTO DA ROLAGEM */

function comportamentoRolagem() {

    return prefereMovimentoReduzido()

        ? "instant"

        : "smooth";

}


/* FIM DA ETAPA 04 */


/* ==================================================
   ETAPA 05 - INTEGRACAO COM WHATSAPP
================================================== */


/* 18 - VALIDAR NUMERO CONFIGURADO */

function obterNumeroWhatsApp() {

    const numero = String(WHATSAPP)

        .replace(/\D/g, "");

    const numeroValido =

        /^[1-9]\d{9,14}$/.test(numero);

    if (!numeroValido) {

        return null;

    }

    return numero;

}


/* 19 - ABRIR WHATSAPP */

function abrirWhatsApp(mensagem) {

    const numero = obterNumeroWhatsApp();

    if (!numero) {

        window.alert(

            "O número de atendimento da Eleganza " +

            "ainda não foi configurado."

        );

        console.warn(

            "[Eleganza] Configure a constante " +

            "WHATSAPP no início do script.js."

        );

        return;

    }

    const mensagemCodificada =

        encodeURIComponent(mensagem);

    const url =

        `https://wa.me/${numero}` +

        `?text=${mensagemCodificada}`;

    window.open(

        url,

        "_blank",

        "noopener,noreferrer"

    );

}


/* 20 - COMPRAR PRODUTO */

function comprarProduto(id) {

    const produto = produtos.find(

        item => item.id === Number(id)

    );

    if (!produto) {

        console.error(

            "[Eleganza] Produto não encontrado:",

            id

        );

        return;

    }

    const mensagem = [

        `Olá, ${NOME_LOJA}! 🌷`,

        "",

        "Tenho interesse neste produto:",

        "",

        `Produto: ${produto.nome}`,

        `Código: ${formatarCodigo(produto.id)}`,

        `Categoria: ${produto.categoria}`,

        `Valor: ${formatarPreco(produto.preco)}`,

        "",

        "Gostaria de saber os tamanhos, " +

        "cores e disponibilidade.",

        "",

        "Obrigada!"

    ].join("\n");

    abrirWhatsApp(mensagem);

}


/* 21 - ATENDIMENTO GERAL */

function abrirAtendimento() {

    const mensagem = [

        `Olá, ${NOME_LOJA}! 🌷`,

        "",

        "Gostaria de receber informações " +

        "sobre a coleção e os produtos da loja.",

        "",

        "Obrigada!"

    ].join("\n");

    abrirWhatsApp(mensagem);

}


/* FIM DA ETAPA 05 */


/* ==================================================
   ETAPA 06 - CRIACAO DOS CARDS DE PRODUTOS
================================================== */


/* 22 - CLASSES DAS ETIQUETAS */

const classesEtiquetas = Object.freeze({

    novidade: "novidade",

    promocao: "promocao",

    destaque: "destaque"

});


/* 23 - CRIAR IMAGEM DO PRODUTO */

function criarImagemProduto(produto) {

    const imagem = criarElemento("img");

    imagem.alt =

        `Imagem ilustrativa de ${produto.nome}`;

    imagem.loading = "lazy";

    imagem.decoding = "async";

    imagem.addEventListener(

        "error",

        function () {

            const imagemAlternativa = criarElemento(

                "div",

                "imagem-indisponivel",

                "Imagem indisponível"

            );

            imagemAlternativa.setAttribute(

                "role",

                "img"

            );

            imagemAlternativa.setAttribute(

                "aria-label",

                `Imagem indisponível: ${produto.nome}`

            );

            imagem.replaceWith(imagemAlternativa);

        },

        { once: true }

    );

    imagem.src = produto.foto;

    return imagem;

}


/* 24 - CRIAR ETIQUETA DO PRODUTO */

function criarEtiquetaProduto(produto) {

    if (!produto.etiqueta) {

        return null;

    }

    const etiquetaNormalizada =

        normalizarTexto(produto.etiqueta);

    const classe =

        classesEtiquetas[etiquetaNormalizada] || "";

    const etiqueta = criarElemento(

        "span",

        `etiqueta-produto ${classe}`.trim(),

        produto.etiqueta

    );

    return etiqueta;

}


/* 25 - CRIAR ETIQUETA DE DESCONTO */

function criarEtiquetaDesconto(produto) {

    const desconto = calcularDesconto(

        produto.preco,

        produto.precoAntigo

    );

    if (desconto <= 0) {

        return null;

    }

    const etiqueta = criarElemento(

        "span",

        "desconto-produto",

        `-${desconto}%`

    );

    etiqueta.setAttribute(

        "aria-label",

        `${desconto}% de desconto`

    );

    return etiqueta;

}


/* 26 - CRIAR CONTAINER DA IMAGEM */

function criarContainerImagem(produto) {

    const container = criarElemento(

        "div",

        "imagem-produto"

    );

    const imagem = criarImagemProduto(produto);

    container.appendChild(imagem);

    const etiqueta = criarEtiquetaProduto(produto);

    if (etiqueta) {

        container.appendChild(etiqueta);

    }

    const desconto = criarEtiquetaDesconto(produto);

    if (desconto) {

        container.appendChild(desconto);

    }

    return container;

}


/* 27 - CRIAR AREA DE PRECOS */

function criarAreaPrecos(produto) {

    const areaPrecos = criarElemento(

        "div",

        "precos-produto"

    );

    const possuiPrecoAntigo =

        Number.isFinite(produto.precoAntigo) &&

        produto.precoAntigo > produto.preco;

    if (possuiPrecoAntigo) {

        const precoAntigo = criarElemento(

            "span",

            "preco-antigo",

            formatarPreco(produto.precoAntigo)

        );

        precoAntigo.setAttribute(

            "aria-label",

            `Preço anterior: ${

                formatarPreco(produto.precoAntigo)

            }`

        );

        areaPrecos.appendChild(precoAntigo);

    }

    const precoAtual = criarElemento(

        "span",

        "preco-atual",

        formatarPreco(produto.preco)

    );

    precoAtual.setAttribute(

        "aria-label",

        `Preço atual: ${formatarPreco(produto.preco)}`

    );

    areaPrecos.appendChild(precoAtual);

    return areaPrecos;

}


/* 28 - CRIAR BOTAO DE COMPRA */

function criarBotaoComprar(produto) {

    const botao = criarElemento(

        "button",

        "botao-comprar",

        "Comprar pelo WhatsApp"

    );

    botao.type = "button";

    botao.setAttribute(

        "aria-label",

        `Comprar ${produto.nome} pelo WhatsApp`

    );

    botao.addEventListener(

        "click",

        function () {

            comprarProduto(produto.id);

        }

    );

    return botao;

}


/* 29 - CRIAR INFORMACOES DO PRODUTO */

function criarInformacoesProduto(produto) {

    const informacoes = criarElemento(

        "div",

        "info-produto"

    );

    const categoria = criarElemento(

        "span",

        "categoria-produto",

        produto.categoria

    );

    const nome = criarElemento(

        "h3",

        "nome-produto",

        produto.nome

    );

    const descricao = criarElemento(

        "p",

        "descricao-produto",

        produto.descricao

    );

    const precos = criarAreaPrecos(produto);

    const botaoComprar = criarBotaoComprar(produto);

    informacoes.append(

        categoria,

        nome,

        descricao,

        precos,

        botaoComprar

    );

    return informacoes;

}


/* 30 - CRIAR CARD COMPLETO */

function criarCard(produto) {

    const card = criarElemento(

        "article",

        "card-produto"

    );

    card.dataset.produtoId = String(produto.id);

    card.dataset.categoria = produto.categoria;

    /*
        data-categoria identifica o card.

        A navegacao por categoria sera vinculada
        somente aos links e botoes apropriados.
    */

    const imagem = criarContainerImagem(produto);

    const informacoes =

        criarInformacoesProduto(produto);

    card.append(

        imagem,

        informacoes

    );

    return card;

}


/* FIM DA ETAPA 06 */


/* ==================================================
   ETAPA 07 - PESQUISA DE PRODUTOS
================================================== */


/* 31 - OBTER TEXTO PESQUISADO */

function obterPesquisaAtual() {

    return normalizarTexto(

        elementos.pesquisaProduto?.value || ""

    );

}


/* 32 - VERIFICAR CORRESPONDENCIA DA PESQUISA */

function produtoCorrespondePesquisa(produto, pesquisa) {

    if (!pesquisa) {

        return true;

    }

    const textoProduto = normalizarTexto([

        produto.nome,

        produto.categoria,

        produto.descricao,

        produto.etiqueta,

        formatarCodigo(produto.id)

    ].join(" "));

    const termos = pesquisa

        .split(/\s+/)

        .filter(Boolean);

    return termos.every(

        termo => textoProduto.includes(termo)

    );

}


/* 33 - CONFIGURAR PESQUISA EM TEMPO REAL */

function configurarPesquisa() {

    if (!elementos.pesquisaProduto) {

        return;

    }

    elementos.pesquisaProduto.addEventListener(

        "input",

        renderizarProdutos

    );

}


/* FIM DA ETAPA 07 */


/* ==================================================
   ETAPA 08 - FILTROS POR CATEGORIA
================================================== */


/* 34 - CATEGORIAS DISPONIVEIS */

const categoriasDisponiveis = new Set([

    "Todos",

    ...produtos.map(

        produto => produto.categoria

    )

]);


/* 35 - FILTRAR PRODUTOS */

function filtrarProdutos() {

    const pesquisa = obterPesquisaAtual();

    return produtos.filter(function (produto) {

        const categoriaCorresponde =

            categoriaAtual === "Todos" ||

            produto.categoria === categoriaAtual;

        const pesquisaCorresponde =

            produtoCorrespondePesquisa(

                produto,

                pesquisa

            );

        return (

            categoriaCorresponde &&

            pesquisaCorresponde

        );

    });

}


/* 36 - ATUALIZAR APARENCIA DOS FILTROS */

function atualizarFiltrosAtivos() {

    elementos.filtros.forEach(function (botao) {

        const ativo =

            botao.dataset.filtro === categoriaAtual;

        botao.classList.toggle(

            "ativo",

            ativo

        );

        botao.setAttribute(

            "aria-pressed",

            String(ativo)

        );

    });

}


/* 37 - SELECIONAR CATEGORIA */

function selecionarCategoria(categoria) {

    if (!categoriasDisponiveis.has(categoria)) {

        console.warn(

            "[Eleganza] Categoria inválida:",

            categoria

        );

        return;

    }

    categoriaAtual = categoria;

    atualizarFiltrosAtivos();

    renderizarProdutos();

}


/* 38 - CONFIGURAR BOTOES DE FILTRO */

function configurarFiltros() {

    elementos.filtros.forEach(function (botao) {

        botao.addEventListener(

            "click",

            function () {

                selecionarCategoria(

                    botao.dataset.filtro

                );

            }

        );

    });

}


/* FIM DA ETAPA 08 */


/* ==================================================
   ETAPA 09 - ORDENACAO DOS PRODUTOS
================================================== */


/* 39 - ORDENAR PRODUTOS */

function ordenarProdutos(listaProdutos) {

    const listaOrdenada = [...listaProdutos];

    const criterio =

        elementos.ordenacao?.value || "padrao";

    switch (criterio) {


        /* MENOR PRECO */

        case "menor":

            listaOrdenada.sort(

                (a, b) => a.preco - b.preco

            );

            break;


        /* MAIOR PRECO */

        case "maior":

            listaOrdenada.sort(

                (a, b) => b.preco - a.preco

            );

            break;


        /* ORDEM ALFABETICA */

        case "nome":

            listaOrdenada.sort(

                (a, b) => a.nome.localeCompare(

                    b.nome,

                    "pt-BR",

                    { sensitivity: "base" }

                )

            );

            break;


        /* ORDEM ORIGINAL */

        case "padrao":

        default:

            listaOrdenada.sort(

                (a, b) => a.id - b.id

            );

            break;

    }

    return listaOrdenada;

}


/* 40 - CONFIGURAR ORDENACAO */

function configurarOrdenacao() {

    if (!elementos.ordenacao) {

        return;

    }

    elementos.ordenacao.addEventListener(

        "change",

        renderizarProdutos

    );

}


/* FIM DA ETAPA 09 */


/* ==================================================
   ETAPA 10 - RENDERIZACAO DO CATALOGO
================================================== */


/* 41 - ATUALIZAR CONTADOR */

function atualizarContador(quantidade) {

    if (!elementos.totalProdutos) {

        return;

    }

    let mensagem;

    if (quantidade === 0) {

        mensagem = "Nenhum produto encontrado";

    } else if (quantidade === 1) {

        mensagem = "1 produto encontrado";

    } else {

        mensagem =

            `${quantidade} produtos encontrados`;

    }

    elementos.totalProdutos.textContent = mensagem;

}


/* 42 - CONTROLAR MENSAGEM SEM RESULTADOS */

function atualizarEstadoResultados(quantidade) {

    const semProdutos = quantidade === 0;

    elementos.semResultados.hidden = !semProdutos;

    elementos.gradeProdutos.hidden = semProdutos;

}


/* 43 - RENDERIZAR TODOS OS PRODUTOS */

function renderizarProdutos() {

    if (!validarElementosCatalogo()) {

        return;

    }

    const produtosFiltrados = filtrarProdutos();

    const produtosOrdenados = ordenarProdutos(

        produtosFiltrados

    );

    const fragmento = document.createDocumentFragment();

    produtosOrdenados.forEach(function (produto) {

        const card = criarCard(produto);

        fragmento.appendChild(card);

    });

    elementos.gradeProdutos.replaceChildren(

        fragmento

    );

    atualizarContador(produtosOrdenados.length);

    atualizarEstadoResultados(

        produtosOrdenados.length

    );

}


/* FIM DA ETAPA 10 */


/* ==================================================
   ETAPA 11 - NAVEGACAO E ATENDIMENTO
================================================== */


/* 44 - ROLAR ATE O CATALOGO */

function rolarAteCatalogo() {

    const catalogo = document.getElementById(

        "colecao"

    );

    if (!catalogo) {

        return;

    }

    catalogo.scrollIntoView({

        behavior: comportamentoRolagem(),

        block: "start"

    });

}


/* 45 - CONFIGURAR LINKS DE CATEGORIAS */

function configurarNavegacaoCategorias() {

    const links = document.querySelectorAll(

        "a[data-categoria], button[data-categoria]"

    );

    links.forEach(function (link) {

        link.addEventListener(

            "click",

            function (evento) {

                const categoria =

                    link.dataset.categoria;

                if (

                    !categoriasDisponiveis.has(categoria)

                ) {

                    return;

                }

                evento.preventDefault();

                if (elementos.pesquisaProduto) {

                    elementos.pesquisaProduto.value = "";

                }

                selecionarCategoria(categoria);

                rolarAteCatalogo();

            }

        );

    });

}


/* 46 - CONFIGURAR BOTOES DE ATENDIMENTO */

function configurarAtendimento() {

    const botoes = document.querySelectorAll(

        "[data-contato]"

    );

    botoes.forEach(function (botao) {

        botao.addEventListener(

            "click",

            function (evento) {

                evento.preventDefault();

                abrirAtendimento();

            }

        );

    });

}


/* FIM DA ETAPA 11 */


/* ==================================================
   ETAPA 12 - MENU HAMBURGUER RESPONSIVO
================================================== */


/* 47 - CONFIGURAR MENU MOBILE */

function configurarMenuHamburguer() {

    const cabecalho = elementos.cabecalho;

    const botao = elementos.menuHamburguer;

    const menu = elementos.menuPrincipal;


    /* VALIDAR ELEMENTOS */

    if (!cabecalho || !botao || !menu) {

        console.warn(

            "[Eleganza] Elementos do menu " +

            "hambúrguer não encontrados."

        );

        return;

    }


    /* EVITAR DUPLICACAO DE EVENTOS */

    if (cabecalho.classList.contains("menu-pronto")) {

        return;

    }


    /* DETECTAR TAMANHO DA TELA */

    const telaMobile = window.matchMedia(

        `(max-width: ${

            CONFIGURACOES.larguraMenuMobile

        }px)`

    );


    /* 48 - VERIFICAR SE O MENU ESTA ABERTO */

    function menuEstaAberto() {

        return botao.getAttribute(

            "aria-expanded"

        ) === "true";

    }


    /* 49 - ABRIR MENU */

    function abrirMenu() {

        if (!telaMobile.matches) {

            return;

        }

        botao.classList.add("ativo");

        menu.classList.add("aberto");

        botao.setAttribute(

            "aria-expanded",

            "true"

        );

        botao.setAttribute(

            "aria-label",

            "Fechar menu de navegação"

        );

    }


    /* 50 - FECHAR MENU */

    function fecharMenu(retornarFoco = false) {

        botao.classList.remove("ativo");

        menu.classList.remove("aberto");

        botao.setAttribute(

            "aria-expanded",

            "false"

        );

        botao.setAttribute(

            "aria-label",

            "Abrir menu de navegação"

        );

        if (retornarFoco && telaMobile.matches) {

            botao.focus({

                preventScroll: true

            });

        }

    }


    /* 51 - ALTERNAR ABERTURA DO MENU */

    botao.addEventListener(

        "click",

        function () {

            if (menuEstaAberto()) {

                fecharMenu();

            } else {

                abrirMenu();

            }

        }

    );


    /* 52 - FECHAR AO SELECIONAR UM LINK */

    menu.querySelectorAll(

        "a, .atendimento-mobile"

    ).forEach(function (item) {

        item.addEventListener(

            "click",

            function () {

                if (

                    telaMobile.matches &&

                    menuEstaAberto()

                ) {

                    fecharMenu(true);

                }

            }

        );

    });


    /* 53 - FECHAR AO CLICAR FORA */

    document.addEventListener(

        "click",

        function (evento) {

            if (

                !telaMobile.matches ||

                !menuEstaAberto()

            ) {

                return;

            }

            const clicouDentro =

                cabecalho.contains(evento.target);

            if (!clicouDentro) {

                const focoDentroMenu =

                    menu.contains(document.activeElement);

                fecharMenu(focoDentroMenu);

            }

        }

    );


    /* 54 - FECHAR COM A TECLA ESC */

    document.addEventListener(

        "keydown",

        function (evento) {

            if (

                evento.key === "Escape" &&

                menuEstaAberto()

            ) {

                evento.preventDefault();

                fecharMenu(true);

            }

        }

    );


    /* 55 - FECHAR QUANDO A TELA MUDAR */

    function tratarMudancaTela() {

        const focoDentroMenu =

            menu.contains(document.activeElement);

        const focoNoHamburguer =

            document.activeElement === botao;

        fecharMenu(

            telaMobile.matches && focoDentroMenu

        );

        if (

            !telaMobile.matches &&

            focoNoHamburguer

        ) {

            menu.querySelector("a")?.focus({

                preventScroll: true

            });

        }

    }

    if (

        typeof telaMobile.addEventListener === "function"

    ) {

        telaMobile.addEventListener(

            "change",

            tratarMudancaTela

        );

    } else if (

        typeof telaMobile.addListener === "function"

    ) {

        telaMobile.addListener(tratarMudancaTela);

    }


    /* 56 - ATIVAR MENU HAMBURGUER */

    fecharMenu();

    cabecalho.classList.add("menu-pronto");

    console.info(

        "[Eleganza] Menu hambúrguer inicializado."

    );

}


/* FIM DA ETAPA 12 */


/* ==================================================
   ETAPA 13 - BOTAO FLUTUANTE VOLTAR AO TOPO

   O WhatsApp flutuante nao faz parte do projeto.

   Este e o unico botao flutuante utilizado.
================================================== */


/* 57 - CONFIGURAR BOTAO VOLTAR AO TOPO */

function configurarVoltarTopo() {

    const botao = elementos.voltarTopo;

    if (!botao) {

        console.warn(

            "[Eleganza] Botão voltar ao topo " +

            "não encontrado."

        );

        return;

    }


    /* EVITAR DUPLICACAO DE EVENTOS */

    if (botao.dataset.inicializado === "true") {

        return;

    }

    botao.dataset.inicializado = "true";


    /* REMOVER O ATRIBUTO HIDDEN DO HTML */

    /*
        O CSS possui:

        [hidden] {
            display: none !important;
        }

        Portanto, removemos hidden para permitir
        que a classe .visivel controle o botao.
    */

    botao.hidden = false;

    botao.tabIndex = -1;

    botao.setAttribute("aria-hidden", "true");


    /* CONTROLE DE DESEMPENHO DA ROLAGEM */

    let atualizacaoPendente = false;


    /* 58 - ATUALIZAR VISIBILIDADE */

    function atualizarVisibilidade() {

        const distancia =

            window.scrollY ||

            document.documentElement.scrollTop ||

            0;

        const deveExibir =

            distancia >=

            CONFIGURACOES.distanciaVoltarTopo;

        /*
            Evita esconder um elemento que ainda
            possui o foco do teclado.
        */

        if (

            !deveExibir &&

            document.activeElement === botao

        ) {

            const identidade = document.querySelector(

                ".identidade"

            );

            if (identidade) {

                identidade.focus({

                    preventScroll: true

                });

            } else {

                botao.blur();

            }

        }

        botao.classList.toggle(

            "visivel",

            deveExibir

        );

        botao.tabIndex = deveExibir ? 0 : -1;

        botao.setAttribute(

            "aria-hidden",

            String(!deveExibir)

        );

    }


    /* 59 - CONTROLAR EVENTO DE ROLAGEM */

    function solicitarAtualizacao() {

        if (atualizacaoPendente) {

            return;

        }

        atualizacaoPendente = true;

        window.requestAnimationFrame(function () {

            atualizarVisibilidade();

            atualizacaoPendente = false;

        });

    }

    window.addEventListener(

        "scroll",

        solicitarAtualizacao,

        { passive: true }

    );

    window.addEventListener(

        "resize",

        solicitarAtualizacao

    );

    window.addEventListener(

        "pageshow",

        solicitarAtualizacao

    );


    /* 60 - VOLTAR AO INICIO DA PAGINA */

    botao.addEventListener(

        "click",

        function () {

            const identidade = document.querySelector(

                ".identidade"

            );

            if (identidade) {

                identidade.focus({

                    preventScroll: true

                });

            }

            window.scrollTo({

                top: 0,

                left: 0,

                behavior: comportamentoRolagem()

            });

        }

    );


    /* 61 - VERIFICACAO INICIAL */

    atualizarVisibilidade();

    console.info(

        "[Eleganza] Botão voltar ao topo inicializado."

    );

}


/* FIM DA ETAPA 13 */


/* ==================================================
   ETAPA 14 - ANO AUTOMATICO DO RODAPE
================================================== */


/* 62 - ATUALIZAR ANO */

function atualizarAno() {

    if (!elementos.anoAtual) {

        return;

    }

    elementos.anoAtual.textContent =

        String(new Date().getFullYear());

}


/* FIM DA ETAPA 14 */


/* ==================================================
   ETAPA 15 - INICIALIZACAO DO SISTEMA
================================================== */


/* 63 - EXIBIR INFORMACOES NO CONSOLE */

function exibirInformacoesSistema() {

    console.info(

        "========================================"

    );

    console.info(

        "ELEGANZA - FASHION STORE"

    );

    console.info(

        "Sistema inicializado."

    );

    console.info(

        `Total de produtos: ${produtos.length}`

    );

    console.info(

        `Total de categorias: ${

            categoriasDisponiveis.size - 1

        }`

    );

    console.info(

        "WhatsApp flutuante: desativado."

    );

    console.info(

        "========================================"

    );

    if (!obterNumeroWhatsApp()) {

        console.warn(

            "[Eleganza] O número do WhatsApp " +

            "ainda precisa ser configurado."

        );

    }

}


/* 64 - INICIAR LOJA */

function iniciarLoja() {

    if (lojaInicializada) {

        return;

    }

    lojaInicializada = true;


    /* CAPTURAR ELEMENTOS */

    capturarElementos();


    /* INICIALIZAR FUNCOES INDEPENDENTES */

    atualizarAno();

    configurarMenuHamburguer();

    configurarVoltarTopo();

    configurarAtendimento();


    /* INICIALIZAR CATALOGO */

    if (validarElementosCatalogo()) {

        configurarPesquisa();

        configurarFiltros();

        configurarOrdenacao();

        configurarNavegacaoCategorias();

        atualizarFiltrosAtivos();

        renderizarProdutos();

    } else {

        console.error(

            "[Eleganza] Não foi possível " +

            "inicializar o catálogo."

        );

    }


    /* INFORMACOES DO SISTEMA */

    exibirInformacoesSistema();

}


/* 65 - AGUARDAR CARREGAMENTO DO HTML */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        iniciarLoja,

        { once: true }

    );

} else {

    iniciarLoja();

}


/* ==================================================
   FIM DO SCRIPT.JS

   ELEGANZA - FASHION STORE
   MODA FEMININA

   HTML + CSS + JAVASCRIPT

   20 PRODUTOS
   PESQUISA INTELIGENTE
   FILTROS POR CATEGORIA
   ORDENACAO AUTOMATICA
   INTEGRACAO COM WHATSAPP
   MENU HAMBURGUER
   BOTAO VOLTAR AO TOPO
   ANO AUTOMATICO
================================================== */
