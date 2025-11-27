import Home from './Home'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import '@ui5/webcomponents-fiori/dist/illustrations/AllIllustrations.js'

describe('Home Component', () => {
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

  it('should display loading indicators while fetching data', () => {
    cy.intercept('GET', '/api/analytics/average-premium-by-status', {
      statusCode: 200,
      body: [],
      delay: 1000,
    }).as('getPremium')

    cy.intercept('GET', '/api/analytics/daily-created-propositions', {
      statusCode: 200,
      body: [],
      delay: 1000,
    }).as('getDaily')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Home />
        </BrowserRouter>
      </QueryClientProvider>
    )

    cy.get('ui5-busy-indicator').should('exist')
  })

  it('should display error message when API calls fail', () => {
    cy.intercept('GET', '/api/analytics/average-premium-by-status', {
      statusCode: 500,
      body: { message: 'Server error' },
    }).as('getPremiumError')

    cy.intercept('GET', '/api/analytics/daily-created-propositions', {
      statusCode: 200,
      body: [],
    }).as('getDaily')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Home />
        </BrowserRouter>
      </QueryClientProvider>
    )

    cy.wait('@getDaily')
    cy.wait('@getPremiumError')
    cy.contains('Failed to load average premium data').should('be.visible')
  })

  it('should display chart titles and render charts with data', () => {
    cy.intercept('GET', '/api/analytics/average-premium-by-status', {
      statusCode: 200,
      body: [
        { status: 'ACTIVE', avgPremium: 250.75 },
        { status: 'DRAFT', avgPremium: 180.50 },
        { status: 'INACTIVE', avgPremium: 120.25 },
      ],
    }).as('getPremium')

    cy.intercept('GET', '/api/analytics/daily-created-propositions', {
      statusCode: 200,
      body: [
        { date: [2024, 11, 18], count: 3 },
        { date: [2024, 11, 19], count: 7 },
        { date: [2024, 11, 20], count: 5 },
        { date: [2024, 11, 21], count: 9 },
      ],
    }).as('getDaily')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Home />
        </BrowserRouter>
      </QueryClientProvider>
    )

    cy.wait('@getPremium')
    cy.wait('@getDaily')

    cy.contains('Average Premium by Status').should('be.visible')
    cy.contains('Propositions Created Per Day').should('be.visible')
    
    cy.get('.recharts-bar-rectangle').should('exist').and('have.length', 3)
    cy.get('.recharts-line-dots circle').should('exist').and('have.length', 4)
  })

  it('should display "No data available" when API returns empty arrays', () => {
    cy.intercept('GET', '/api/analytics/average-premium-by-status', {
      statusCode: 200,
      body: [],
    }).as('getPremium')

    cy.intercept('GET', '/api/analytics/daily-created-propositions', {
      statusCode: 200,
      body: [],
    }).as('getDaily')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Home />
        </BrowserRouter>
      </QueryClientProvider>
    )

    cy.wait('@getPremium')
    cy.wait('@getDaily')

    cy.get('div').contains('No data available').should('be.visible')
  })
})
