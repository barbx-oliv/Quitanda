export class QuitandaView {
  constructor() {
    this.listaProdutos = document.getElementById("listaProdutos");
    this.mensagem = document.getElementById("mensagem");

    this.btnAbrirModalAdd = document.getElementById("btnAbrirModalAdd");
    this.btnAbrirModalVenda = document.getElementById("btnAbrirModalVenda");

    this.modalAdd = document.getElementById("modalAddProduto");
    this.tituloInput = document.getElementById("inputTitulo");
    this.precoInput = document.getElementById("inputPreco");
    this.quantiInput = document.getElementById("inputQuanti");
    this.categoriaInput = document.getElementById("inputCategoria");
    this.btnSalvarProduto = document.getElementById("btnSalvarProduto");
    this.btnFecharModalAdd = document.getElementById("btnFecharModalAdd");

    this.mensagemModal = document.getElementById("mensagemModal");

    this.modalVenda = document.getElementById("modalVendaProduto");
    this.selectVendaProduto = document.getElementById("selectVendaProduto");
    this.inputVendaQuanti = document.getElementById("inputVendaQuanti");
    this.spanVendaTotal = document.getElementById("spanVendaTotal");
    this.btnConfirmarVenda = document.getElementById("btnConfirmarVenda");
    this.btnFecharModalVenda = document.getElementById("btnFecharModalVenda");

    this.listaMovimentacao = document.getElementById("listaMovimentacao");
  }

  getTituloValue() {
    return this.tituloInput.value.trim();
  }
  getPrecoValue() {
    return this.precoInput.value;
  }
  getQuantiValue() {
    return this.quantiInput.value;
  }
  getCategoriaValue() {
    return this.categoriaInput.value;
  }
  getVendaProdutoId() {
    return parseInt(this.selectVendaProduto.value);
  }
  getVendaQuantiValue() {
    return parseInt(this.inputVendaQuanti.value);
  }

  renderProduto(produtos, onRemover) {
    this.listaProdutos.innerHTML = "";
    produtos.forEach((produto) => {
      const li = document.createElement("li");
      li.className = "produto-item";
      li.innerHTML = `
        <span><strong>${produto.titulo}</strong> (${produto.categoria})</span>
        <span>Preço: R$ ${produto.preco.toFixed(2)} | Qtd: ${produto.quantidade}</span>
        <button class="remover-btn">Remover</button>
      `;
      li.querySelector(".remover-btn").onclick = () => onRemover(produto.id);
      this.listaProdutos.appendChild(li);
    });
  }

  renderMov(movimentacoes) {
    this.listaMovimentacao.innerHTML = "";
    movimentacoes.forEach((mov) => {
      const li = document.createElement("li");
      li.style.cssText =
        "padding: 8px 0; border-bottom: 1px solid #eee; font-size: 0.95rem;";

      // Ícone visual por tipo de movimentação
      const icones = {
        Entrada: "🟢",
        Venda: "🔴",
        Remoção: "⚫",
      };
      const icone = icones[mov.tipo] || "⚪";

      li.textContent = `${icone} [${mov.data}] ${mov.tipo}: ${mov.produto} (Qtd: ${mov.quantidade})`;
      this.listaMovimentacao.appendChild(li);
    });
  }

  preencherSelectVenda(produtos) {
    this.selectVendaProduto.innerHTML =
      '<option value="">Selecione...</option>';
    produtos.forEach((produto) => {
      if (produto.quantidade > 0) {
        const option = document.createElement("option");
        option.value = produto.id;
        option.textContent = `${produto.titulo} (R$ ${produto.preco.toFixed(2)})`;
        this.selectVendaProduto.appendChild(option);
      }
    });
  }

  atualizarTotalVenda(valor) {
    this.spanVendaTotal.textContent = `Total: R$ ${valor.toFixed(2)}`;
  }

  abrirModalAdd() {
    this.modalAdd.style.display = "flex";
    document.body.classList.add("modal-open");
  }

  fecharModalAdd() {
    this.modalAdd.style.display = "none";
    document.body.classList.remove("modal-open");
    this.clearInputs();
    this.mensagemModal.textContent = "";
  }

  abrirModalVenda() {
    this.modalVenda.style.display = "flex";
    document.body.classList.add("modal-open");
    this.atualizarTotalVenda(0);
  }

  fecharModalVenda() {
    this.modalVenda.style.display = "none";
    document.body.classList.remove("modal-open");
    this.inputVendaQuanti.value = "";
    this.selectVendaProduto.value = "";
  }

  clearInputs() {
    this.tituloInput.value = "";
    this.precoInput.value = "";
    this.quantiInput.value = "";
  }

  showMensagem(texto) {
    this.mensagem.textContent = texto;
    setTimeout(() => (this.mensagem.textContent = ""), 3000);
  }

  showMensagemModal(texto) {
    this.mensagemModal.textContent = texto;
    setTimeout(() => (this.mensagemModal.textContent = ""), 3000);
  }
}
