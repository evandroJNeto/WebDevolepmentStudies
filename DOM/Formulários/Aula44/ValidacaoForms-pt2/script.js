document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("meuFormulario");

    formulario.addEventListener("submit", function (event) {
        resetarMensagensDeErro();

        const camposValidos = validarCamposObrigatorios();
        const senhasCoincidem = compararValores();

        if (!camposValidos || !senhasCoincidem) {
            event.preventDefault();
        }
    });

    function validarCamposObrigatorios() {
        const camposObrigatorios = document.querySelectorAll(".obrigatorio");
        let camposValidos = true;

        camposObrigatorios.forEach(function (campo) {
            if (campo.value.trim() === "") {
                exibirErro(campo, "Este campo é obrigatório.");
                camposValidos = false;
            }
        });

        return camposValidos;
    }

    function compararValores() {
        const senha = document.getElementById("senha");
        const confirmarSenha = document.getElementById("confirmarSenha");

        if (senha.value !== confirmarSenha.value) {
            exibirErro(confirmarSenha, "As senhas não coincidem.");
            return false;
        }

        return true;
    }

    function exibirErro(elemento, mensagem) {
        const mensagemErro = elemento.parentElement.querySelector(".error-message");

        mensagemErro.textContent = mensagem;
        mensagemErro.style.display = "inline-block";
    }

    function resetarMensagensDeErro() {
        const mensagensErro = document.querySelectorAll(".error-message");

        mensagensErro.forEach(function (mensagemErro) {
            mensagemErro.textContent = "";
            mensagemErro.style.display = "none";
        });
    }
});
