# Hub de Leitura - Automação End-to-End (E2E)

Projeto de automação de testes end-to-end desenvolvido com Cypress como exercício prático do curso de Qualidade de Software da EBAC.

O objetivo do projeto é validar o fluxo completo de cadastro e login de usuários no sistema Hub de Leitura rodando localmente.

---

## Tecnologias utilizadas

- Node.js
- Cypress
- Faker JS
- JavaScript

---

## Estrutura do projeto

```bash
cypress/
├── e2e/
│   └── end-to-end.cy.js
│
├── fixtures/
│
├── pages/
│   ├── cadastroPage.js
│   └── loginPage.js
│
├── support/
│
.gitignore
cypress.config.js
package-lock.json
package.json
```

---

## Cenário automatizado

O teste automatizado realiza o seguinte fluxo:

- Acesso à página de cadastro
- Preenchimento do formulário com dados dinâmicos
- Validação do cadastro realizado com sucesso
- Logout da aplicação
- Login com o usuário recém-cadastrado
- Validação do login realizado com sucesso

---

## Boas práticas aplicadas

- Page Object Model (POM)
- Geração de dados dinâmicos com Faker
- Separação de responsabilidades
- Seletores mais estáveis
- Estrutura organizada e legível

---

## Como executar o projeto

### Instalar dependências

```bash
npm install
```

### Executar o Cypress em modo visual

```bash
npx cypress open
```

### Executar os testes em modo headless

```bash
npx cypress run
```

---

## Requisitos

- Node.js instalado
- Projeto Hub de Leitura rodando localmente