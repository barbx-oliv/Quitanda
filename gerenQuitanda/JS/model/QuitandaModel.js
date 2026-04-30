export class ProdutoModel {
  constructor() {
    this.produtos = [];
    this.currentId = 1;
  }

  addProduto(titulo, preco, quantidade, categoria) {
    const newProduto = {
      id: this.currentId++,
      titulo: titulo,
      preco: parseFloat(preco), // Correção: garante que seja número
      quantidade: parseInt(quantidade), // Correção: garante que seja número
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

    removerProduto(id) { this.produtos = this.produtos.filter(p => p.id !== id); }
}

export class MovimentacaoModel {
  constructor() {
    this.movimentacao = [];
  }
  adicionarRegistro(produto, tipo, quantidade) {
    this.movimentacao.push({
      data: new Date().toLocaleTimeString(),
      produto,
      tipo,
      quantidade,
    });
  }

  getMovimentacao() {
    return this.movimentacao;
  }
}
