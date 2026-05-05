export class QuitandaController {
  constructor(produtoModel, movimentacaoModel, view) {
    this.produtoModel = produtoModel;
    this.movimentacaoModel = movimentacaoModel;
    this.view = view;
  }

  init() {
    // Abrir/Fechar Modais
    this.view.btnAbrirModalAdd.addEventListener("click", () =>
      this.view.abrirModalAdd(),
    );
    this.view.btnFecharModalAdd.addEventListener("click", () =>
      this.view.fecharModalAdd(),
    );
    this.view.btnAbrirModalVenda.addEventListener("click", () =>
      this.prepararModalVenda(),
    );
    this.view.btnFecharModalVenda.addEventListener("click", () =>
      this.view.fecharModalVenda(),
    );

    this.view.btnSalvarProduto.addEventListener("click", () =>
      this.addProduto(),
    );
    this.view.btnConfirmarVenda.addEventListener("click", () =>
      this.realizarVenda(),
    );

    this.view.selectVendaProduto.addEventListener("change", () =>
      this.calcularTotalVenda(),
    );
    this.view.inputVendaQuanti.addEventListener("input", () =>
      this.calcularTotalVenda(),
    );

    this.updateView();
  }

  addProduto() {
    const titulo = this.view.getTituloValue();
    const preco = this.view.getPrecoValue();
    const quantidade = this.view.getQuantiValue();
    const categoria = this.view.getCategoriaValue();

    if (!titulo) {
      this.view.showMensagemModal("Preencha o nome do produto!");
      return;
    }
    if (!preco || parseFloat(preco) <= 0) {
      this.view.showMensagemModal("Informe um preço válido!");
      return;
    }
    if (!quantidade || parseInt(quantidade) <= 0) {
      this.view.showMensagemModal("Informe uma quantidade válida!");
      return;
    }

    this.produtoModel.addProduto(titulo, preco, quantidade, categoria);
    this.movimentacaoModel.adicionarRegistro(titulo, "Entrada", quantidade);

    this.view.fecharModalAdd();
    this.updateView();

    this.view.showMensagem(`${titulo} adicionado com sucesso!`);
  }

  prepararModalVenda() {
    this.view.preencherSelectVenda(this.produtoModel.getProdutos());
    this.view.abrirModalVenda();
  }

  calcularTotalVenda() {
    const id = this.view.getVendaProdutoId();
    const qtd = this.view.getVendaQuantiValue();
    const produto = this.produtoModel.getProdutos().find((p) => p.id === id);

    if (produto && qtd > 0) {
      this.view.atualizarTotalVenda(produto.preco * qtd);
    } else {
      this.view.atualizarTotalVenda(0);
    }
  }

  realizarVenda() {
    const id = this.view.getVendaProdutoId();
    const qtd = this.view.getVendaQuantiValue();
    const produto = this.produtoModel.getProdutos().find((p) => p.id === id);

    if (!produto || isNaN(qtd) || qtd <= 0) {
      this.view.showMensagem("Selecione um produto e uma quantidade válida!");
      return;
    }

    if (this.produtoModel.venderProduto(id, qtd)) {
      this.movimentacaoModel.adicionarRegistro(produto.titulo, "Venda", qtd);
      this.view.fecharModalVenda();
      this.updateView();
      this.view.showMensagem(`Venda concluída com sucesso!`);
    } else {
      this.view.showMensagem("Estoque insuficiente!");
    }
  }

  updateView() {
    this.view.renderProduto(this.produtoModel.getProdutos(), (id) => {
      const produto = this.produtoModel.getProdutos().find((p) => p.id === id);
      if (produto) {
        this.movimentacaoModel.adicionarRegistro(
          produto.titulo,
          "Remoção",
          produto.quantidade,
        );
      }
      this.produtoModel.removerProduto(id);
      this.updateView();
    });

    // Atualiza histórico de movimentação
    const historico = this.movimentacaoModel.getMovimentacao();
    this.view.renderMov(historico);
  }
}
