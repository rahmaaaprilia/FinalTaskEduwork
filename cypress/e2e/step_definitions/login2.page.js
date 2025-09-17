const URL = 'http://zero.webappsecurity.com/login.html';
const USERNAME = '#user_login';
const PASSWORD = '#user_password';
const SIGN_IN = 'Sign in';

class LoginPage {
    static visit() {
        cy.visit(URL);
    }

    static fillUsername(username) {
        cy.get(USERNAME).type(username);
    }

    static fillPassword(hahaha) {
        cy.get(PASSWORD).type(hahaha);
    }

    static signIn() {
        cy.contains(SIGN_IN).click();
    }
}

export default LoginPage;