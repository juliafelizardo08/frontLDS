const btnVoltar = document.getElementById("voltar");
const btnAvancar = document.getElementById("avancar");
const btnContinuar = document.getElementById("Continuar");

const cpf = document.getElementById("cpf");
const novaSenha = document.getElementById("novaSenha");
const confirmarSenha = document.getElementById("confirmarSenha");

const mensagem = document.getElementById("mensagem");


btnVoltar.addEventListener("click", () => {
    window.history.back();
});



btnAvancar.addEventListener("click", () => {
    window.history.forward();
});


btnContinuar.addEventListener("click", () => {

    mensagem.innerText = ""; 

    if (cpf.value.length !== 11) {
        mensagem.innerText = "CPF inválido!";
        mensagem.style.color = "red";
        return;
    }

    if (novaSenha.value === "" || confirmarSenha.value === "") {
        mensagem.innerText = "Preencha todos os campos!";
        mensagem.style.color = "red";
        return;
    }

    
    if (novaSenha.value !== confirmarSenha.value) {
        mensagem.innerText = "As senhas não são iguais!";
        mensagem.style.color = "red";
        return;
    }

    
    mensagem.innerText = "Senha alterada com sucesso!";
    mensagem.style.color = "green";

    setTimeout(() => {
       
        window.location.href = "login.html";
    }, 1500);
});
