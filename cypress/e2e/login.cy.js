describe('Login Test', () => {
    it('should log in successfully with valid credentials', () => {
        cy.visit('/');
        cy.login('mq8x@auxosoftware.com', 'Adhvaith211#');

        cy.origin('https://dev.workshop.auxosoftware.com', () => {
            cy.contains('Dashboard').should('be.visible');
        });
    });
});