describe('Automatización de interacciones básicas', () => {

  it('Abre la página, navega, escribe y valida', () => {

    cy.visit('https://example.cypress.io')

    cy.contains('Commands').click()

    cy.contains('Actions').click()

    cy.get('.action-email').type('alumno@example.com')

    cy.get('.action-btn').click()

    cy.contains('Actions')

  })

})