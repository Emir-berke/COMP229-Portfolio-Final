// COMP229 - Assignment 4
// Emir Berke Peker
// Portfolio E2E Testing

describe('Portfolio Application', () => {

  beforeEach(() => {
  cy.visit('http://localhost:5173/')
  })

  it('loads the home page successfully', () => {
    cy.get('body').should('be.visible')
    cy.contains('Home').should('be.visible')
  })

  it('navigates to the About page', () => {
    cy.contains('a', 'About').click()
    cy.contains('About Me').should('be.visible')
  })

  it('navigates to the Projects page', () => {
    cy.contains('a', 'Projects').click()
    cy.url().should('include', 'projects')
  })

  it('navigates to the Contact page', () => {
    cy.contains('a', 'Contact').click()
    cy.url().should('include', 'contact')
  })

})