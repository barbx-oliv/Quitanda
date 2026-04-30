# Documentação de Especificações de Requisto de Software (SRS)
Documento baseado na ISO/IEEE 29148:2018

## Sistema de Controle de Quitanda (Quitanda MVC)

**Padrão:** ISO/IEC/IEEE 29148:2018
**Versão:** 1.0.0
**Data:** 2026-04-14
**Autor:** Bárbara de O.Cruz

---

## 1. Introdução 

### 1.1 Propósito 

Este documento descreve os requisitos do sistema **Quitanda MVC**, com objetivo de : 
* definir funcionalidades
* padronizar entendimentos entre stakeholders 
* servir como base para desenvolvimento e testes 

--- 

## 1.2 Escopo 

O sistema permitirá: 

* registro de entrada de produto
* registro de vendas 
* controle de estoque 
* histórico de movimentações 

O sistema será uma aplicação web frontend utilizando: 

* HTML 
* CSS 
* JavaScript 
* Arquitetura MVC 
* Estrutura POO 

---

### 1.3 Definições 

| Termo | Definições |
|------ |    --------|
|Produto| Item Comercializado na Quitanda |
|Entrada| Registro de Chegada de produtos |
|Venda  | Registro de Saída de produtos   |
|Estoque|Quantidade Disponível de produtos|

Acrônimos 

* **SGQ** - Sistema de Gestão de Quitanda 
* **RF** - Requisito Funcional
* **RNF** - Requisito Não-Funcional 

---

### 1.5 Visão Geral do Documento 

Este documento está organizado em :

* Visão geral
* Descrição 
* Requisitos detalhados 
* Modelos UML 
* Regras de negócio

---

## 2. Descrição Geral do Sistema 

### 2.1 Perspectiva so Sistema

O sistema é standalone (frontend), operado em navegador

```mermaid

flowchart LR

    Usuario --> Interface
    Interface --> Controller 
    Controller --> Model 

``` 

### 2.2 Funções do Sistema

O Sistema deve: 

* cadastras produtos 
* atualizar estoque 
* registrar vendas 
* validar operações 
* exibir dados 

---

### 2.4 Classes de Usuários 

|  Usuários  |     Descrição     |
| --------   |   --------------- |
| Estoquista |  Gerencia Estoque |
|   Caixa    |  Realiza Vendas   |
| Repositor  | Registrar Entradas|

--- 

 ### 2.4 Ambiente Operacional

 * Navegador Web ( Chrome, Edge, Firefox)

 ---

 ### 2.5 Restrições

 * Não utiliza Banco de Dados
 * Dados Armazenados na Memória
 * Sem Autenticação de Usuário

### 2.6 Suposições

* Usuário possui conhecimetnos básico de informática
* Volume de dados em pequeno

---

## 3. Requistos do Sistema

### 3.1 Requisitos Funcionais

#### RF-001: Cadastro de produto

**Descrição:** Permitir cadastrar um produto

**Prioridade:** Alta

**Versão:** 1.0


**Data:** 2026-04-14
**Rastreabilidade:** Necessidade do Stakeholder

**Critérios de Aceitação:**
- [ ] Entrada de Dados: Nome, Categoria, Preço, Quantidade
- [ ] Validação de Campos 
- [ ] Verificação de Duplicidade
- [ ] Saída: Notificação ao Usuário

---

#### RF-002: Atualizar Estoque

**Descrição:** Permitir atualização de dados de items existentes

**Prioridade:** Alta

**Versão:** 1.0

**Data:** 2026-04-14

**Rastreabilidade:** Necessidade do Stakeholder 002

**Critérios de Aceitação:**
- [ ] Verificar se item já está cadastrado
- [ ] Entrada de Dados: Nome, Categoria, Preço, Quantidade
- [ ] Validação de Campos 
- [ ] Saída: Notificação ao Usuário

---

#### RF-003: Listagem de Estoque

**Descrição:** Exibir Informações dos produtos Cadastrados

**Prioridade:** Alta

**Versão:** 1.0

**Data:** 2026-04-14

**Rastreabilidade:** Necessidade do Stakeholder 003

**Critérios de Aceitação:**
- [ ] Listagem dos produtos
- [ ] Saída: Id, Nome, Categoria, Preço, Quantidade

---

#### RF-004: Registro de Vendas

**Descrição:** Permitir vender produtos

**Prioridade:** Alta

**Versão:** 1.0

**Data:** 2026-04-14

**Rastreabilidade:** Necessidade do Stakeholder 004 

**Critérios de Aceitação:**
- [ ] Venda de Produtos Cadastro
- [ ] Verificação de Quantidade
- [ ] Atualização do Estoque 
- [ ] Notificação de Venda Realizada

---

#### RF-004: Histórico de Movimentações

**Descrição:** Permitir o Registro de Movimentações (Entrada e Saída) de Produtos

**Prioridade:** Média

**Versão:** 1.0

**Data:** 2026-04-14

**Rastreabilidade:** Necessidade do Stakeholder 005 

**Critérios de Aceitação:**
- [ ] Registro das Movimentações em uma Lista
- [ ] Consulta des Movimentações
- [ ] Verificação de Duplicidade
- [ ] Saída: Notificação ao Usuário

### 3.2 Requisitos Não Funcionais 

#### RNF-001: Usuabilidade

**Descrição:** Interface Simples e Intuitiva

---

#### RNF-001: Desempenho

**Descrição:** Respostas rápidas e inferiores a 1 segundo

---

#### RNF-001: Arquitetura MVC

**Descrição:** Estruturação da Arquitetura do Código em MVC 

---

#### RNF-001: Confiabilidade

**Descrição:** Validação de Entrada de Dados obrigatória 

---

## 4. Regras do Negócio 

Tabela de Regras de Negócio 

| Regras de Negócio |                      Descrição                        |
| ----------------- | ----------------------------------------------------- |
|      RN-001       | Quantidade de produtos não pode ser negativa          |
|      RN-002       | Preço do Produto não pode ser Negativo                |
|      RN-003       | Nome do Produto é Obrigatório                         |
|      RN-004       | Venda só pode ser realizada se estoque for suficiente |
|      RN-005       | Toda Movimentação deve ser Registrada                 |

--- 

Podem Existir Restrições para o Negócio (legais, movimentações, local)

## 5. Model do Sistema 

### 5.1 Diagrama de Caso de Uso 

Diagrama de Casos de Uso: O que o sistema deve fazer do ponto de vista do usuário 

```mermaid

flowchart LR

    Repositor --> UC1[Registrar Entrada]
    Caixa --> UC2[Registrar Venda]
    Estoquista --> UC3[Consultar Estoque]
    Estoquista --> UC4[Consultar Histórico]

```

### 5.2 Diagrama de Classes UML 

Diagrama de Classes UML: Estrutura do código, classes, atributos e métodos 

```mermaid

classDiagram
    class Produto{
        id 
        name
        category 
        price 
        quantity

        +venda(name, quantity, totalValue)
        +entrada(name, quantity, price)
    }

    class QuitandaModel {
        +addProduct()
        +sellProduct()
    }

    class QuitandaView {
        +renderStock()
        +renderSales()
    }

    class QuitandaController {
        +handlerAddProduct()
        +handlerSellProduct()
        +handlerUpdateProduct()
        +handlerUpdateSales()
    }

    QuitandaController --> QuitandaModel
    QuitandaController --> QuitandaView
```

### 5.3 Diagrama de Sequência 

Diagrama de Sequencia : Interação entreobjetos ao longo do tempo para realização de uma funcionalidade específica 

#### 5.3.1 Venda 

```mermaid

sequenceDiagram
    Usuario ->> Controller: solicitar venda 
    Controller ->> Model: validar estoque 
    Model ->> Controller: retorno 
    Controller ->> View: atualizar interface 

```

#### 5.3.2 Atualização de Estoque 

```mermaid

sequenceDiagram
    Usuario ->> Controller: solicitar entrada
    Controller ->> Model: atualização estoque 
    Model ->> Controller: retorno 
    Controller ->> View: atualizar interface

```

### 5.4 Diagrama de Atividades 


#### 5.4.1 Venda
Diagrama de Atividades: Fluxo de atividades para realização de uma funcionalidade específica

```mermaid 

    flowchart TD 
        Início --> EntradaProduto 
        EntradaProduto --> AtualizaEstoque 
        AtualizaEstoque --> Fim 

```

#### 5.4.1 Entrada
Diagrama de Atividades: Fluxo de atividades para realização de uma funcionalidade específica

```mermaid 

    flowchart TD 
        Início --> EntradaProduto 
        EntradaProduto --> AtualizaEstoque 
        AtualizaEstoque --> Fim 

```

## 6. Análise de Risco

### 6.1 Matriz de Análise de Risco 

|      Risco     |   Impacto   |         Mitigação          | 
|----------------|-------------|----------------------------| 
|Perda de Dados  |    Alto     |Usar LocalStorage           |
|Entrada de Dados|    Médio    |Validar as Entradas de Dados|

---

## 7. Controle de Versão

### 7.1 Histórico de Alterações

| Versão |    Data   |  Autor  |  Modigicação  |
| ------ | --------- | ------- | ------------- |
| 1.0.0  | 2026-04-14| Bárbara | Versão Inicial|

### 7.2 Aprovações 

|     Papel    |     Nome     |    Data    |  Assinatura   |
| ------------ | ------------ | ---------- | ------------- |
| Stakeholder  | João Pereira | 2026-04-15 |      [  ]     |

### 7.3 Rastreabilidade

Fluxo de Rastreabilidade: Relacionamento entre requisitos, casos de uso, testes e códigos

```mermaid
flowchart LR
    RF-001 --> UC1
    RF-002 --> UC2
    RF-003 --> UC3
    RF-004 --> UC4

    

```



