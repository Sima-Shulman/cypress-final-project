/// <reference types="cypress" />

describe("Full Sign Up Form Tests", () => {
  beforeEach(() => {
    Cypress.on("uncaught:exception", () => false);
    cy.visit("https://www.israelcart.com");
    cy.get(".account.out").click(); // go to login/registration page
    cy.get(".switch-form[data-id='signup']").click(); // switch to sign up
  });

  it("Submit empty form shows all errors", () => {
    cy.get(".popup.popup_signup button[type='submit']").click();
    cy.get("#reg_firstname + .error").should("contain", 'The "First name" field is empty');
    cy.get("#reg_lastname + .error").should("contain", 'The "Last name" field is empty');
    cy.get("#reg_phone + .error").should("contain", 'Please enter a valid phone');
    cy.get("#reg_email + .error").should("contain", 'The "Email address" field is empty');
    cy.get("#reg_password + .error").should("contain", 'The "Password" field is empty');
  });

  it("First name empty, other fields filled", () => {
    cy.get("#reg_lastname").type("Doe");
    cy.get("#register-country").select("Israel",{ force: true });
    cy.get("#reg_phone").type("0501234567");
    cy.get("#reg_email").type("test@test.com");
    cy.get("#reg_password").type("Password123");
    cy.get("#reg_password_confirm").type("Password123");
    cy.get(".popup.popup_signup button[type='submit']").click();

    cy.get("#reg_firstname + .error").should("contain", 'The "First name" field is empty');
  });

  it("Invalid phone containing letters", () => {
    cy.get("#reg_firstname").type("John");
    cy.get("#reg_lastname").type("Doe");
    cy.get("#register-country").select("Israel", { force: true });
    cy.get("#reg_phone").type("abcde");
    cy.get("#reg_email").type("test@test.com");
    cy.get("#reg_password").type("Password123");
    cy.get("#reg_password_confirm").type("Password123");
    cy.get(".popup.popup_signup button[type='submit']").click();

    cy.get("#reg_phone + .error").should("contain", "Please enter a valid phone");
  });

  it("Phone too short", () => {
    cy.get("#reg_firstname").type("John");
    cy.get("#reg_lastname").type("Doe");
    cy.get("#register-country").select("Israel", { force: true });
    cy.get("#reg_phone").type("0501");
    cy.get("#reg_email").type("test@test1.com");
    cy.get("#reg_password").type("Password123");
    cy.get("#reg_password_confirm").type("Password123");
    cy.get(".popup.popup_signup button[type='submit']").click();

    cy.get("#reg_phone + .error").should("contain", "Please enter a valid phone");
  });

  it("Invalid email - missing @", () => {
    cy.get("#reg_firstname").type("John");
    cy.get("#reg_lastname").type("Doe");
    cy.get("#register-country").select("Israel", { force: true });
    cy.get("#reg_phone").type("0501234567");
    cy.get("#reg_email").type("testtest1.com");
    cy.get("#reg_password").type("Password123");
    cy.get("#reg_password_confirm").type("Password123");
    cy.get(".popup.popup_signup button[type='submit']").click();

    cy.get("#reg_email + .error").should("contain", "Please enter a valid email address");
  });

  it("Invalid email - missing domain", () => {
    cy.get("#reg_firstname").type("John");
    cy.get("#reg_lastname").type("Doe");
    cy.get("#register-country").select("Israel", { force: true });
    cy.get("#reg_phone").type("0501234567");
    cy.get("#reg_email").type("test@");
    cy.get("#reg_password").type("Password123");
    cy.get("#reg_password_confirm").type("Password123");
    cy.get(".popup.popup_signup button[type='submit']").click();

    cy.get("#reg_email + .error").should("contain", "Please enter a valid email address");
  });

  it("Invalid email - contains Hebrew letters", () => {
    cy.get("#reg_firstname").type("John");
    cy.get("#reg_lastname").type("Doe");
    cy.get("#register-country").select("Israel", { force: true });
    cy.get("#reg_phone").type("0501234567");
    cy.get("#reg_email").type("מייל@domain.com");
    cy.get("#reg_password").type("Password123");
    cy.get("#reg_password_confirm").type("Password123");
    cy.get(".popup.popup_signup button[type='submit']").click();

    cy.get("#reg_email + .error").should("contain", "Please enter a valid email address");
  });

  it("Password confirmation mismatch", () => {
    cy.get("#reg_firstname").type("John");
    cy.get("#reg_lastname").type("Doe");
    cy.get("#register-country").select("Israel", { force: true });
    cy.get("#reg_phone").type("0501234567");
    cy.get("#reg_email").type("test@test.com");
    cy.get("#reg_password").type("Password123");
    cy.get("#reg_password_confirm").type("Password321");
    cy.get(".popup.popup_signup button[type='submit']").click();

    cy.get("#reg_password_confirm + .error").should("contain", "match");
  });

  it("Valid registration redirects to my-account page", () => {
    cy.get("#reg_firstname").type("John");
    cy.get("#reg_lastname").type("Doe");
    cy.get("#register-country").select("Israel", { force: true });
    cy.get("#reg_phone").type("0501234567");
    cy.get("#reg_email").type(`test${Date.now()}@test.com`); // unique email
    cy.get("#reg_password").type("Password123");
    cy.get("#reg_password_confirm").type("Password123");
    cy.get(".popup.popup_signup button[type='submit']").click();

    cy.url().should("include", "my-account");
  });
});
