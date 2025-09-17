const URL = 'http://zero.webappsecurity.com/feedback.html';
const NAME = '#name';
const EMAIL = '#email';
const SUBJECT = '#subject';
const QUESTIONS = '#comment';
const SEND_MESSAGE = 'Send Message';

class FeedbackPage {
    static visit() {
        cy.visit(URL);
    }

    static fillName(name) {
        cy.get(NAME).type('rahma');
    }

    static fillEmail(email) {
        cy.get(EMAIL).type('rahma@gmail.com');
    }

    static fillSubject(subject) {
        cy.get(SUBJECT).type('feedback layanan')
    }

    static fillQuestions(questions) {
        cy.get(QUESTIONS).type('pelayanan sudah bagus')
    }

    static sendMessage() {
        cy.contains(SEND_MESSAGE).click();
    }
}

export default FeedbackPage;