const dataInicio = new Date("2025-11-07"); // MUDE AQUI

function atualizarContador() {
    const hoje = new Date();
    const diferenca = hoje - dataInicio;

    const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

    document.getElementById("dias").innerText = dias;
}

atualizarContador();


