describe('Add Customer - Form Details Validation', () => {

    beforeEach(() => {
        cy.visit('/');
        cy.login('mq8x@auxosoftware.com', 'Adhvaith211#');

        cy.origin('https://dev.workshop.auxosoftware.com', () => {
            cy.contains('div.ant-menu-submenu-title', 'Contacts').click();
            cy.contains('ul.ant-menu-sub li', 'Customers').click();
            cy.contains('button', 'New Customer').click();
        });
    });

    it('fills mandatory fields and verifies form behavior for Individual', () => {

        cy.origin('https://dev.workshop.auxosoftware.com', () => {

            // 'Next' button should still be disabled when the form loads
            cy.get('#ut-create-customer').should('be.disabled');

            // ===== Fill mandatory fields =====
            cy.get('input[name="customer.firstName"]').type('Alice');
            cy.get('input[name="customer.lastName"]').type('Smith');

            // 'Next' button should be enabled after all required inputs
            cy.get('#ut-create-customer').should('not.be.disabled');

            //Clearing to fields to trigger the error
            cy.get('input[name="customer.firstName"]').clear();
            cy.get('input[name="customer.lastName"]').clear();

            // Check that both inputs have error class
            cy.get('input[name="customer.firstName"]').should('have.class', 'ant-input-status-error');
            cy.get('input[name="customer.lastName"]').should('have.class', 'ant-input-status-error');


            // Check the error message is visible with the correct text
            cy.get('div.form-input-error')
                .should('be.visible')
                .and('contain.text', 'Please provide either first name or last name of customer.');


            // 'Next' button should still be disabled as mandatory fields are empty
            cy.get('#ut-create-customer').should('be.disabled');

            // ===== Fill mandatory fields =====
            cy.get('input[name="customer.firstName"]').type('Alice');
            cy.get('input[name="customer.lastName"]').type('Smith');

            // 'Next' button should be enabled after mandatory fields are filled.
            cy.get('#ut-create-customer').should('not.be.disabled');

            //Invalid input for the Phone Number and checking the error
            cy.get('input[name="customer.phoneNumber"]').type('0911');
            cy.get('input[name="customer.phoneNumber"]').should('have.class', 'ant-input-status-error');
            cy.get('input[name="customer.phoneNumber"]').clear();
            cy.get('input[name="customer.phoneNumber"]').type('0911223344');

            //Invaild input for the Email and checking the error
            cy.get('input[name="customer.email"]').type('alice');
            cy.get('input[name="customer.email"]').should('have.class', 'ant-input-status-error');
            cy.get('input[name="customer.email"]').clear()
            cy.get('input[name="customer.email"]').type('alice@example.com');

        });

    });

    // To-DO

    //  it('fills mandatory fields and verifies form behavior for Company', () => {

    //  });

});