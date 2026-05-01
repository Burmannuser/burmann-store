let carrinho = [];
let total = 0;

function addCarrinho(nome, preco) {
  carrinho.push({ nome, preco });
  total += preco;
  atualizarCarrinho();
}

function atualizarCarrinho() {
  const lista = document.getElementById("listaCarrinho");
  const totalEl = document.getElementById("total");

  lista.innerHTML = "";

  carrinho.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item.nome + " - R$ " + item.preco.toFixed(2);
    lista.appendChild(li);
  });

  totalEl.textContent = "Total: R$ " + total.toFixed(2);
}

function finalizar() {
  if (carrinho.length === 0) {
    alert("Carrinho vazio!");
    return;
  }

  alert("Compra finalizada! Total: R$ " + total.toFixed(2));

  carrinho = [];
  total = 0;
  atualizarCarrinho();
}