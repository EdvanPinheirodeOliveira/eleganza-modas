
// ==================================================
// ELEGANZA - FASHION STORE
// PAINEL ADMINISTRATIVO
// ARQUIVO: admin.js
// VERSÃO: GALERIA DE FOTOGRAFIAS
// ==================================================


// ==================================================
// 01 - IMPORTAÇÃO DO SUPABASE
// ==================================================

import { supabase } from "../config/supabase.js";


// ==================================================
// 02 - ELEMENTOS DO PAINEL
// ==================================================

const ids = [
    "telaCarregamento",
    "mensagemCarregamento",
    "painelAdmin",
    "nomeAdministrador",
    "emailAdministrador",
    "botaoSair",
    "botaoMenu",
    "menuLateral",
    "sobreposicaoMenu",
    "tituloPagina",
    "mensagemSistema",
    "totalProdutos",
    "totalProdutosAtivos",
    "totalCategorias",
    "totalEstoqueBaixo",
    "produtosRecentes",

    // Gerenciamento de produtos

    "listaProdutos",
    "pesquisaProdutos",
    "filtroCategoria",
    "filtroStatus",

    // Formulário de produtos

    "formProduto",
    "produtoId",
    "produtoNome",
    "produtoCategoria",
    "produtoPreco",
    "produtoPrecoAntigo",
    "produtoDescricao",
    "produtoEtiqueta",
    "produtoAtivo",
    "produtoFotos",
    "previewFotos",
    "fotosExistentes",
    "tituloFormularioProduto",
    "cancelarProduto",
    "salvarProduto",

    // Seletores auxiliares

    "fotoProduto",
    "estoqueProduto",

    // Modal de confirmação

    "modalConfirmacao",
    "mensagemConfirmacao",
    "cancelarConfirmacao",
    "confirmarOperacao"
];

const elementos = Object.fromEntries(
    ids.map(id => [
        id,
        document.getElementById(id)
    ])
);


// ==================================================
// 03 - ESTADO DA APLICAÇÃO
// ==================================================

const estado = {
    usuario: null,
    administrador: null,
    secaoAtual: "dashboard",
    menuAberto: false,
    produtos: [],
    categorias: [],
    salvandoProduto: false,
    dadosCarregados: false,
    operacaoConfirmada: null
};


// ==================================================
// 04 - TÍTULOS DAS SEÇÕES
// ==================================================

const titulosSecoes = {
    dashboard: "Visão geral",
    produtos: "Produtos",
    "novo-produto": "Novo produto",
    fotografias: "Fotografias",
    categorias: "Categorias",
    estoque: "Estoque",
    banners: "Banners"
};


// ==================================================
// 05 - MENSAGENS DO SISTEMA
// ==================================================

let temporizadorMensagem;

function mostrarMensagem(mensagem, tipo = "sucesso") {

    clearTimeout(temporizadorMensagem);

    elementos.mensagemSistema.textContent = mensagem;

    elementos.mensagemSistema.className =
        `mensagem-sistema ${tipo}`;

    elementos.mensagemSistema.hidden = false;

    temporizadorMensagem = setTimeout(() => {
        elementos.mensagemSistema.hidden = true;
    }, 6000);

}


// ==================================================
// 06 - REDIRECIONAMENTO PARA LOGIN
// ==================================================

function voltarParaLogin() {
    window.location.replace("./index.html");
}


// ==================================================
// 07 - VERIFICAÇÃO DE SEGURANÇA
// ==================================================

async function verificarAcesso() {

    try {

        elementos.mensagemCarregamento.textContent =
            "Verificando sessão administrativa...";

        const {
            data: { user },
            error: erroUsuario
        } = await supabase.auth.getUser();

        if (erroUsuario || !user) {
            voltarParaLogin();
            return false;
        }

        estado.usuario = user;

        elementos.mensagemCarregamento.textContent =
            "Validando permissões de acesso...";

        const {
            data: autorizado,
            error: erroPermissao
        } = await supabase.rpc("eh_administrador");

        if (erroPermissao) {
            throw erroPermissao;
        }

        if (autorizado !== true) {
            await supabase.auth.signOut();
            voltarParaLogin();
            return false;
        }

        const {
            data: administrador,
            error: erroAdministrador
        } = await supabase
            .from("administradores")
            .select("id, nome, ativo")
            .eq("id", user.id)
            .eq("ativo", true)
            .single();

        if (erroAdministrador) {
            throw erroAdministrador;
        }

        if (!administrador) {
            await supabase.auth.signOut();
            voltarParaLogin();
            return false;
        }

        estado.administrador = administrador;

        return true;

    } catch (erro) {

        console.error(
            "Erro na verificação administrativa:",
            erro
        );

        elementos.painelAdmin.hidden = true;
        elementos.telaCarregamento.hidden = false;

        elementos.mensagemCarregamento.textContent =
            "Não foi possível validar seu acesso. " +
            "Atualize a página para tentar novamente.";

        return false;

    }

}


// ==================================================
// 08 - IDENTIFICAÇÃO DO ADMINISTRADOR
// ==================================================

function preencherPerfil() {

    elementos.nomeAdministrador.textContent =
        estado.administrador.nome || "Administrador";

    elementos.emailAdministrador.textContent =
        estado.usuario.email || "";

    const avatar = document.querySelector(".avatar-admin");

    if (avatar) {

        avatar.textContent =
            elementos.nomeAdministrador.textContent
                .trim()
                .charAt(0)
                .toUpperCase();

    }

}


// ==================================================
// 09 - LIBERAÇÃO DO PAINEL
// ==================================================

function liberarPainel() {

    preencherPerfil();

    elementos.telaCarregamento.hidden = true;
    elementos.painelAdmin.hidden = false;

}


// ==================================================
// 10 - NAVEGAÇÃO ENTRE AS SEÇÕES
// ==================================================

function abrirSecao(nomeSecao) {

    if (estado.salvandoProduto) {
        return;
    }

    const secaoDestino = document.getElementById(
        `secao-${nomeSecao}`
    );

    if (!secaoDestino) {
        return;
    }

    document.querySelectorAll(".secao-admin")
        .forEach(secao => {
            secao.hidden = true;
            secao.classList.remove("ativa");
        });

    secaoDestino.hidden = false;
    secaoDestino.classList.add("ativa");

    document.querySelectorAll("[data-secao]")
        .forEach(botao => {

            const ativo =
                botao.dataset.secao === nomeSecao;

            botao.classList.toggle("ativo", ativo);

            if (ativo) {
                botao.setAttribute("aria-current", "page");
            } else {
                botao.removeAttribute("aria-current");
            }

        });

    elementos.tituloPagina.textContent =
        titulosSecoes[nomeSecao] || "Painel administrativo";

    estado.secaoAtual = nomeSecao;

    fecharMenu();

    window.scrollTo({
        top: 0,
        behavior: "auto"
    });

}


// ==================================================
// 11 - MENU RESPONSIVO
// ==================================================

function abrirMenu() {

    estado.menuAberto = true;

    elementos.menuLateral.classList.add("aberto");
    elementos.sobreposicaoMenu.hidden = false;

    elementos.botaoMenu.setAttribute(
        "aria-expanded", "true"
    );

    elementos.botaoMenu.setAttribute(
        "aria-label", "Fechar menu"
    );

}

function fecharMenu() {

    estado.menuAberto = false;

    elementos.menuLateral.classList.remove("aberto");
    elementos.sobreposicaoMenu.hidden = true;

    elementos.botaoMenu.setAttribute(
        "aria-expanded", "false"
    );

    elementos.botaoMenu.setAttribute(
        "aria-label", "Abrir menu"
    );

}

function alternarMenu() {

    if (estado.menuAberto) {
        fecharMenu();
    } else {
        abrirMenu();
    }

}


// ==================================================
// 12 - ENCERRAMENTO DA SESSÃO
// ==================================================

async function sairDaConta() {

    if (estado.salvandoProduto) {
        return;
    }

    elementos.botaoSair.disabled = true;

    try {

        const { error } = await supabase.auth.signOut();

        if (error) {
            throw error;
        }

        voltarParaLogin();

    } catch (erro) {

        console.error(erro);

        mostrarMensagem(
            "Não foi possível sair da conta.",
            "erro"
        );

        elementos.botaoSair.disabled = false;

    }

}


// ==================================================
// 13 - FORMATAÇÃO E FUNÇÕES AUXILIARES
// ==================================================

function formatarPreco(valor) {

    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"
    }).format(Number(valor));

}

function normalizarTexto(texto) {

    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

}

function criarElemento(tag, texto = "", classe = "") {

    const elemento = document.createElement(tag);

    elemento.textContent = texto;

    if (classe) {
        elemento.className = classe;
    }

    return elemento;

}

function criarBotao(texto, classe, acao) {

    const botao = criarElemento(
        "button",
        texto,
        classe
    );

    botao.type = "button";
    botao.addEventListener("click", acao);

    return botao;

}


// ==================================================
// 14 - CONTAGEM DE REGISTROS
// ==================================================

async function contarRegistros(
    tabela,
    aplicarFiltro = consulta => consulta
) {

    let consulta = supabase
        .from(tabela)
        .select("*", {
            count: "exact",
            head: true
        });

    consulta = aplicarFiltro(consulta);

    const { count, error } = await consulta;

    if (error) {
        throw error;
    }

    return count ?? 0;

}


// ==================================================
// 15 - INDICADORES DO DASHBOARD
// ==================================================

async function carregarDashboard() {

    try {

        const [
            totalProdutos,
            totalAtivos,
            totalCategorias
        ] = await Promise.all([

            contarRegistros("produtos"),

            contarRegistros(
                "produtos",
                consulta => consulta.eq("ativo", true)
            ),

            contarRegistros("categorias")

        ]);

        elementos.totalProdutos.textContent =
            totalProdutos;

        elementos.totalProdutosAtivos.textContent =
            totalAtivos;

        elementos.totalCategorias.textContent =
            totalCategorias;

    } catch (erro) {

        console.error(
            "Erro ao carregar indicadores:",
            erro
        );

        mostrarMensagem(
            "Não foi possível carregar os indicadores.",
            "erro"
        );

    }

    elementos.totalEstoqueBaixo.textContent = "—";

    await carregarProdutosRecentes();

}


// ==================================================
// 16 - PRODUTOS RECENTES
// ==================================================

async function carregarProdutosRecentes() {

    try {

        const { data, error } = await supabase
            .from("produtos")
            .select("id, nome, preco, ativo")
            .order("id", { ascending: false })
            .limit(5);

        if (error) {
            throw error;
        }

        elementos.produtosRecentes.replaceChildren();

        if (!data?.length) {

            elementos.produtosRecentes.append(
                criarElemento(
                    "p",
                    "Nenhum produto cadastrado."
                )
            );

            return;

        }

        data.forEach(produto => {

            const item = criarElemento(
                "p",
                `${produto.nome} — ${formatarPreco(produto.preco)}`
            );

            elementos.produtosRecentes.append(item);

        });

    } catch (erro) {

        console.error(erro);

        elementos.produtosRecentes.textContent =
            "Não foi possível carregar os produtos.";

    }

}


// ==================================================
// 17 - CARREGAMENTO DAS CATEGORIAS
// ==================================================

async function carregarCategorias() {

    const { data, error } = await supabase
        .from("categorias")
        .select("id, nome, ativo")
        .order("nome");

    if (error) {
        throw error;
    }

    estado.categorias = data ?? [];

    preencherSelectCategorias();

}

function preencherSelectCategorias() {

    elementos.produtoCategoria.replaceChildren(
        new Option("Selecione uma categoria", "")
    );

    elementos.filtroCategoria.replaceChildren(
        new Option("Todas as categorias", "")
    );

    estado.categorias.forEach(categoria => {

        const nome = categoria.ativo
            ? categoria.nome
            : `${categoria.nome} (inativa)`;

        elementos.produtoCategoria.add(
            new Option(nome, categoria.id)
        );

        elementos.filtroCategoria.add(
            new Option(nome, categoria.id)
        );

    });

}


// ==================================================
// 18 - CARREGAMENTO DOS PRODUTOS
// ==================================================

async function carregarProdutos() {

    const produtos = [];
    const tamanhoPagina = 100;

    let inicio = 0;

    while (true) {

        const { data, error } = await supabase
            .from("produtos")
            .select(`
                id,
                categoria_id,
                nome,
                descricao,
                preco,
                preco_antigo,
                etiqueta,
                ativo,
                criado_em,
                atualizado_em,
                produto_imagens (
                    id,
                    url,
                    caminho_storage,
                    principal,
                    ordem,
                    texto_alternativo
                )
            `)
            .order("id", { ascending: false })
            .range(
                inicio,
                inicio + tamanhoPagina - 1
            );

        if (error) {
            throw error;
        }

        produtos.push(...(data ?? []));

        if (!data || data.length < tamanhoPagina) {
            break;
        }

        inicio += tamanhoPagina;

    }

    estado.produtos = produtos;

    renderizarProdutos();
    preencherSelectProdutos();

}


// ==================================================
// 19 - SELETORES AUXILIARES DE PRODUTOS
// ==================================================

function preencherSelectProdutos() {

    const seletores = [
        elementos.fotoProduto,
        elementos.estoqueProduto
    ];

    seletores.forEach(select => {

        if (!select) {
            return;
        }

        const valorAnterior = select.value;

        select.replaceChildren(
            new Option("Selecione um produto", "")
        );

        estado.produtos.forEach(produto => {

            select.add(
                new Option(produto.nome, produto.id)
            );

        });

        select.value = valorAnterior;

        if (select.selectedIndex === -1) {
            select.selectedIndex = 0;
        }

    });

}


// ==================================================
// 20 - PESQUISA E FILTROS
// ==================================================

function obterProdutosFiltrados() {

    const pesquisa = normalizarTexto(
        elementos.pesquisaProdutos.value
    );

    const categoria = elementos.filtroCategoria.value;
    const status = elementos.filtroStatus.value;

    return estado.produtos.filter(produto => {

        const correspondePesquisa =
            normalizarTexto(produto.nome).includes(pesquisa)
            ||
            normalizarTexto(produto.descricao).includes(pesquisa);

        const correspondeCategoria =
            !categoria ||
            String(produto.categoria_id) === categoria;

        const correspondeStatus =
            status === "" ||
            String(produto.ativo) === status;

        return (
            correspondePesquisa &&
            correspondeCategoria &&
            correspondeStatus
        );

    });

}


// ==================================================
// 21 - RENDERIZAÇÃO DA TABELA DE PRODUTOS
// ==================================================

function renderizarProdutos() {

    const produtos = obterProdutosFiltrados();

    elementos.listaProdutos.replaceChildren();

    if (!produtos.length) {

        const linha = document.createElement("tr");

        const coluna = criarElemento(
            "td",
            "Nenhum produto encontrado."
        );

        coluna.colSpan = 6;

        linha.append(coluna);
        elementos.listaProdutos.append(linha);

        return;

    }

    produtos.forEach(produto => {

        const linha = document.createElement("tr");

        const categoria = estado.categorias.find(item =>
            String(item.id) === String(produto.categoria_id)
        );

        // Fotografia principal.

        const foto = criarElemento("td", "—");

        const imagens = produto.produto_imagens || [];

        const imagem = imagens.find(item => item.principal)
            || [...imagens].sort(
                (a, b) => a.ordem - b.ordem
            )[0];

        if (imagem) {

            const img = document.createElement("img");

            img.src = imagem.url;
            img.alt = imagem.texto_alternativo || produto.nome;
            img.loading = "lazy";

            img.style.width = "65px";
            img.style.height = "75px";
            img.style.objectFit = "cover";
            img.style.borderRadius = "8px";

            foto.replaceChildren(img);

        }

        // Nome.

        const nome = criarElemento(
            "td",
            produto.nome
        );

        // Categoria.

        const colunaCategoria = criarElemento(
            "td",
            categoria?.nome || "Categoria indisponível"
        );

        // Preço.

        const preco = criarElemento(
            "td",
            formatarPreco(produto.preco)
        );

        // Status.

        const status = document.createElement("td");

        const indicador = criarElemento(
            "span",
            produto.ativo ? "Ativo" : "Inativo",
            produto.ativo ? "status-ativo" : "status-inativo"
        );

        status.append(indicador);

        // Ações.

        const acoes = document.createElement("td");

        const grupoAcoes = document.createElement("div");

        grupoAcoes.className = "acoes-tabela";

        const editar = criarBotao(
            "Editar",
            "botao-secundario",
            () => editarProduto(produto.id)
        );

        const alternar = criarBotao(
            produto.ativo ? "Desativar" : "Ativar",
            "botao-secundario",
            () => solicitarAlteracaoStatus(produto)
        );

        const excluir = criarBotao(
            "Excluir",
            "botao-perigo",
            () => solicitarExclusaoProduto(produto)
        );

        grupoAcoes.append(
            editar,
            alternar,
            excluir
        );

        acoes.append(grupoAcoes);

        linha.append(
            foto,
            nome,
            colunaCategoria,
            preco,
            status,
            acoes
        );

        elementos.listaProdutos.append(linha);

    });

}


// ==================================================
// 22 - LIMPEZA DO FORMULÁRIO
// ==================================================

function limparFormularioProduto() {

    elementos.formProduto.reset();

    elementos.produtoId.value = "";
    elementos.produtoAtivo.value = "false";

    elementos.previewFotos.replaceChildren();
    elementos.fotosExistentes.replaceChildren();

    elementos.tituloFormularioProduto.textContent =
        "Novo produto";

    elementos.salvarProduto.textContent =
        "Salvar produto";

    elementos.salvarProduto.disabled =
        !estado.dadosCarregados || estado.salvandoProduto;

    atualizarContadorFotos();

}

function abrirNovoProduto() {

    if (estado.salvandoProduto) {
        return;
    }

    limparFormularioProduto();

    abrirSecao("novo-produto");

}


// ==================================================
// 23 - VALIDAÇÃO DOS DADOS
// ==================================================

function obterDadosFormulario() {

    const nome = elementos.produtoNome.value.trim();

    const categoria = elementos.produtoCategoria.value;

    const precoTexto = elementos.produtoPreco.value;

    const precoAntigoTexto =
        elementos.produtoPrecoAntigo.value;

    const preco = Number(precoTexto);

    const precoAntigo = precoAntigoTexto === ""
        ? null
        : Number(precoAntigoTexto);

    if (!nome) {
        throw new Error("Informe o nome do produto.");
    }

    if (!estado.categorias.some(item =>
        String(item.id) === categoria
    )) {
        throw new Error("Selecione uma categoria válida.");
    }

    if (
        precoTexto === "" ||
        !Number.isFinite(preco) ||
        preco < 0
    ) {
        throw new Error("Informe um preço válido.");
    }

    if (
        precoAntigo !== null &&
        (
            !Number.isFinite(precoAntigo) ||
            precoAntigo <= preco
        )
    ) {

        throw new Error(
            "O preço anterior deve ser maior " +
            "que o preço atual."
        );

    }

    return {

        nome,

        categoria_id: categoria,

        descricao:
            elementos.produtoDescricao.value.trim(),

        preco,

        preco_antigo: precoAntigo,

        etiqueta:
            elementos.produtoEtiqueta.value || null,

        ativo:
            elementos.produtoAtivo.value === "true"

    };

}


// ==================================================
// 24 - CADASTRO E ATUALIZAÇÃO DE PRODUTOS
// ==================================================

async function salvarProduto(evento) {

    evento.preventDefault();

    if (
        estado.salvandoProduto ||
        !estado.dadosCarregados
    ) {
        return;
    }

    if (!elementos.formProduto.reportValidity()) {
        return;
    }

    let gravado = false;

    try {

        const dados = obterDadosFormulario();

        const arquivos = Array.from(
            elementos.produtoFotos.files
        );

        const id = elementos.produtoId.value;

        // Bloqueia cliques duplicados.

        estado.salvandoProduto = true;

        elementos.salvarProduto.disabled = true;
        elementos.cancelarProduto.disabled = true;
        elementos.produtoFotos.disabled = true;

        elementos.salvarProduto.textContent =
            "Verificando fotografias...";

        // Consulta a quantidade real no Supabase.

        const quantidadeExistente = id
            ? await contarRegistros(
                "produto_imagens",
                consulta => consulta.eq("produto_id", id)
            )
            : 0;

        validarFotografias(
            arquivos,
            quantidadeExistente
        );

        elementos.salvarProduto.textContent =
            "Salvando...";

        let consulta;

        if (id) {

            consulta = supabase
                .from("produtos")
                .update({
                    ...dados,
                    atualizado_em: new Date().toISOString()
                })
                .eq("id", id);

        } else {

            consulta = supabase
                .from("produtos")
                .insert(dados);

        }

        const {
            data: produtoSalvo,
            error
        } = await consulta
            .select("id")
            .single();

        if (error) {
            throw error;
        }

        gravado = true;

        elementos.produtoId.value = produtoSalvo.id;

        if (arquivos.length) {

            elementos.salvarProduto.textContent =
                "Enviando fotografias...";

            await enviarFotosProduto(
                produtoSalvo.id,
                arquivos,
                dados.nome
            );

        }

        await carregarProdutos();
        await carregarDashboard();

        limparFormularioProduto();

        estado.salvandoProduto = false;

        abrirSecao("produtos");

        mostrarMensagem(
            id
                ? "Produto atualizado com sucesso!"
                : "Produto cadastrado com sucesso!"
        );

    } catch (erro) {

        console.error(
            "Erro ao salvar produto:",
            erro
        );

        if (gravado) {

            // Evita repetir fotografias já enviadas
            // caso uma parte do upload tenha falhado.

            elementos.produtoFotos.value = "";
            elementos.previewFotos.replaceChildren();

            try {

                await carregarProdutos();
                await carregarDashboard();

                renderizarFotosExistentes();

            } catch (erroAtualizacao) {

                console.error(
                    "Erro ao atualizar a lista:",
                    erroAtualizacao
                );

            }

            mostrarMensagem(
                "Produto salvo, mas houve uma falha posterior. " +
                "Confira as fotografias cadastradas antes de reenviar. " +
                (erro.message || ""),
                "erro"
            );

        } else {

            mostrarMensagem(
                erro.message ||
                "Não foi possível salvar o produto.",
                "erro"
            );

        }

    } finally {

        estado.salvandoProduto = false;

        elementos.salvarProduto.disabled =
            !estado.dadosCarregados;

        elementos.cancelarProduto.disabled = false;

        elementos.salvarProduto.textContent =
            "Salvar produto";

        atualizarContadorFotos();

    }

}


// ==================================================
// 25 - EDIÇÃO DE PRODUTOS
// ==================================================

function editarProduto(id) {

    if (estado.salvandoProduto) {
        return;
    }

    const produto = estado.produtos.find(item =>
        String(item.id) === String(id)
    );

    if (!produto) {

        mostrarMensagem(
            "Produto não encontrado.",
            "erro"
        );

        return;

    }

    limparFormularioProduto();

    elementos.produtoId.value = produto.id;

    elementos.produtoNome.value = produto.nome;

    elementos.produtoCategoria.value =
        produto.categoria_id;

    elementos.produtoDescricao.value =
        produto.descricao || "";

    elementos.produtoPreco.value =
        produto.preco;

    elementos.produtoPrecoAntigo.value =
        produto.preco_antigo ?? "";

    elementos.produtoEtiqueta.value =
        produto.etiqueta || "";

    elementos.produtoAtivo.value =
        String(produto.ativo);

    elementos.tituloFormularioProduto.textContent =
        "Editar produto";

    renderizarFotosExistentes();

    atualizarContadorFotos();

    abrirSecao("novo-produto");

    elementos.tituloPagina.textContent =
        "Editar produto";

}


// ==================================================
// 26 - MODAL DE CONFIRMAÇÃO
// ==================================================

function solicitarConfirmacao(mensagem, operacao) {

    if (estado.salvandoProduto) {
        return;
    }

    estado.operacaoConfirmada = operacao;

    elementos.mensagemConfirmacao.textContent =
        mensagem;

    elementos.modalConfirmacao.showModal();

}

function cancelarConfirmacao() {

    estado.operacaoConfirmada = null;

    elementos.modalConfirmacao.close();

}

async function confirmarOperacao() {

    const operacao = estado.operacaoConfirmada;

    estado.operacaoConfirmada = null;

    elementos.modalConfirmacao.close();

    if (typeof operacao === "function") {
        await operacao();
    }

}


// ==================================================
// 27 - ATIVAR E DESATIVAR PRODUTOS
// ==================================================

function solicitarAlteracaoStatus(produto) {

    const novoStatus = !produto.ativo;

    const acao = novoStatus
        ? "ativar"
        : "desativar";

    solicitarConfirmacao(
        `Deseja ${acao} o produto "${produto.nome}"?`,
        () => alterarStatusProduto(
            produto.id,
            novoStatus
        )
    );

}

async function alterarStatusProduto(id, ativo) {

    let gravado = false;

    try {

        const { error } = await supabase
            .from("produtos")
            .update({
                ativo,
                atualizado_em: new Date().toISOString()
            })
            .eq("id", id)
            .select("id")
            .single();

        if (error) {
            throw error;
        }

        gravado = true;

        await carregarProdutos();
        await carregarDashboard();

        mostrarMensagem(
            ativo
                ? "Produto ativado com sucesso!"
                : "Produto desativado com sucesso!"
        );

    } catch (erro) {

        console.error(erro);

        mostrarMensagem(
            gravado
                ? "Status alterado. Recarregue a página."
                : "Não foi possível alterar o status.",
            "erro"
        );

    }

}


// ==================================================
// 28 - EXCLUSÃO DE PRODUTOS
// ==================================================

function solicitarExclusaoProduto(produto) {

    solicitarConfirmacao(

        `Deseja excluir definitivamente "${produto.nome}"? ` +
        "Essa operação não poderá ser desfeita.",

        () => excluirProduto(produto.id)

    );

}

async function excluirProduto(id) {

    let excluido = false;

    try {

        const [
            totalFotos,
            totalVariacoes
        ] = await Promise.all([

            contarRegistros(
                "produto_imagens",
                consulta => consulta.eq("produto_id", id)
            ),

            contarRegistros(
                "produto_variacoes",
                consulta => consulta.eq("produto_id", id)
            )

        ]);

        // Proteção contra exclusão acidental.

        if (totalFotos || totalVariacoes) {

            mostrarMensagem(
                "Este produto possui fotografias ou " +
                "variações. Desative-o em vez de excluir.",
                "erro"
            );

            return;

        }

        const { error } = await supabase
            .from("produtos")
            .delete()
            .eq("id", id)
            .select("id")
            .single();

        if (error) {
            throw error;
        }

        excluido = true;

        await carregarProdutos();
        await carregarDashboard();

        mostrarMensagem(
            "Produto excluído com sucesso!"
        );

    } catch (erro) {

        console.error(erro);

        mostrarMensagem(
            excluido
                ? "Produto excluído. Recarregue a página."
                : "Não foi possível excluir o produto.",
            "erro"
        );

    }

}


// ==================================================
// 29 - EVENTOS DO PAINEL
// ==================================================

function navegarPara(nomeSecao) {

    if (estado.salvandoProduto) {
        return;
    }

    if (nomeSecao === "novo-produto") {
        abrirNovoProduto();
    } else {
        abrirSecao(nomeSecao);
    }

}

function configurarEventos() {

    document.querySelectorAll("[data-secao]")
        .forEach(botao => {

            botao.addEventListener(
                "click",
                () => navegarPara(botao.dataset.secao)
            );

        });

    document.querySelectorAll("[data-abrir-secao]")
        .forEach(botao => {

            botao.addEventListener(
                "click",
                () => navegarPara(botao.dataset.abrirSecao)
            );

        });

    elementos.botaoMenu.addEventListener(
        "click",
        alternarMenu
    );

    elementos.sobreposicaoMenu.addEventListener(
        "click",
        fecharMenu
    );

    elementos.botaoSair.addEventListener(
        "click",
        sairDaConta
    );

    elementos.formProduto.addEventListener(
        "submit",
        salvarProduto
    );

    elementos.pesquisaProdutos.addEventListener(
        "input",
        renderizarProdutos
    );

    elementos.filtroCategoria.addEventListener(
        "change",
        renderizarProdutos
    );

    elementos.filtroStatus.addEventListener(
        "change",
        renderizarProdutos
    );

    elementos.cancelarConfirmacao.addEventListener(
        "click",
        cancelarConfirmacao
    );

    elementos.confirmarOperacao.addEventListener(
        "click",
        confirmarOperacao
    );

    elementos.modalConfirmacao.addEventListener(
        "close",
        () => {
            estado.operacaoConfirmada = null;
        }
    );

    document.addEventListener(
        "keydown",
        evento => {

            if (evento.key === "Escape") {
                fecharMenu();
            }

        }
    );

    supabase.auth.onAuthStateChange(evento => {

        if (evento === "SIGNED_OUT") {

            elementos.painelAdmin.hidden = true;

            voltarParaLogin();

        }

    });

}


// ==================================================
// 30 - INICIALIZAÇÃO DO PAINEL
// ==================================================

async function inicializarPainel() {

    const autorizado = await verificarAcesso();

    if (!autorizado) {
        return;
    }

    configurarEventos();
    configurarFotografias();

    liberarPainel();

    abrirSecao("dashboard");

    elementos.previewFotos.replaceChildren();

    try {

        await carregarCategorias();

        await carregarProdutos();

        estado.dadosCarregados = true;

        limparFormularioProduto();

        await carregarDashboard();

        console.info(
            "Eleganza: painel administrativo iniciado."
        );

    } catch (erro) {

        console.error(
            "Erro ao inicializar os dados:",
            erro
        );

        mostrarMensagem(
            "Não foi possível carregar os dados. " +
            "Atualize a página para tentar novamente.",
            "erro"
        );

    }

}


// ==================================================
// 31 - GERENCIAMENTO DE FOTOGRAFIAS
// ==================================================


// --------------------------------------------------
// 31.1 - CONFIGURAÇÕES
// --------------------------------------------------

const formatosPermitidos = [
    "image/jpeg",
    "image/png",
    "image/webp"
];

// Limite de tamanho: 5 MB por fotografia.

const limiteFotografia = 5 * 1024 * 1024;

// Limite total: 5 fotografias por produto.

const limiteFotosPorProduto = 5;


// --------------------------------------------------
// 31.2 - OBTER FOTOGRAFIAS EXISTENTES
// --------------------------------------------------

function obterFotosExistentes() {

    const id = elementos.produtoId.value;

    if (!id) {
        return [];
    }

    const produto = estado.produtos.find(item =>
        String(item.id) === String(id)
    );

    return [...(produto?.produto_imagens || [])]
        .sort((a, b) => {

            const diferencaPrincipal =
                Number(Boolean(b.principal)) -
                Number(Boolean(a.principal));

            return diferencaPrincipal ||
                Number(a.ordem) - Number(b.ordem);

        });

}


// --------------------------------------------------
// 31.3 - VALIDAÇÃO DAS FOTOGRAFIAS
// --------------------------------------------------

function validarFotografias(
    arquivos,
    quantidadeExistente = 0
) {

    if (
        arquivos.length > 0 &&
        quantidadeExistente + arquivos.length >
        limiteFotosPorProduto
    ) {

        throw new Error(

            `Cada produto permite até ${limiteFotosPorProduto} fotografias. ` +

            `Fotografias existentes: ${quantidadeExistente}. ` +

            `Novas fotografias: ${arquivos.length}.`

        );

    }

    for (const arquivo of arquivos) {

        if (!formatosPermitidos.includes(arquivo.type)) {

            throw new Error(
                `Formato inválido: ${arquivo.name}. ` +
                "Use JPG, PNG ou WebP."
            );

        }

        if (
            arquivo.size > limiteFotografia ||
            arquivo.size === 0
        ) {

            throw new Error(
                `Arquivo vazio ou acima de 5 MB: ${arquivo.name}`
            );

        }

    }

}


// --------------------------------------------------
// 31.4 - CONTADOR DE FOTOGRAFIAS
// --------------------------------------------------

function atualizarContadorFotos() {

    const existentes = obterFotosExistentes().length;

    const novas = elementos.produtoFotos.files?.length || 0;

    const total = existentes + novas;

    const disponiveis = Math.max(
        0,
        limiteFotosPorProduto - total
    );

    let contador = document.getElementById(
        "contadorFotosProduto"
    );

    if (!contador) {

        contador = document.createElement("p");

        contador.id = "contadorFotosProduto";

        contador.setAttribute("aria-live", "polite");

        contador.style.marginTop = "10px";
        contador.style.marginBottom = "10px";
        contador.style.fontSize = "13px";
        contador.style.fontWeight = "600";

        elementos.produtoFotos.insertAdjacentElement(
            "afterend",
            contador
        );

    }

    contador.textContent =
        `${total} de ${limiteFotosPorProduto} fotografias. ` +
        `${disponiveis} vaga(s) disponível(is).`;

    contador.style.color =
        total >= limiteFotosPorProduto
            ? "#94505b"
            : "#218c55";

    elementos.produtoFotos.disabled =
        estado.salvandoProduto ||
        existentes >= limiteFotosPorProduto;

}


// --------------------------------------------------
// 31.5 - EXIBIR FOTOGRAFIAS CADASTRADAS
// --------------------------------------------------

function renderizarFotosExistentes() {

    const container = elementos.fotosExistentes;

    container.replaceChildren();

    const imagens = obterFotosExistentes();

    if (!imagens.length) {

        container.append(
            criarElemento(
                "p",
                "Nenhuma fotografia cadastrada."
            )
        );

        atualizarContadorFotos();

        return;

    }

    const titulo = criarElemento(
        "p",
        "Fotografias cadastradas"
    );

    titulo.style.fontWeight = "600";
    titulo.style.marginBottom = "12px";

    const grade = document.createElement("div");

    grade.style.display = "flex";
    grade.style.flexWrap = "wrap";
    grade.style.gap = "12px";

    imagens.forEach((foto, indice) => {

        const bloco = document.createElement("div");

        bloco.style.width = "120px";

        const imagem = document.createElement("img");

        imagem.src = foto.url;

        imagem.alt =
            foto.texto_alternativo ||
            `Fotografia ${indice + 1}`;

        imagem.loading = "lazy";

        imagem.style.width = "120px";
        imagem.style.height = "150px";
        imagem.style.objectFit = "cover";
        imagem.style.borderRadius = "8px";

        const legenda = criarElemento(
            "p",
            foto.principal
                ? "★ Foto principal"
                : `Foto ${indice + 1}`
        );

        legenda.style.fontSize = "12px";
        legenda.style.textAlign = "center";

        legenda.style.color =
            foto.principal ? "#94505b" : "#777070";

        bloco.append(imagem, legenda);

        grade.append(bloco);

    });

    container.append(titulo, grade);

    atualizarContadorFotos();

}


// --------------------------------------------------
// 31.6 - PRÉ-VISUALIZAÇÃO DE NOVAS FOTOGRAFIAS
// --------------------------------------------------

function visualizarFotografias() {

    elementos.previewFotos.replaceChildren();

    const arquivos = Array.from(
        elementos.produtoFotos.files
    );

    const quantidadeExistente =
        obterFotosExistentes().length;

    try {

        validarFotografias(
            arquivos,
            quantidadeExistente
        );

    } catch (erro) {

        elementos.produtoFotos.value = "";

        mostrarMensagem(
            erro.message,
            "erro"
        );

        atualizarContadorFotos();

        return;

    }

    elementos.previewFotos.style.display = "flex";
    elementos.previewFotos.style.flexWrap = "wrap";
    elementos.previewFotos.style.gap = "12px";

    for (const arquivo of arquivos) {

        const bloco = document.createElement("div");

        const imagem = document.createElement("img");

        const legenda = document.createElement("p");

        const url = URL.createObjectURL(arquivo);

        imagem.onload = () => URL.revokeObjectURL(url);

        imagem.onerror = () => URL.revokeObjectURL(url);

        imagem.src = url;
        imagem.alt = arquivo.name;

        imagem.style.width = "120px";
        imagem.style.height = "150px";
        imagem.style.objectFit = "cover";
        imagem.style.borderRadius = "8px";

        legenda.textContent = arquivo.name;

        legenda.style.fontSize = "11px";
        legenda.style.maxWidth = "120px";
        legenda.style.overflowWrap = "anywhere";

        bloco.append(imagem, legenda);

        elementos.previewFotos.append(bloco);

    }

    atualizarContadorFotos();

}


// --------------------------------------------------
// 31.7 - ENVIO DE FOTOGRAFIAS AO SUPABASE
// --------------------------------------------------

async function enviarFotosProduto(
    produtoId,
    arquivos,
    nomeProduto
) {

    validarFotografias(arquivos);

    const {
        data: existentes,
        error: erroConsulta
    } = await supabase

        .from("produto_imagens")

        .select("id, principal, ordem")

        .eq("produto_id", produtoId)

        .order("ordem", {
            ascending: false
        });

    if (erroConsulta) {
        throw erroConsulta;
    }

    // Segunda validação antes do upload.

    validarFotografias(
        arquivos,
        existentes?.length ?? 0
    );

    let ordem = existentes?.length
        ? Number(existentes[0].ordem) + 1
        : 0;

    let possuiPrincipal =
        existentes?.some(item => item.principal) || false;

    const extensoes = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp"
    };

    let enviadas = 0;

    for (const arquivo of arquivos) {

        elementos.salvarProduto.textContent =
            `Enviando foto ${enviadas + 1} de ${arquivos.length}...`;

        const extensao = extensoes[arquivo.type];

        const caminho =
            `${produtoId}/${crypto.randomUUID()}.${extensao}`;

        // Upload do arquivo.

        const { error: erroUpload } = await supabase
            .storage
            .from("produtos")
            .upload(caminho, arquivo, {

                cacheControl: "3600",

                contentType: arquivo.type,

                upsert: false

            });

        if (erroUpload) {
            throw erroUpload;
        }

        // Obter endereço público.

        const { data: endereco } = supabase
            .storage
            .from("produtos")
            .getPublicUrl(caminho);

        // Registrar fotografia no banco de dados.

        const { error: erroRegistro } = await supabase
            .from("produto_imagens")
            .insert({

                produto_id: produtoId,

                url: endereco.publicUrl,

                caminho_storage: caminho,

                texto_alternativo: nomeProduto,

                principal: !possuiPrincipal,

                ordem

            });

        // Remove arquivo se o registro falhar.

        if (erroRegistro) {

            const { error: erroLimpeza } = await supabase
                .storage
                .from("produtos")
                .remove([caminho]);

            if (erroLimpeza) {

                console.error(
                    "Falha ao limpar arquivo:",
                    erroLimpeza
                );

            }

            throw erroRegistro;

        }

        possuiPrincipal = true;

        ordem++;

        enviadas++;

    }

}


// --------------------------------------------------
// 31.8 - CONFIGURAÇÃO DO CAMPO DE FOTOGRAFIAS
// --------------------------------------------------

function configurarFotografias() {

    elementos.produtoFotos.disabled = false;

    elementos.produtoFotos.multiple = true;

    elementos.produtoFotos.accept =
        "image/jpeg,image/png,image/webp";

    elementos.produtoFotos.addEventListener(
        "change",
        visualizarFotografias
    );

    atualizarContadorFotos();

}


// ==================================================
// INICIAR APLICAÇÃO
// ==================================================

inicializarPainel();


// ==================================================
// FIM DO ARQUIVO
// ELEGANZA - FASHION STORE
// MODA FEMININA
// ==================================================
