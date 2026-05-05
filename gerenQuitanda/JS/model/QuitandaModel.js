export class ProdutoModel {
  constructor() {
    this.produtos = [];
    this.currentId = 1;
  }

  addProduto(titulo, preco, quantidade, categoria) {
    const newProduto = {
      id: this.currentId++,
      titulo: titulo,
      preco: parseFloat(preco),
      quantidade: parseInt(quantidade),
      categoria: categoria,
    };
    this.produtos.push(newProduto);
  }

  venderProduto(id, qtd) {
    const p = this.produtos.find((p) => p.id === id);
    if (p && p.quantidade >= qtd) {
      p.quantidade -= qtd;
      return true;
    }
    return false;
  }

  getProdutos() {
    return this.produtos;
  }

  removerProduto(id) {
    this.produtos = this.produtos.filter((p) => p.id !== id);
  }
}

export class MovimentacaoModel {
  constructor() {
    this.movimentacao = [];
  }

  adicionarRegistro(produto, tipo, quantidade) {
    const agora = new Date();
    const hora = agora.getHours().toString().padStart(2, "0");
    const minuto = agora.getMinutes().toString().padStart(2, "0");

    this.movimentacao.push({
      data: `${hora}:${minuto}`,
      produto,
      tipo,
      quantidade,
    });
  }

  getMovimentacao() {
    return this.movimentacao;
  }
}
