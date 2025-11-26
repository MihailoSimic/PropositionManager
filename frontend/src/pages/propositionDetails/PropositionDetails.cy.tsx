import PropositionDetails from './PropositionDetails'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { MemoryRouter, Route, Routes } from 'react-router-dom'

describe('PropositionDetails Component', () => {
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

  const mockProposition = {
    id: 1,
    name: 'Test Proposition',
    lineOfBusiness: 'TRAVEL',
    status: 'ACTIVE',
    description: 'Test description',
    createdAt: '2024-11-20T10:00:00',
    plans: [
      { id: 1, name: 'Basic Plan', basePremium: 100.50 },
      { id: 2, name: 'Premium Plan', basePremium: 250.00 },
    ],
  }

  it('should render proposition details', () => {
    cy.intercept('GET', '/propositions/1', {
      statusCode: 200,
      body: mockProposition,
    }).as('getProposition')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/propositions/1']}>
          <Routes>
            <Route path="/propositions/:id" element={<PropositionDetails />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getProposition')
    cy.contains('Test Proposition').should('be.visible')
    cy.contains('ACTIVE').should('be.visible')
    cy.contains('TRAVEL').should('be.visible')
  })

  it('should display error message when API fails', () => {
    cy.intercept('GET', '/propositions/1', {
      statusCode: 500,
      body: { message: 'Server error' },
    }).as('getPropositionError')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/propositions/1']}>
          <Routes>
            <Route path="/propositions/:id" element={<PropositionDetails />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getPropositionError')
    cy.contains('Error:').should('be.visible')
  })

  it('should display plans table', () => {
    cy.intercept('GET', '/propositions/1', {
      statusCode: 200,
      body: mockProposition,
    }).as('getProposition')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/propositions/1']}>
          <Routes>
            <Route path="/propositions/:id" element={<PropositionDetails />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getProposition')
    cy.contains('Plans').should('be.visible')
    cy.contains('Basic Plan').should('be.visible')
    cy.contains('Premium Plan').should('be.visible')
    cy.contains('$100.50').should('be.visible')
    cy.contains('$250.00').should('be.visible')
  })

  it('should enable edit mode and toggle form fields', () => {
    cy.intercept('GET', '/propositions/1', {
      statusCode: 200,
      body: mockProposition,
    }).as('getProposition')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/propositions/1']}>
          <Routes>
            <Route path="/propositions/:id" element={<PropositionDetails />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getProposition')
    cy.get('ui5-button').contains('Edit').should('be.visible')
    cy.get('ui5-input').first().should('have.attr', 'disabled')
    
    cy.get('ui5-button').contains('Edit').shadow().find('button').click()
    cy.get('ui5-button').contains('Save').should('be.visible')
    cy.get('ui5-button').contains('Add Plan').should('be.visible')
    cy.get('ui5-input').first().should('not.have.attr', 'disabled')
  })

  it('should open dialog when Add Plan button is clicked', () => {
    cy.intercept('GET', '/propositions/1', {
      statusCode: 200,
      body: mockProposition,
    }).as('getProposition')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/propositions/1']}>
          <Routes>
            <Route path="/propositions/:id" element={<PropositionDetails />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getProposition')
    cy.get('ui5-button').contains('Edit').shadow().find('button').click()
    cy.get('ui5-button').contains('Add Plan').shadow().find('button').click()
    
    cy.get('ui5-dialog').should('have.attr', 'open')
    cy.get('ui5-dialog ui5-input').should('have.length', 2)
  })

  it('should successfully save changes', () => {
    cy.intercept('GET', '/propositions/1', {
      statusCode: 200,
      body: mockProposition,
    }).as('getProposition')

    cy.intercept('PUT', '/propositions/1', {
      statusCode: 200,
      body: {
        ...mockProposition,
        name: 'Updated Name',
        description: 'Updated description',
      },
    }).as('updateProposition')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/propositions/1']}>
          <Routes>
            <Route path="/propositions/:id" element={<PropositionDetails />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getProposition')
    
    // Enter edit mode
    cy.get('ui5-button').contains('Edit').shadow().find('button').click()
    
    // Modify fields
    cy.get('ui5-input').first().shadow().find('input').clear().type('Updated Name')
    cy.get('ui5-textarea').shadow().find('textarea').clear().type('Updated description')
    
    // Save changes
    cy.get('ui5-button').contains('Save').shadow().find('button').click()
    
    // Verify success message
    cy.wait('@updateProposition')
    cy.get('ui5-message-strip', { timeout: 1000 }).should('be.visible')
    cy.contains('Changes saved successfully!').should('be.visible')
  })

  it('should display error message when update fails', () => {
    cy.intercept('GET', '/propositions/1', {
      statusCode: 200,
      body: mockProposition,
    }).as('getProposition')

    cy.intercept('PUT', '/propositions/1', {
      statusCode: 400,
      body: { message: 'Update failed' },
    }).as('updatePropositionError')

    cy.mount(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/propositions/1']}>
          <Routes>
            <Route path="/propositions/:id" element={<PropositionDetails />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    )

    cy.wait('@getProposition')
    
    // Enter edit mode and try to save
    cy.get('ui5-button').contains('Edit').shadow().find('button').click()
    cy.get('ui5-button').contains('Save').shadow().find('button').click()
    
    cy.wait('@updatePropositionError')
    cy.contains('Update failed').should('be.visible')
  })

})
