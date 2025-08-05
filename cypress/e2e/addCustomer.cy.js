describe('Login Test', () => {
    it('should log in successfully with valid credentials', () => {
        cy.visit('/');
        cy.login('mq8x@auxosoftware.com', 'Adhvaith211#');

        cy.origin('https://dev.workshop.auxosoftware.com', () => {
            cy.contains('Dashboard').should('be.visible');
            cy.contains('div.ant-menu-submenu-title', 'Contacts').click();
            cy.contains('ul.ant-menu-sub li', 'Customers').click();
            cy.contains('button', 'New Customer').click();

            cy.fixture('customerData').then((customer) => {
                if (customer.isBusiness) {
                    cy.get('button[name="customer.isBusiness"][aria-checked="false"]').click();
                }

                // Fill inputs
                cy.get('input[name="customer.firstName"]').type(customer.firstName);
                cy.get('input[name="customer.lastName"]').type(customer.lastName);
                cy.get('input[name="customer.mobileNumber"]').type(customer.mobileNumber);
                cy.get('input[name="customer.phoneNumber"]').type(customer.phoneNumber);
                cy.get('input[name="customer.email"]').type(customer.email);
                cy.get('input[name="customer.accountNumber"]').type(customer.accountNumber);
            });
            cy.contains('button', 'Next').click();
        });
    });
});