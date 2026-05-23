import { faker } from '@faker-js/faker';
import cadastroPage from '../pages/cadastroPage';
import loginPage from '../pages/loginPage';

describe('Fluxo end-to-end no Hub de Leitura', () => {

    it('Deve cadastrar usuário e realizar login com sucesso', () => {
    
    cadastroPage.visitarPaginaCadastro()
    
    // Cadastrar usuário
    let nome = faker.person.fullName()
    let email = faker.internet.email()

    cadastroPage.preencherCadastro(nome, email, '11987654321', 'Test@123!', 'Test@123!')

    // Validar cadastro com sucesso
    cy.url().should('include', 'dashboard')
    cy.get('#user-name').should('contain', nome)

    // Navegar para Home
    cy.contains('a', 'HOME').click()   
    // Validar redirecionamento
    cy.url().should('include', 'index')

    // Realizar logout
    cy.get('button[title="Sair"]').click()
    // Validar redirecionamento para login
    cy.url().should('include', 'login')

    // Login
    loginPage.realizarLogin(email, 'Test@123!')
    // Validar login realizado com sucesso
    cy.url().should('include', 'dashboard')
    cy.get('#user-name').should('contain', nome)
  })

})