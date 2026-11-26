function mostrarAlerta(mensagem, tipo = "erro") {
    const alertaExistente = document.querySelector(".alerta-toast");
    if (alertaExistente) {
        alertaExistente.remove();
    }

    const toast = document.createElement("div");
    toast.className = `alerta-toast alerta-${tipo}`;
    toast.textContent = mensagem;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add("mostrar");
    });

    setTimeout(() => {
        toast.classList.remove("mostrar");
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/* Função para salvar o nome do usuário */
var dadosLista = [];
function salvarUser() {
    let nomeUser = document.getElementById("nomeUser").value;

    if (nomeUser.trim()) {
        dadosLista.push(nomeUser.trim());
        criaLista();
        console.log(dadosLista);
        document.getElementById("nomeUser").value = "";
        mostrarAlerta("Usuário salvo com sucesso!", "sucesso");
    } else {
        mostrarAlerta("Digite um nome para salvar!", "erro");
    }
}

/* Função para criar a lista de usuários */
function criaLista() {
    let tabela = document.getElementById("tabela").innerHTML = "<tr><th>Nome do Usuário</th><th>Ações</th></tr>";
    for (let i = 0; i <= (dadosLista.length - 1); i++) {
        tabela += "<tr><td>" + dadosLista[i] + "</td><td><button class='btn btn-success' onclick='editar(this.parentNode.parentNode.rowIndex)'>Editar</button> <button class='btn btn-danger' onclick='excluir(this.parentNode.parentNode.rowIndex)'>Excluir</button></td></tr>";
        document.getElementById("tabela").innerHTML = tabela;
    }
}

/* Função para Excluir a lista de usuários */
function excluir(i) {
    dadosLista.splice(i - 1, 1);
    document.getElementById("tabela").deleteRow(i);
    console.log(dadosLista);
}

/* Função para Editar a lista de usuários */
function editar(i) {
    const indice = i - 1;
    document.getElementById("nomeUser").value = dadosLista[indice];
    dadosLista.splice(indice, 1);
    criaLista();
    console.log(dadosLista);
    mostrarAlerta("Nome carregado para edição. Altere e clique em Salvar.", "info");
}