const btnVoltar = document.getElementById("voltar");
const btnAvancar = document.getElementById("avancar");
const btnContinuar = document.getElementById("Continuar");

const selectProduto = document.getElementById("produto");
const inputQuantidade = document.getElementById("quantidade");
const selectTipo = document.getElementById("tipoMovimentacao");
const btnRegistrar = document.getElementById("btnRegistrar");
const mensagem = document.getElementById("mensagem");

selectTipo.innerHTML = `
    <option value="">Tipo de movimentação</option>
    <option value="Entrada">Entrada</option>
    <option value="Saida">Saída</option>
`;


btnRegistrar.addEventListener("click", () => {

    mensagem.innerText = ""; 

   
    if (selectProduto.value === "") {
        mensagem.innerText = "Selecione um produto!";
        mensagem.style.color = "red";
        return;
    }

    if (inputQuantidade.value === "" || inputQuantidade.value <= 0) {
        mensagem.innerText = "Informe uma quantidade válida!";
        mensagem.style.color = "red";
        return;
    }

    if (selectTipo.value === "") {
        mensagem.innerText = "Selecione o tipo de movimentação!";
        mensagem.style.color = "red";
        return;
    }

    mensagem.innerText = "Movimentação registrada com sucesso!";
    mensagem.style.color = "green";


    console.log({
        produto: selectProduto.value,
        quantidade: inputQuantidade.value,
        tipo: selectTipo.value
    });

});
