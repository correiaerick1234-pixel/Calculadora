// referencias para o campo da tela (display)

const tela = document.getElementById("tela")

//função para adicionar valor
function adicionarValor(valor){
    tela.value += valor
}

// limpra toda a tela
function limpraTela(){
    tela.value = ""
}

// Apagar o ultimo numero
function apagarUltimo(){
    tela.value = tela.value.slice(0, -1)
}

//Calcular Resultado
function calcularResultado(){
    //tenta calcular
    try {
        tela.value = eval(tela.value)

    }catch(erro){
        tela.value = "ERRO"
    }

}

document.addEventListener("keydown", function(evento){
    const tecla = evento.key;

    if ("0123456789+-*/.".includes(tecla)){
        adicionarValor(tecla)
    }

    if (tecla === "Enter" || tecla === "="){
        calcularResultado();
    }

    if (tecla === "Backspace"){
        apagarUltimo()
    }

    if (tecla === "space"){
        limpraTela()
    }
})