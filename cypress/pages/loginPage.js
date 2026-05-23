class LoginPage {

    campoEmail() {
        return cy.get('#email')
    }

    campoSenha() {
        return cy.get('#password')
    }

    botaoLogin() {
        return cy.get('#login-btn')
    }

    realizarLogin(email, senha) {

        if (email) this.campoEmail().clear().type(email)
        if (senha) this.campoSenha().clear().type(senha)

        this.botaoLogin().click()
    }
}

export default new LoginPage()