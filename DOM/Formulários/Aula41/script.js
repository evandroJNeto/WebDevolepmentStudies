document.addEventListener("DOMContentLoaded",function(){
    let formulario = document.getElementById("meuForms");
    formulario.addEventListener("submit",function () {
        alert("O formulário foi enviado");
    });
});
//Evento de Change
let campoTexto = document.getElementById("campoTexto");
campoTexto.addEventListener("change",function(){
    console.log("campo de texto foi alterado " + campoTexto.value);
});
//Manipulando arvore do DOM

//Evento de Focus
campoTexto.addEventListener("focus",function(){
    console.log("Campo de texto focado!");
})
//Blur
campoTexto.addEventListener("blur",function(){
    console.log("Campo de texto desfocado");
})