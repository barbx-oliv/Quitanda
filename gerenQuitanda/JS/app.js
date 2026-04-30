// JS/app.js
import { QuitandaController } from "./controller/QuitandaController.js"; // Adicione .js
import { MovimentacaoModel, ProdutoModel } from "./model/QuitandaModel.js"; // Adicione .js
import { QuitandaView } from "./view/QuitandaView.js"; // Adicione .js

const pModel = new ProdutoModel();
const mMovimentacao = new MovimentacaoModel();
const view = new QuitandaView();

const controller = new QuitandaController(pModel, mMovimentacao, view);
controller.init();
