const senhaInput = document.getElementById("senha");
const gerarBtn = document.getElementById("gerar");
const tamanhoInput = document.getElementById("tamanho");
const tamanhoValor = document.getElementById("tamanho-valor");

function gerarSenha(tamanho) {
  const letrasMaius = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const letrasMinus = "abcdefghijklmnopqrstuvwxyz";
  const numeros = "0123456789";
  const simbolos = "!@#$%&*()_+=-{}[]<>?/";

  const all = letrasMaius + letrasMinus + numeros + simbolos;
  let senha = "";

  for (let i = 0; i < tamanho; i++) {
    const char = all.charAt(Math.floor(Math.random() * all.length));
    senha += char;
  }

  return senha;
}

function copiarSenha() {
  navigator.clipboard.writeText(senhaInput.value);
  alert("Senha copiada!");
}

gerarBtn.addEventListener("click", () => {
  const tamanho = parseInt(tamanhoInput.value);
  senhaInput.value = gerarSenha(tamanho);
});

tamanhoInput.addEventListener("input", () => {
  tamanhoValor.textContent = tamanhoInput.value;
});
