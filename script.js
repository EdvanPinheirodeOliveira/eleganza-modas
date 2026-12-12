"use strict";

/* ==================================================
   ELEGANZA - FASHION STORE
   SCRIPT.JS - CATÁLOGO DINÂMICO COM SUPABASE
================================================== */


/* ==================================================
   01 - CONFIGURAÇÕES DA LOJA
================================================== */

const NOME_LOJA = "Eleganza";

const WHATSAPP = "5519996625079";

const CONFIGURACOES = Object.freeze({
    idioma: "pt-BR",
    moeda: "BRL",
    larguraMenuMobile: 950,
    distanciaVoltarTopo: 400,
    categoriaInicial: "Todos"
});


/* ==================================================
   02 - ESTADO DO CATÁLOGO
================================================== */

let produtos = [];
let categoriaAtual = CONFIGURACOES.categoriaInicial;
let carregando = true;
let erroCatalogo = false;
let lojaInicializada = false;


/* ==================================================
   03 - ELEMENTOS DO HTML
================================================== */

const elementos = {};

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


/* ==================================================
   04 - FUNÇÕES AUXILIARES
================================================== */

const formatadorMoeda = new Intl.NumberFormat(
    CONFIGURACOES.idioma,
    {
        style: "currency",
        currency: CONFIGURACOES.moeda
    }
);

function formatarPreco(valor) {
    return formatadorMoeda.format(Number(valor));
}

function normalizarTexto(texto) {

    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

}

function formatarCodigo(id) {
    return String(id).padStart(3, "0");
}

function calcularDesconto(preco, precoAntigo) {

    if (
        !Number.isFinite(preco) ||
        !Number.isFinite(precoAntigo) ||
        preco < 0 ||
        precoAntigo <= preco
    ) {
        return 0;
    }

    return Math.floor(
        ((precoAntigo - preco) / precoAntigo) * 100
    );

}

function criarElemento(tag, classe = "", texto = "") {

    const elemento = document.createElement(tag);

    if (classe) {
        elemento.className = classe;
    }

    elemento.textContent = texto;

    return elemento;

}

function comportamentoRolagem() {

    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches ? "auto" : "smooth";

}


/* ==================================================
   05 - CARREGAMENTO DOS PRODUTOS DO SUPABASE
================================================== */

async function carregarProdutosSupabase() {

    carregando = true;
    erroCatalogo = false;

    renderizarCatalogo();

    try {

        const { supabase } = await import(
            "./config/supabase.js"
        );

        const registros = [];
        const tamanhoPagina = 500;

        for (
            let inicio = 0;
            ;
            inicio += tamanhoPagina
        ) {

            const { data, error } = await supabase

                .from("produtos")

                .select(`
                    id,
                    nome,
                    descricao,
                    preco,
                    preco_antigo,
                    etiqueta,
                    ativo,
                    categorias!inner (
                        id,
                        nome,
                        ativo
                    ),
                    produto_imagens (
                        id,
                        url,
                        texto_alternativo,
                        principal,
                        ordem
                    )
                `)

                .eq("ativo", true)

                .eq("categorias.ativo", true)

                .order("id", {
                    ascending: false
                })

                .range(
                    inicio,
                    inicio + tamanhoPagina - 1
                );

            if (error) {
                throw error;
            }

            registros.push(...(data || []));

            if (!data || data.length < tamanhoPagina) {
                break;
            }

        }

        produtos = registros.map(
            adaptarProdutoSupabase
        );

        console.info(
            "[Eleganza] Produtos carregados:",
            produtos.length
        );

        console.log(
            "[Eleganza] Catálogo:",
            produtos
        );

    } catch (erro) {

        produtos = [];
        erroCatalogo = true;

        console.error(
            "[Eleganza] Erro ao carregar produtos:",
            erro
        );

    } finally {

        carregando = false;

        renderizarCatalogo();

    }

}


/* ==================================================
   06 - ADAPTAÇÃO DOS DADOS DO BANCO
================================================== */

function adaptarProdutoSupabase(produto) {

    const fotografias = [
        ...(produto.produto_imagens || [])
    ];

    fotografias.sort((a, b) => {

        const prioridade =
            Number(b.principal) - Number(a.principal);

        if (prioridade !== 0) {
            return prioridade;
        }

        return (
            Number(a.ordem || 0) -
            Number(b.ordem || 0)
        );

    });

    const fotoPrincipal = fotografias[0];

    return {

        id: produto.id,

        nome: produto.nome,

        categoria:
            produto.categorias?.nome || "",

        descricao:
            produto.descricao || "",

        preco:
            Number(produto.preco),

        precoAntigo:
            produto.preco_antigo == null
                ? null
                : Number(produto.preco_antigo),

        etiqueta:
            produto.etiqueta || "",

        foto:
            fotoPrincipal?.url || "",

        textoAlternativo:
            fotoPrincipal?.texto_alternativo ||
            produto.nome,

        fotografias,

        ativo: produto.ativo

    };

}


/* ==================================================
   07 - INTEGRAÇÃO COM WHATSAPP
================================================== */

function abrirWhatsApp(mensagem) {

    const numero = String(WHATSAPP)
        .replace(/\D/g, "");

    if (!/^[1-9]\d{9,14}$/.test(numero)) {

        alert(
            "O número de atendimento não está configurado."
        );

        return;

    }

    const url =
        `https://wa.me/${numero}` +
        `?text=${encodeURIComponent(mensagem)}`;

    window.open(
        url,
        "_blank",
        "noopener,noreferrer"
    );

}

function abrirAtendimento() {

    abrirWhatsApp(
        `Olá, ${NOME_LOJA}! Gostaria de mais informações sobre a coleção.`
    );

}

function comprarProduto(id) {

    const produto = produtos.find(
        item => String(item.id) === String(id)
    );

    if (!produto) {
        return;
    }

    const mensagem = [

        `Olá, ${NOME_LOJA}!`,

        "",

        "Tenho interesse neste produto:",

        "",

        `Produto: ${produto.nome}`,

        `Código: ${formatarCodigo(produto.id)}`,

        `Categoria: ${produto.categoria}`,

        `Valor: ${formatarPreco(produto.preco)}`,

        "",

        "Gostaria de saber mais informações sobre disponibilidade."

    ].join("\n");

    abrirWhatsApp(mensagem);

}


/* ==================================================
   08 - GALERIA DE FOTOGRAFIAS DOS PRODUTOS
================================================== */


/* --------------------------------------------------
   08.1 - OBTENÇÃO DAS FOTOGRAFIAS
-------------------------------------------------- */

function obterFotografiasProduto(produto) {

    const fotografias = Array.isArray(
        produto.fotografias
    )
        ? produto.fotografias.filter(
            foto =>
                foto &&
                typeof foto.url === "string" &&
                foto.url.trim() !== ""
        )
        : [];

    if (
        fotografias.length === 0 &&
        produto.foto
    ) {

        fotografias.push({

            url: produto.foto,

            texto_alternativo:
                produto.textoAlternativo ||
                produto.nome,

            principal: true,

            ordem: 0

        });

    }

    return fotografias;

}


/* --------------------------------------------------
   08.2 - BOTÕES DE NAVEGAÇÃO
-------------------------------------------------- */

function criarBotaoGaleria(direcao) {

    const anterior = direcao === "anterior";

    const botao = criarElemento(

        "button",

        `galeria-seta galeria-${direcao}`

    );

    botao.type = "button";

    botao.setAttribute(

        "aria-label",

        anterior
            ? "Fotografia anterior"
            : "Próxima fotografia"

    );

    botao.title = anterior
        ? "Fotografia anterior"
        : "Próxima fotografia";

    botao.innerHTML = `
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true">

            <path d="${
                anterior
                    ? "M15 18l-6-6 6-6"
                    : "M9 18l6-6-6-6"
            }"/>

        </svg>
    `;

    return botao;

}


/* --------------------------------------------------
   08.3 - CRIAÇÃO DA GALERIA
-------------------------------------------------- */

function criarImagemProduto(produto) {

    const container = criarElemento(

        "div",

        "imagem-produto"

    );

    const fotografias =
        obterFotografiasProduto(produto);

    const quantidade = fotografias.length;

    let indiceAtual = 0;

    let imagemAtual = null;

    let avisoAtual = null;

    let contador = null;

    let indicadores = [];

    let toqueInicial = null;

    let identificadorRenderizacao = 0;


    /* IMAGEM INDISPONÍVEL */

    function mostrarImagemIndisponivel() {

        if (imagemAtual) {

            imagemAtual.remove();

            imagemAtual = null;

        }

        if (avisoAtual) {
            avisoAtual.remove();
        }

        avisoAtual = criarElemento(

            "div",

            "imagem-indisponivel",

            "Imagem indisponível"

        );

        container.prepend(avisoAtual);

    }


    /* PRODUTO SEM FOTOGRAFIAS */

    if (quantidade === 0) {

        mostrarImagemIndisponivel();

        return container;

    }


    /* ATUALIZAÇÃO DOS INDICADORES */

    function atualizarIndicadores() {

        indicadores.forEach((botao, indice) => {

            const ativo = indice === indiceAtual;

            botao.classList.toggle(
                "ativo",
                ativo
            );

            botao.setAttribute(
                "aria-pressed",
                String(ativo)
            );

        });

        if (contador) {

            contador.textContent =
                `${indiceAtual + 1}/${quantidade}`;

            contador.setAttribute(

                "aria-label",

                `Fotografia ${indiceAtual + 1} de ${quantidade}`

            );

        }

    }


    /* EXIBIÇÃO DA FOTOGRAFIA */

    function exibirFotografia(indice) {

        indiceAtual = (

            (indice % quantidade) + quantidade

        ) % quantidade;

        const foto = fotografias[indiceAtual];

        const renderizacao =
            ++identificadorRenderizacao;

        if (imagemAtual) {

            imagemAtual.remove();

            imagemAtual = null;

        }

        if (avisoAtual) {

            avisoAtual.remove();

            avisoAtual = null;

        }

        const imagem = document.createElement("img");

        imagem.className = "galeria-fotografia";

        imagem.alt =
            foto.texto_alternativo ||
            `${produto.nome} - Fotografia ${indiceAtual + 1}`;

        imagem.loading =
            renderizacao === 1 ? "lazy" : "eager";

        imagem.decoding = "async";

        imagem.draggable = false;

        imagem.addEventListener(

            "error",

            () => {

                if (
                    renderizacao !==
                    identificadorRenderizacao
                ) {
                    return;
                }

                mostrarImagemIndisponivel();

            },

            { once: true }

        );

        imagemAtual = imagem;

        container.prepend(imagem);

        imagem.src = foto.url;

        atualizarIndicadores();

    }


    /* NAVEGAÇÃO ENTRE FOTOGRAFIAS */

    function navegarFotografias(direcao) {

        exibirFotografia(
            indiceAtual + direcao
        );

    }


    /* CONTROLES PARA DUAS OU MAIS FOTOGRAFIAS */

    if (quantidade > 1) {

        container.classList.add(
            "galeria-produto"
        );

        container.setAttribute(
            "role",
            "group"
        );

        container.setAttribute(

            "aria-label",

            `Galeria de fotografias de ${produto.nome}`

        );


        /* SETA ANTERIOR */

        const anterior =
            criarBotaoGaleria("anterior");

        anterior.addEventListener(

            "click",

            evento => {

                evento.stopPropagation();

                navegarFotografias(-1);

            }

        );


        /* SETA PRÓXIMA */

        const proxima =
            criarBotaoGaleria("proxima");

        proxima.addEventListener(

            "click",

            evento => {

                evento.stopPropagation();

                navegarFotografias(1);

            }

        );


        /* CONTADOR DE FOTOGRAFIAS */

        contador = criarElemento(

            "span",

            "galeria-contador"

        );

        contador.setAttribute(
            "aria-live",
            "polite"
        );

        contador.setAttribute(
            "aria-atomic",
            "true"
        );


        /* INDICADORES INFERIORES */

        const grupoIndicadores = criarElemento(

            "div",

            "galeria-indicadores"

        );

        grupoIndicadores.setAttribute(
            "role",
            "group"
        );

        grupoIndicadores.setAttribute(
            "aria-label",
            "Selecionar fotografia"
        );

        indicadores = fotografias.map(

            (foto, indice) => {

                const botao = criarElemento(

                    "button",

                    "galeria-indicador"

                );

                botao.type = "button";

                botao.setAttribute(

                    "aria-label",

                    `Exibir fotografia ${indice + 1}`

                );

                botao.setAttribute(

                    "aria-pressed",

                    String(indice === 0)

                );

                botao.addEventListener(

                    "click",

                    evento => {

                        evento.stopPropagation();

                        exibirFotografia(indice);

                    }

                );

                grupoIndicadores.appendChild(botao);

                return botao;

            }

        );


        /* ADICIONAR CONTROLES À GALERIA */

        container.append(

            anterior,

            proxima,

            contador,

            grupoIndicadores

        );


        /* NAVEGAÇÃO PELO TECLADO */

        container.addEventListener(

            "keydown",

            evento => {

                if (evento.key === "ArrowLeft") {

                    evento.preventDefault();

                    navegarFotografias(-1);

                }

                if (evento.key === "ArrowRight") {

                    evento.preventDefault();

                    navegarFotografias(1);

                }

            }

        );


        /* DESLIZE NO CELULAR */

        container.addEventListener(

            "touchstart",

            evento => {

                if (
                    evento.touches.length !== 1 ||
                    evento.target.closest("button")
                ) {

                    toqueInicial = null;

                    return;

                }

                const toque = evento.touches[0];

                toqueInicial = {

                    x: toque.clientX,

                    y: toque.clientY

                };

            },

            { passive: true }

        );

        container.addEventListener(

            "touchend",

            evento => {

                if (
                    !toqueInicial ||
                    evento.changedTouches.length !== 1
                ) {

                    toqueInicial = null;

                    return;

                }

                const toque = evento.changedTouches[0];

                const distanciaX =
                    toque.clientX - toqueInicial.x;

                const distanciaY =
                    toque.clientY - toqueInicial.y;

                toqueInicial = null;

                if (

                    Math.abs(distanciaX) < 45 ||

                    Math.abs(distanciaX) <=
                    Math.abs(distanciaY) * 1.5

                ) {
                    return;
                }

                navegarFotografias(

                    distanciaX < 0 ? 1 : -1

                );

            },

            { passive: true }

        );

        container.addEventListener(

            "touchcancel",

            () => {

                toqueInicial = null;

            },

            { passive: true }

        );

    }


    /* EXIBIR A FOTOGRAFIA PRINCIPAL */

    exibirFotografia(0);

    return container;

}

/* ==================================================
   09 - CRIAÇÃO DAS ETIQUETAS
================================================== */

function criarEtiqueta(produto) {

    if (!produto.etiqueta) {
        return null;
    }

    const classesPermitidas = [

        "novidade",

        "destaque",

        "promocao"

    ];

    const classe = normalizarTexto(
        produto.etiqueta
    );

    if (!classesPermitidas.includes(classe)) {
        return null;
    }

    return criarElemento(

        "span",

        `etiqueta-produto ${classe}`,

        produto.etiqueta

    );

}


/* ==================================================
   10 - CRIAÇÃO DOS PREÇOS
================================================== */

function criarPrecos(produto) {

    const container = criarElemento(

        "div",

        "precos-produto"

    );

    if (

        produto.precoAntigo !== null &&

        produto.precoAntigo > produto.preco

    ) {

        container.appendChild(

            criarElemento(

                "span",

                "preco-antigo",

                formatarPreco(produto.precoAntigo)

            )

        );

    }

    container.appendChild(

        criarElemento(

            "strong",

            "preco-atual",

            formatarPreco(produto.preco)

        )

    );

    return container;

}


/* ==================================================
   11 - BOTÃO DE COMPRA
================================================== */

function criarBotaoComprar(produto) {

    const botao = criarElemento(

        "button",

        "botao-comprar"

    );

    botao.type = "button";

    botao.setAttribute(

        "aria-label",

        `Comprar ${produto.nome} pelo WhatsApp`

    );

    botao.innerHTML = `
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true">

            <path d="M21 11.5a9 9 0 0 1-13.3 7.9L3 21l1.6-4.7A9 9 0 1 1 21 11.5Z"/>

            <path d="M8 8c0 4 4 8 8 8l1-2-3-2-1 1c-2-1-3-2-3-3l1-1-2-3Z"/>

        </svg>

        <span>Comprar pelo WhatsApp</span>
    `;

    botao.addEventListener("click", () => {

        comprarProduto(produto.id);

    });

    return botao;

}


/* ==================================================
   12 - CRIAÇÃO DOS CARDS
================================================== */

function criarCardProduto(produto) {

    const card = criarElemento(

        "article",

        "card-produto"

    );

    card.dataset.id = produto.id;

    card.dataset.categoria = produto.categoria;


    /* GALERIA DE FOTOGRAFIAS */

    const imagem = criarImagemProduto(produto);


    /* ETIQUETA DO PRODUTO */

    const etiqueta = criarEtiqueta(produto);

    if (etiqueta) {

        imagem.appendChild(etiqueta);

    }


    /* DESCONTO */

    const desconto = calcularDesconto(

        produto.preco,

        produto.precoAntigo

    );

    if (desconto > 0) {

        imagem.appendChild(

            criarElemento(

                "span",

                "desconto-produto",

                `-${desconto}%`

            )

        );

    }


    /* INFORMAÇÕES DO PRODUTO */

    const informacoes = criarElemento(

        "div",

        "info-produto"

    );

    informacoes.append(

        criarElemento(

            "span",

            "categoria-produto",

            produto.categoria

        ),

        criarElemento(

            "h3",

            "nome-produto",

            produto.nome

        ),

        criarElemento(

            "p",

            "descricao-produto",

            produto.descricao

        ),

        criarPrecos(produto),

        criarBotaoComprar(produto)

    );

    card.append(

        imagem,

        informacoes

    );

    return card;

}


/* ==================================================
   13 - PESQUISA E FILTROS
================================================== */

function filtrarProdutos() {

    const pesquisa = normalizarTexto(

        elementos.pesquisaProduto?.value || ""

    );

    return produtos.filter(produto => {

        const categoriaValida =

            categoriaAtual === "Todos" ||

            normalizarTexto(produto.categoria) ===

            normalizarTexto(categoriaAtual);

        const textoProduto = normalizarTexto(

            `${produto.nome} ` +

            `${produto.descricao} ` +

            `${produto.categoria} ` +

            `${produto.etiqueta}`

        );

        return (

            categoriaValida &&

            textoProduto.includes(pesquisa)

        );

    });

}

function selecionarCategoria(categoria) {

    categoriaAtual = categoria;

    elementos.filtros.forEach(botao => {

        const selecionado =

            normalizarTexto(botao.dataset.filtro) ===

            normalizarTexto(categoria);

        botao.classList.toggle(

            "ativo",

            selecionado

        );

        botao.setAttribute(

            "aria-pressed",

            String(selecionado)

        );

    });

    renderizarCatalogo();

}


/* ==================================================
   14 - ORDENAÇÃO DOS PRODUTOS
================================================== */

function ordenarProdutos(lista) {

    const resultado = [...lista];

    const ordenacao =
        elementos.ordenacao?.value || "padrao";

    switch (ordenacao) {

        case "menor":

            resultado.sort(

                (a, b) => a.preco - b.preco

            );

            break;

        case "maior":

            resultado.sort(

                (a, b) => b.preco - a.preco

            );

            break;

        case "nome":

            resultado.sort(

                (a, b) => a.nome.localeCompare(

                    b.nome,

                    "pt-BR"

                )

            );

            break;

        default:

            break;

    }

    return resultado;

}


/* ==================================================
   15 - RENDERIZAÇÃO DO CATÁLOGO
================================================== */

function renderizarCatalogo() {

    const grade = elementos.gradeProdutos;

    if (!grade) {
        return;
    }

    grade.replaceChildren();

    if (elementos.semResultados) {

        elementos.semResultados.hidden = true;

    }


    /* CARREGAMENTO */

    if (carregando) {

        if (elementos.totalProdutos) {

            elementos.totalProdutos.textContent =
                "Carregando produtos...";

        }

        grade.setAttribute(

            "aria-busy",

            "true"

        );

        return;

    }

    grade.setAttribute(

        "aria-busy",

        "false"

    );


    /* ERRO DE CARREGAMENTO */

    if (erroCatalogo) {

        if (elementos.totalProdutos) {

            elementos.totalProdutos.textContent =
                "Não foi possível carregar os produtos.";

        }

        const tentarNovamente = criarElemento(

            "button",

            "botao-comprar",

            "Tentar novamente"

        );

        tentarNovamente.type = "button";

        tentarNovamente.addEventListener(

            "click",

            carregarProdutosSupabase

        );

        grade.appendChild(tentarNovamente);

        return;

    }


    /* FILTRAR E ORDENAR */

    const lista = ordenarProdutos(

        filtrarProdutos()

    );

    const fragmento =
        document.createDocumentFragment();

    lista.forEach(produto => {

        fragmento.appendChild(

            criarCardProduto(produto)

        );

    });

    grade.appendChild(fragmento);


    /* CONTADOR DE PRODUTOS */

    if (elementos.totalProdutos) {

        elementos.totalProdutos.textContent =

            lista.length === 1

                ? "1 produto encontrado"

                : `${lista.length} produtos encontrados`;

    }


    /* NENHUM RESULTADO */

    if (elementos.semResultados) {

        elementos.semResultados.hidden =
            lista.length !== 0;

    }

}


/* ==================================================
   16 - EVENTOS DO CATÁLOGO
================================================== */

function configurarEventosCatalogo() {

    elementos.pesquisaProduto?.addEventListener(

        "input",

        renderizarCatalogo

    );

    elementos.ordenacao?.addEventListener(

        "change",

        renderizarCatalogo

    );

    elementos.filtros.forEach(botao => {

        botao.addEventListener("click", () => {

            selecionarCategoria(

                botao.dataset.filtro

            );

        });

    });

}


/* ==================================================
   17 - NAVEGAÇÃO E ATENDIMENTO
================================================== */

function configurarNavegacao() {

    document.querySelectorAll(

        "a[data-categoria], button[data-categoria]"

    ).forEach(link => {

        link.addEventListener("click", evento => {

            evento.preventDefault();

            if (elementos.pesquisaProduto) {

                elementos.pesquisaProduto.value = "";

            }

            selecionarCategoria(

                link.dataset.categoria

            );

            document.getElementById(

                "colecao"

            )?.scrollIntoView({

                behavior: comportamentoRolagem(),

                block: "start"

            });

        });

    });

    document.querySelectorAll(

        "[data-contato]"

    ).forEach(botao => {

        botao.addEventListener("click", evento => {

            evento.preventDefault();

            abrirAtendimento();

        });

    });

}

/* ==================================================
   18 - MENU HAMBÚRGUER RESPONSIVO
================================================== */

function configurarMenuHamburguer() {

    const cabecalho = elementos.cabecalho;

    const botao = elementos.menuHamburguer;

    const menu = elementos.menuPrincipal;

    if (!cabecalho || !botao || !menu) {
        return;
    }

    const telaMobile = window.matchMedia(

        `(max-width: ${CONFIGURACOES.larguraMenuMobile}px)`

    );


    /* FECHAR MENU */

    function fecharMenu() {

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

    }


    /* ABRIR MENU */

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


    /* ALTERNAR MENU */

    botao.addEventListener("click", () => {

        const aberto =

            botao.getAttribute("aria-expanded") ===

            "true";

        if (aberto) {

            fecharMenu();

        } else {

            abrirMenu();

        }

    });


    /* FECHAR AO SELECIONAR UM LINK */

    menu.querySelectorAll(

        "a, button"

    ).forEach(link => {

        link.addEventListener(

            "click",

            fecharMenu

        );

    });


    /* FECHAR AO CLICAR FORA */

    document.addEventListener("click", evento => {

        if (!cabecalho.contains(evento.target)) {

            fecharMenu();

        }

    });


    /* FECHAR COM A TECLA ESCAPE */

    document.addEventListener("keydown", evento => {

        if (evento.key === "Escape") {

            const estavaAberto =

                botao.getAttribute("aria-expanded") ===

                "true";

            fecharMenu();

            if (estavaAberto) {

                botao.focus();

            }

        }

    });


    /* ALTERAÇÃO DO TAMANHO DA TELA */

    telaMobile.addEventListener(

        "change",

        fecharMenu

    );

    fecharMenu();

    cabecalho.classList.add("menu-pronto");

}


/* ==================================================
   19 - BOTÃO VOLTAR AO TOPO
================================================== */

function configurarVoltarTopo() {

    const botao = elementos.voltarTopo;

    if (!botao) {
        return;
    }


    /* ATUALIZAR VISIBILIDADE */

    function atualizarBotao() {

        const visivel =

            window.scrollY >

            CONFIGURACOES.distanciaVoltarTopo;

        botao.classList.toggle(

            "visivel",

            visivel

        );

        botao.tabIndex = visivel ? 0 : -1;

    }


    /* EVENTO DE ROLAGEM */

    window.addEventListener(

        "scroll",

        atualizarBotao,

        { passive: true }

    );


    /* VOLTAR AO TOPO */

    botao.addEventListener("click", evento => {

        evento.preventDefault();

        window.scrollTo({

            top: 0,

            behavior: comportamentoRolagem()

        });

    });

    atualizarBotao();

}


/* ==================================================
   20 - ANO AUTOMÁTICO
================================================== */

function atualizarAno() {

    if (elementos.anoAtual) {

        elementos.anoAtual.textContent =

            new Date().getFullYear();

    }

}


/* ==================================================
   21 - INICIALIZAÇÃO DA LOJA
================================================== */

async function inicializarLoja() {

    if (lojaInicializada) {
        return;
    }

    lojaInicializada = true;


    /* CAPTURAR ELEMENTOS */

    capturarElementos();


    /* CONFIGURAR EVENTOS */

    configurarEventosCatalogo();

    configurarNavegacao();

    configurarMenuHamburguer();

    configurarVoltarTopo();


    /* ATUALIZAR ANO */

    atualizarAno();


    /* CATEGORIA INICIAL */

    selecionarCategoria(

        CONFIGURACOES.categoriaInicial

    );


    /* CARREGAR PRODUTOS DO SUPABASE */

    await carregarProdutosSupabase();


    /* CONFIRMAÇÃO */

    console.info(

        "[Eleganza] Loja inicializada."

    );

}


/* ==================================================
   22 - EXECUÇÃO DO SCRIPT
================================================== */

if (document.readyState === "loading") {

    document.addEventListener(

        "DOMContentLoaded",

        inicializarLoja,

        { once: true }

    );

} else {

    inicializarLoja();

}


/* ==================================================
   FIM DO ARQUIVO
   ELEGANZA - FASHION STORE
   CATÁLOGO INTEGRADO AO SUPABASE
   GALERIA INTERATIVA DE FOTOGRAFIAS
================================================== */