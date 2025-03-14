/// <reference types="cypress" /> 

// funcionalidades
describe('Login', () => { 
    
    /* --> CENÁRIOS DE TESTE DE LOGIN <-- */

    // CT01 - Login com sucesso
    it('CT01 - Login com sucesso', () => {

      // abrir a aplicação
        cy.visit('https://automationpratice.com.br/login');
      
      // preencher email e senha
        cy.get('#user').type('edu@qazando.com')
        cy.get('#password').type('123456')

      // clicar em entrar
        cy.get('#btnLogin').click()

      // validações
        cy.get('#swal2-title').should('be.visible')
        cy.get('#swal2-title').should('have.text', 'Login realizado')
    })

    // CT02 - Login com e-mail inválido
    it('CT02 - Login com e-mail inválido', () => {
          cy.visit('https://automationpratice.com.br/login');
          cy.get('#user').type('eduqazando.com') // email inválido
          cy.get('#password').type('123456')
          cy.get('#btnLogin').click()
          cy.get('.invalid_input').should('have.text', 'E-mail inválido.')
      })

    // CT03 - Login com senha inválida
    it('CT03 - Login com senha inválida', () => {
        cy.visit('https://automationpratice.com.br/login');
        cy.get('#user').type('edu@qazando.com') 
        cy.get('#password').type('123') // senha inválida
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text', 'Senha inválida.')
    })

    // CT04 - Login com campo 'e-mail' vazio
    it('CT04 - Login com campo e-mail vazio', () => {
        cy.visit('https://automationpratice.com.br/login');
        cy.get('#password').type('123456') 
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text', 'E-mail inválido.')
    })

    // CT05 - Login com campo 'senha' vazia
    it('CT05 - Login com campo senha vazia', () => {
        cy.visit('https://automationpratice.com.br/login');
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text', 'E-mail inválido.')
    })
});
    