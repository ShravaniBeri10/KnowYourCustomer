const { defineConfig } = require("cypress");

module.exports = defineConfig({
    e2e: {
        experimentalSessionAndOrigin: true,
        baseUrl: 'https://dev.workshop.auxosoftware.com',
        specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
        supportFile: 'cypress/support/support.js',
        setupNodeEvents(on, config) {
            // implement node event listeners here
        },
    },
});