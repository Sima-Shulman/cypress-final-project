/// <reference types="cypress" />
const { writeCartToExcel } = require("../utils/ExcelUtils");

describe("Cart Tests", () => {
  beforeEach(() => {
    Cypress.on("uncaught:exception", () => false);
    cy.visit("https://www.israelcart.com");
  });

  it("Add jewelry item (quantity 2), a book and a  cosmetics item  to cart, check cart", () => {
    // Add Jewelry item with quantity 2
    cy.contains("a", "Jewelry", { timeout: 15000 })
      .scrollIntoView()
      .click({ force: true });

    cy.get(".item").first()
      .trigger("mouseover")
      .within(() => {
        cy.get("span[data-qty_plus]", { timeout: 10000 })
          .click({ force: true });
        cy.get(".button_default.button_add").click();
      });

    cy.get(".on_added_to_cart.show").should("be.visible");

    cy.screenshot();

    // Add Book item
    cy.contains("a", "books", { timeout: 15000 })
      .scrollIntoView()
      .click({ force: true });

    cy.get(".item").first()
      .trigger("mouseover")
      .within(() => {
        cy.get(".button_default.button_add").click();
      });

    cy.get(".on_added_to_cart.show").should("be.visible");

    cy.screenshot();

    // Add Cosmetics item
    cy.contains("a", "Cosmetics", { timeout: 15000 })
      .scrollIntoView()
      .click({ force: true });

    cy.get(".item").first()
      .trigger("mouseover")
      .within(() => {
        cy.get(".button_default.button_add").click();
      });

    cy.get(".on_added_to_cart.show").should("be.visible");

    cy.screenshot();


    cy.get(".header-desktop .your-cart.mini-cart__trigger").click();
    cy.get(".header-desktop .mini-cart__items.thin-scrollbar .cart-item").then(($items) => {
      expect($items.length).to.eq(3);
      let foundTwoQuantity = false;
      let totalCalculated = 0;
      let productNames = [];
      let quantities = [];
      let prices = [];


      $items.each((i, item) => {
        const name = Cypress.$(item).find(".cart-item__title").text().trim();
        productNames.push(name);
        const qty = parseInt(Cypress.$(item).find("input[data-qty_input]").val());
        quantities.push(qty);
        const priceText = Cypress.$(item).find(".cart-item__price .sale_price .price_amount, .cart-item__price .regular_price .price_amount").text();
        const price = parseFloat(priceText.replace(/[^0-9.]/g, ""));
        prices.push(price);

        totalCalculated += price;

        if (qty === 2) foundTwoQuantity = true;
      });

      expect(foundTwoQuantity).to.be.true;

      const totalDisplayedText = Cypress.$(".subtotal__price__main.green .price_amount").text();
      const totalDisplayed = parseFloat(totalDisplayedText.replace(/[^0-9.]/g, ""));
      expect(totalDisplayed).to.be.closeTo(totalCalculated, 0.01);

      // Save summary
      cy.writeFile("cypress/fixtures/cart_summary.json", {
        itemsCount: $items.length,
        foundTwoQuantity,
        totalDisplayed,
        totalCalculated
      });

      writeCartToExcel(
        "cypress/excel_cart_output/" + Date.now() + ".xlsx",
        productNames,
        quantities,
        prices,
        totalDisplayed,
        );

    });
  });
});
