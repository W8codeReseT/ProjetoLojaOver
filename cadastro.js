function mostrarDados(){

    let nome = document.getElementById("nome").value;
    let idade = document.getElementById("idade").value;
    let email = document.getElementById("email").value;
    let profissao = document.getElementById("profissao").value;
    let genero = document.getElementById("genero").value;

    // validação
    if(nome === "" || idade === "" || email === ""){

        alert("Preencha todos os campos");
        return;
    }

    // pega a div resultado
    let resultado = document.getElementById("resultado");

    // mostra a div
    resultado.style.display = "block";

    // escreve os dados
    resultado.innerHTML =
        "<h3>Dados do Usuário</h3>" +
        "<p><strong>Nome:</strong> " + nome + "</p>" +
        "<p><strong>Idade:</strong> " + idade + "</p>" +
        "<p><strong>Email:</strong> " + email + "</p>" +
        "<p><strong>Profissão:</strong> " + profissao + "</p>" +
        "<p><strong>Gênero:</strong> " + genero + "</p>";
}

function limparDados(){

    document.getElementById("nome").value = "";
    document.getElementById("idade").value = "";
    document.getElementById("email").value = "";
    document.getElementById("profissao").value = "";
    document.getElementById("genero").value = "";

    document.getElementById("resultado").style.display = "none";
}