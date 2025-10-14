// === Array global que guarda os nomes ===
let listaDeNomes = [];

// === Função: Adicionar aluno ===
function adicionarAluno() {
  const input = document.getElementById("nomeAluno");
  const nome = input.value.trim();
  const mensagem = document.getElementById("mensagem");
  const botaoAdicionar = document.getElementById("btnAdicionar");

  // Limpa mensagens anteriores
  mensagem.textContent = "";

  // Verifica se o campo está vazio
  if (nome === "") {
    mensagem.textContent = "Digite um nome antes de adicionar.";
    mensagem.className = "erro";
    return;
  }

  // Verifica o limite de 5 alunos
  if (listaDeNomes.length < 5) {
    listaDeNomes.push(nome);
    input.value = "";
    mensagem.textContent = `Aluno "${nome}" adicionado. (${listaDeNomes.length}/5)`;
    mensagem.className = "sucesso";
  } else {
    mensagem.textContent = "Limite de 5 alunos atingido!";
    mensagem.className = "erro";
    botaoAdicionar.disabled = true;
  }
}

// === Função: Gerar lista de chamada ===
function gerarLista() {
  const lista = document.getElementById("lista");
  const mensagem = document.getElementById("mensagem");

  lista.innerHTML = "";
  mensagem.textContent = "";
  mensagem.className = "";

  if (listaDeNomes.length === 0) {
    lista.innerHTML = "<li>Nenhum aluno adicionado.</li>";
    return;
  }

  for (let i = 0; i < listaDeNomes.length; i++) {
    const li = document.createElement("li");
    li.textContent = `${i + 1}. ${listaDeNomes[i]} [___]`;
    lista.appendChild(li);
  }
}
