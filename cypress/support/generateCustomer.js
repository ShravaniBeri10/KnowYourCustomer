//TO-Do Include Faker to generate Randam names

export const generateCustomer = () => {
    return {
        firstName: 'John',
        lastName: 'Doe',
        mobileNumber: '0210001234',
        phoneNumber: '0987654321',
        email: `john.doe+${Date.now()}@example.com`,
        accountNumber: 'ACC' + Math.floor(Math.random() * 1000000)
    };
};