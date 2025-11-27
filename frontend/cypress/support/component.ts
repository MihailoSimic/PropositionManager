import './commands'
import { mount } from 'cypress/react'
import { setLanguage } from '@ui5/webcomponents-base/dist/config/Language.js'
import { setTheme } from '@ui5/webcomponents-base/dist/config/Theme.js'

setLanguage('en')
setTheme('sap_horizon')

Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('CLDR data for locale') || err.message.includes('is not loaded')) {
    return false
  }
  return true
})

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Cypress mount with ThemeProvider
       */
      mount: typeof mount
    }
  }
}
