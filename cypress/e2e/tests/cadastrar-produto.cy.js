import {
    Given,
    And,
    When,
    Then
} from 'cypress-cucumber-preprocessor/steps';

Given('eu estou na página de login do usuário', () => {
    cy.visit('https://sergiocotiazure20265-ops.github.io/produtos-cypress-site/index.html')
})

And('eu informo meu email e senha de acesso', () => {
    cy.get('#emailLogin').type('admin@bluestock.com')
    cy.get('#senhaLogin').type('Admin@123')
})

When('eu confirmo a realização do login', () => {
    cy.get('#btnEntrar').click();
})

Then('eu sou redirecionado para o dashboard principal', () => {
    cy.url().should('eq', 'https://sergiocotiazure20265-ops.github.io/produtos-cypress-site/produtos.html')
})

Given('eu estou na página de cadastro de produto', () => {
    cy.visit('https://sergiocotiazure20265-ops.github.io/produtos-cypress-site/produto-form.html')
})

And('eu preencho o código do produto {string}', (codigo) => {
    const numeroRandomico = Math.floor(Math.random() * 10000)
    cy.get('#codigoProduto').type(codigo + "-" + numeroRandomico)
})

And('eu preencho o nome do produto {string}', (nome) => {
    cy.get('#nomeProduto').type(nome)
})

And('eu seleciono a categoria do produto {string}', (categoria) => {
    cy.get('#categoriaProduto').select(categoria)
})

And('eu preencho o preço do produto {string}', (preco) => {
    cy.get('#precoProduto').type(preco)
})

And('eu preencho a quantidade do produto {string}', (quantidade) => {
    cy.get('#estoqueProduto').type(quantidade)
})

And('eu seleciono o status do produto {string}', (status) => {
    cy.get('#statusProduto').select(status)
})

And('eu preencho a descrição do produto {string}', (descricao) => {
    cy.get('#descricaoProduto').type(descricao)
})

When('eu confirmo a realização do cadastro', () => {
    cy.get('#btnSalvarProduto').click()
})

Then('eu recebo mensagem informando que o produto foi cadastrado com sucesso', () => {
    cy.contains('Produto cadastrado com sucesso.').should('be.visible')
    cy.screenshot('Deve cadastrar um produto com sucesso', { overwrite: true })
})