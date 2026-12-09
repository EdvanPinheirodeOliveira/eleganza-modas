
// =====================================================
// ELEGANZA - FASHION STORE
// AUTENTICAÇÃO ADMINISTRATIVA
// ARQUIVO: admin/auth.js
// =====================================================


// =====================================================
// 01 - IMPORTAÇÃO DO SUPABASE
// =====================================================

import { supabase } from "../config/supabase.js";


// =====================================================
// 02 - ELEMENTOS DO FORMULÁRIO
// =====================================================

const formLogin = document.getElementById("formLogin");

const email = document.getElementById("email");

const senha = document.getElementById("senha");

const alternarSenha = document.getElementById("alternarSenha");

const mensagemLogin = document.getElementById("mensagemLogin");

const botaoLogin = document.getElementById("botaoLogin");


// =====================================================
// 03 - CONTROLE DO FORMULÁRIO
// =====================================================

let processando = true;

function atualizarBotao() {

    botaoLogin.disabled =
        processando ||
        !email.validity.valid ||
        senha.value.length === 0;

}

function definirCarregamento(estado) {

    processando = estado;

    email.disabled = estado;

    senha.disabled = estado;

    alternarSenha.disabled = estado;

    botaoLogin.textContent = estado
        ? "Verificando acesso..."
        : "Entrar no painel";

    atualizarBotao();

}


// =====================================================
// 04 - MENSAGENS DO SISTEMA
// =====================================================

function mostrarMensagem(texto, tipo = "erro") {

    mensagemLogin.hidden = false;

    mensagemLogin.textContent = texto;

    mensagemLogin.classList.remove(
        "erro",
        "sucesso"
    );

    mensagemLogin.classList.add(tipo);

    mensagemLogin.style.color =
        tipo === "sucesso"
            ? "#218c55"
            : "#b42318";

}

function limparMensagem() {

    mensagemLogin.hidden = true;

    mensagemLogin.textContent = "";

    mensagemLogin.classList.remove(
        "erro",
        "sucesso"
    );

}


// =====================================================
// 05 - MOSTRAR OU OCULTAR SENHA
// =====================================================

alternarSenha.addEventListener("click", () => {

    const senhaVisivel = senha.type === "text";

    senha.type = senhaVisivel
        ? "password"
        : "text";

    alternarSenha.textContent = senhaVisivel
        ? "Mostrar"
        : "Ocultar";

    alternarSenha.setAttribute(
        "aria-label",
        senhaVisivel
            ? "Mostrar senha"
            : "Ocultar senha"
    );

    alternarSenha.setAttribute(
        "aria-pressed",
        String(!senhaVisivel)
    );

});


// =====================================================
// 06 - VALIDAÇÃO DOS CAMPOS
// =====================================================

email.addEventListener("input", () => {

    limparMensagem();

    atualizarBotao();

});

senha.addEventListener("input", () => {

    limparMensagem();

    atualizarBotao();

});


// =====================================================
// 07 - VERIFICAR PERMISSÃO ADMINISTRATIVA
// =====================================================

async function verificarAdministrador() {

    const { data, error } = await supabase.rpc(
        "eh_administrador"
    );

    if (error) {

        throw error;

    }

    return data === true;

}


// =====================================================
// 08 - ENCERRAR SESSÃO LOCAL
// =====================================================

async function encerrarSessao() {

    const { error } = await supabase.auth.signOut({
        scope: "local"
    });

    if (error) {

        throw error;

    }

}


// =====================================================
// 09 - REDIRECIONAMENTO PARA O PAINEL
// =====================================================

function acessarPainel() {

    window.location.replace("./painel.html");

}


// =====================================================
// 10 - VERIFICAR SESSÃO EXISTENTE
// =====================================================

async function verificarSessao() {

    definirCarregamento(true);

    let redirecionando = false;

    try {

        const { data, error } =
            await supabase.auth.getSession();

        if (error) {

            throw error;

        }

        if (!data.session) {

            return;

        }

        const administrador =
            await verificarAdministrador();

        if (!administrador) {

            await encerrarSessao();

            mostrarMensagem(
                "Esta conta não possui permissão administrativa."
            );

            return;

        }

        redirecionando = true;

        acessarPainel();

    } catch (error) {

        console.error(
            "Erro ao verificar sessão:",
            error
        );

        mostrarMensagem(
            "Não foi possível verificar sua sessão."
        );

    } finally {

        if (!redirecionando) {

            definirCarregamento(false);

        }

    }

}


// =====================================================
// 11 - REALIZAR LOGIN
// =====================================================

formLogin.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (processando) {

        return;

    }

    limparMensagem();

    const emailInformado = email.value.trim();

    const senhaInformada = senha.value;

    if (!emailInformado || !senhaInformada) {

        mostrarMensagem(
            "Preencha o e-mail e a senha."
        );

        return;

    }

    definirCarregamento(true);

    let autenticado = false;

    let redirecionando = false;

    try {

        // AUTENTICAR NO SUPABASE

        const { data, error } =
            await supabase.auth.signInWithPassword({

                email: emailInformado,

                password: senhaInformada

            });

        if (error) {

            mostrarMensagem(
                "Não foi possível entrar. Verifique seus dados e tente novamente."
            );

            return;

        }

        if (!data.session) {

            mostrarMensagem(
                "Não foi possível iniciar a sessão."
            );

            return;

        }

        autenticado = true;


        // VERIFICAR PERMISSÃO ADMINISTRATIVA

        const administrador =
            await verificarAdministrador();

        if (!administrador) {

            await encerrarSessao();

            autenticado = false;

            mostrarMensagem(
                "Acesso negado. Esta conta não possui permissão administrativa."
            );

            return;

        }


        // LOGIN AUTORIZADO

        mostrarMensagem(
            "Login realizado com sucesso!",
            "sucesso"
        );

        redirecionando = true;

        acessarPainel();

    } catch (error) {

        console.error(
            "Erro durante a autenticação:",
            error
        );

        if (autenticado) {

            try {

                await encerrarSessao();

            } catch (erroSessao) {

                console.error(
                    "Erro ao encerrar sessão:",
                    erroSessao
                );

            }

        }

        mostrarMensagem(
            "Não foi possível verificar seu acesso. Tente novamente."
        );

    } finally {

        senha.value = "";

        if (!redirecionando) {

            definirCarregamento(false);

        }

    }

});


// =====================================================
// 12 - INICIALIZAÇÃO DA AUTENTICAÇÃO
// =====================================================

verificarSessao();


// =====================================================
// FIM DO ARQUIVO
// ELEGANZA - FASHION STORE
// =====================================================
