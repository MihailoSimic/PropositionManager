import PropositionCreate from './PropositionCreate'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'

describe('PropositionCreate Component', () => {
  let queryClient: QueryClient

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    })
  })

  it('should render page title', () => {
    cy.mount(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <PropositionCreate />
        </BrowserRouter>
      </QueryClientProvider>
    )

    cy.contains('Create New Proposition').should('be.visible')
  })

  it('should render all form fields with default values', () => {
    cy.mount(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <PropositionCreate />
        </BrowserRouter>
      </QueryClientProvider>
    )

    cy.contains('Name *').should('be.visible')
    cy.contains('Line of Business').should('be.visible')
    cy.contains('Status').should('be.visible')
    cy.contains('Description').should('be.visible')
    cy.get('ui5-select').eq(0).should('have.attr', 'value', 'TRAVEL')
    cy.get('ui5-select').eq(1).should('have.attr', 'value', 'DRAFT')
  })

  it('should display validation errors', () => {
    cy.mount(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <PropositionCreate />
        </BrowserRouter>
      </QueryClientProvider>
    )

    cy.get('ui5-button').contains('Create').shadow().find('button').click()
    cy.get('ui5-message-strip', { timeout: 8000 }).should('be.visible')
    cy.contains('Proposition name is required', { timeout: 8000 }).should('be.visible')
  })

  it('should open and close plan dialog', () => {
    cy.mount(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <PropositionCreate />
        </BrowserRouter>
      </QueryClientProvider>
    )

    cy.get('ui5-button').contains('Add Plan').should('be.visible')
    cy.get('ui5-button').contains('Add Plan').click()
    cy.get('ui5-dialog', { timeout: 8000 }).should('have.attr', 'open')
    
    cy.get('ui5-dialog ui5-button').contains('Cancel').click()
    cy.get('ui5-dialog', { timeout: 8000 }).should('not.have.attr', 'open')
  })

  it('should navigate back when Cancel button is clicked', () => {
    cy.window().then((win) => {
      cy.stub(win.history, 'pushState').as('pushState')
    })

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <PropositionCreate />
        </BrowserRouter>
      </QueryClientProvider>
    )

    cy.get('ui5-button').contains('Cancel').shadow().find('button').click()
    cy.get('@pushState').should('have.been.called')
  })
})
