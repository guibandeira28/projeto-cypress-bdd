//Importando as funções do Gherkin em JavaScript 
import {     
    Given,     
    And,     
    When,     
    Then,     
} from "cypress-cucumber-preprocessor/steps"; 

Given('eu estou na página de login do sistema', () => {     
    cy.visit('https://sergiocotiazure20265-ops.github.io/produtos-cypress-site/index.html') 
})  

And('eu preencho o meu email de acesso', () => {     
    cy.get("#emailLogin").type('admin@bluestock.com') 
}) 

And('eu preencho a minha senha de acesso', () => {     
    cy.get("#senhaLogin").type('Admin@123') 
})  
When('eu solicito o acesso ao sistema', () => {     
        cy.get("#btnEntrar").click() 
}) 

Then('eu sou redirecionado para o dashboard principal', () => {      
    cy.url().should('include', 'produtos.html')

    cy.contains('Dashboard').should('be.visible')     
    cy.contains('Consulta de produtos').should('be.visible')     
    cy.contains('Pesquise, edite e exclua produtos cadastrados.')       
    .should('be.visible')   

    cy.screenshot('Deve autenticar o usuário com sucesso',                   
         { overwrite: true }) 
}) 

 And('eu preencho um email inválido', () => { 
    cy.get("#emailLogin").type('invalido@bluestock.com') 
}) 

And('eu preencho uma senha inválida', () => { 
    cy.get('#senhaLogin').type('Invalido@123') 
}) 

Then('eu recebo mensagem de acesso negado', () => { 
    cy.contains('E-mail ou senha inválidos.').should('be.visible') 
    
    cy.screenshot('Deve exibir acesso negado para usuário inválido',  
        { overwrite: true }) 
    })    