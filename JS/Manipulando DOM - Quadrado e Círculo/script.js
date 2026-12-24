//Aulas de manipulação de DOM
const lista = document.getElementById("list");
function addItem(){
    const lista = document.getElementById("list");
    const novaLi = document.createElement("li");
    novaLi.textContent = "Novo item:";

    lista.appendChild(novaLi);
}
function removeItem(){
    const ultimoItem = lista.lastElementChild;

    lista.removeChild(ultimoItem); //remove de baixo para cima
}
let meuElemento = document.getElementById("meu-elemento");
function tornarCirculo(){
    meuElemento.classList.add("circle");
    meuElemento.classList.remove("square");
}
function tornarQuadrado(){
    meuElemento.classList.add("square");
    meuElemento.classList.remove("circle");
}
function verificarClasse(){
    console.log(meuElemento.className);
}
/* muito util e não precisa de if/else 
    como eu pensei que poderia precisar*/
function alternarFormato(){
    meuElemento.classList.toggle("circle");
    meuElemento.classList.toggle("square");
}

function verificarClasse(){
    if(meuElemento.classList.contains("circle")){
        console.log("O elemento possui a classe circulo")
    }else{
        console.log("O elemento possui a classe square");
    }
}