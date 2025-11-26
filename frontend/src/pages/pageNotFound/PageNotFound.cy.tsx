import PageNotFound from './PageNotFound'
import { BrowserRouter } from 'react-router-dom'

describe('PageNotFound Component', () => {
  it('should render 404 avatar', () => {
    cy.mount(
      <BrowserRouter>
        <PageNotFound />
      </BrowserRouter>
    )

    cy.get('ui5-avatar').should('exist')
    cy.get('ui5-avatar').should('have.attr', 'initials', '404')
  })

  it('should render all content elements', () => {
    cy.mount(
      <BrowserRouter>
        <PageNotFound />
      </BrowserRouter>
    )

    cy.contains('Page Not Found').should('be.visible')
    cy.contains('The page you are looking for does not exist or has been moved').should('be.visible')
    cy.get('ui5-button').contains('Home').should('exist')
    cy.get('ui5-button').contains('List').should('exist')
  })

  it('should navigate to home when Home button is clicked', () => {
    cy.mount(
      <BrowserRouter>
        <PageNotFound />
      </BrowserRouter>
    )

    cy.get('ui5-button').contains('Home').click()
    cy.location('pathname').should('eq', '/')
  })

  it('should navigate to propositions when List button is clicked', () => {
    cy.mount(
      <BrowserRouter>
        <PageNotFound />
      </BrowserRouter>
    )

    cy.get('ui5-button').contains('List').click()
    cy.location('pathname').should('eq', '/propositions')
  })
})
