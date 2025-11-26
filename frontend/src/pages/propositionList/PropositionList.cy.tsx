import PropositionList from './PropositionList'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter } from 'react-router-dom'

describe('PropositionList Component', () => {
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

  const mockPropositions = {
    content: [
      {
        id: 1,
        name: 'Travel Insurance',
        lineOfBusiness: 'TRAVEL',
        status: 'ACTIVE',
        plans: [
          { id: 1, name: 'Basic', basePremium: 50.00 },
          { id: 2, name: 'Premium', basePremium: 100.00 },
        ],
      },
      {
        id: 2,
        name: 'Health Insurance',
        lineOfBusiness: 'HEALTH',
        status: 'DRAFT',
        plans: [
          { id: 3, name: 'Standard', basePremium: 200.00 },
        ],
      },
      {
        id: 3,
        name: 'Auto Insurance',
        lineOfBusiness: 'AUTO',
        status: 'INACTIVE',
        plans: [
          { id: 4, name: 'Basic', basePremium: 150.00 },
        ],
      },
    ],
    totalElements: 3,
    totalPages: 1,
    number: 0,
    size: 10,
  }

  it('should render proposition list with data', () => {
    cy.intercept('GET', '/propositions/search*', {
      statusCode: 200,
      body: mockPropositions,
    }).as('getPropositions')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <PropositionList />
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getPropositions')
    cy.contains('Proposition List').should('be.visible')
    cy.contains('Travel Insurance').should('be.visible')
    cy.contains('Health Insurance').should('be.visible')
    cy.contains('Auto Insurance').should('be.visible')
  })

  it('should display error message when API fails', () => {
    cy.intercept('GET', '/propositions/search*', {
      statusCode: 500,
      body: { message: 'Server error' },
    }).as('getPropositionsError')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <PropositionList />
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getPropositionsError')
    cy.contains('Error loading propositions').should('be.visible')
  })

  it('should have search functionality with dropdown and input', () => {
    cy.intercept('GET', '/propositions/search*', {
      statusCode: 200,
      body: mockPropositions,
    }).as('getPropositions')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <PropositionList />
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getPropositions')
    cy.get('ui5-select').should('exist')
    cy.get('ui5-input').should('exist')
    cy.get('ui5-button').contains('Search').should('be.visible')
  })

  it('should display "no results" message when no propositions found', () => {
    cy.intercept('GET', '/propositions/search*', {
      statusCode: 200,
      body: {
        content: [],
        totalElements: 0,
        totalPages: 0,
        number: 0,
        size: 10,
      },
    }).as('getPropositions')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <PropositionList />
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getPropositions')
    cy.contains('No propositions found').should('be.visible')
  })

  it('should delete proposition successfully', () => {
    cy.intercept('GET', '/propositions/search*', {
      statusCode: 200,
      body: mockPropositions,
    }).as('getPropositions')

    cy.intercept('DELETE', '/propositions/1', {
      statusCode: 204,
    }).as('deleteProposition')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <PropositionList />
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getPropositions')
    cy.get('ui5-button[icon="delete"]').first().shadow().find('button').click()
    cy.get('ui5-dialog').should('have.attr', 'open')
    
    cy.get('ui5-dialog ui5-button').contains('Delete').shadow().find('button').click({ force: true })
    
    cy.wait('@deleteProposition')
    cy.wait('@getPropositions')
    cy.get('ui5-message-strip[design="Positive"]').should('be.visible')
    cy.contains('deleted successfully').should('be.visible')
  })

  it('should display error message when delete fails', () => {
    cy.intercept('GET', '/propositions/search*', {
      statusCode: 200,
      body: mockPropositions,
    }).as('getPropositions')

    cy.intercept('DELETE', '/propositions/1', {
      statusCode: 500,
      body: { message: 'Delete failed' },
    }).as('deletePropositionError')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <PropositionList />
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getPropositions')
    cy.get('ui5-button[icon="delete"]').first().shadow().find('button').click()
    cy.get('ui5-dialog').should('have.attr', 'open')
    
    cy.get('ui5-dialog ui5-button').contains('Delete').shadow().find('button').click({ force: true })
    
    cy.wait('@deletePropositionError')
    cy.get('ui5-message-strip[design="Negative"]').should('be.visible')
    cy.contains('Failed to delete proposition').should('be.visible')
  })

})
