function fazerLogin(event){

    event.preventDefault();

    let usuario = document.getElementById("nome").value;
    let senha = document.getElementById("senha").value;

    if(usuario === "admin" && senha === "321"){

        window.location.href = "cadastro1.html";

    } else {

        alert("Usuário ou senha incorretos");

    }
}