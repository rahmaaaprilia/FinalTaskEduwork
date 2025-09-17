const URL = 'http://zero.webappsecurity.com/login.html';
const URLFP = 'http://zero.webappsecurity.com/forgot-password.html';
const EMAIL = '#user_email';
const SEND_PASSWORD = 'Send Password';

class ForgotPasswordPage {
    static visit() {
        cy.visit(URL);
    }

    static visit() {
        cy.visit(URLFP)
    }

    static fillEmail(email) {
        cy.get(EMAIL).type('rahma@gmail.com');
    }


    static sendPassword() {
        cy.contains(SEND_PASSWORD).click();
    }
}

export default ForgotPasswordPage;