import { generateCustomer } from '../support/generateCustomer';

describe('Login Test', () => {
    it('should log in successfully with valid credentials', () => {
        cy.visit('/');
        cy.login('mq8x@auxosoftware.com', 'Adhvaith211#');
        const customerOne = generateCustomer()

        cy.origin(
            'https://dev.workshop.auxosoftware.com', { args: { customerOne } },
            ({ customerOne }) => {
                cy.contains('Dashboard').should('be.visible');
                cy.contains('div.ant-menu-submenu-title', 'Contacts').click();
                cy.contains('ul.ant-menu-sub li', 'Customers').click();
                cy.contains('button', 'New Customer').click();

                // ✅ Fill the form using customerOne
                cy.get('input[name="customer.firstName"]').type(customerOne.firstName);
                cy.get('input[name="customer.lastName"]').type(customerOne.lastName);
                cy.get('input[name="customer.mobileNumber"]').type(customerOne.mobileNumber);
                cy.get('input[name="customer.phoneNumber"]').type(customerOne.phoneNumber);
                cy.get('input[name="customer.email"]').type(customerOne.email);
                cy.get('input[name="customer.accountNumber"]').type(customerOne.accountNumber);

                cy.contains('button', 'Next').click();
            }
        );
    });
});