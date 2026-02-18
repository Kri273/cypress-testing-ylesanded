describe("Saucedemo products", () => {
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com/");
    cy.login("standard_user", "secret_sauce");
  });

  it("should navigate to inventory page after login", () => {
    cy.url().should("include", "/inventory.html");
  });

  it("should add first item to cart", () => {
    cy.get(".inventory_item").first().find("button").click();
    cy.get(".shopping_cart_badge").should("have.text", "1");
  });

  it("should go into cart and then checkout", () => {
    cy.get(".inventory_item").first().find("button").click();
    cy.get(".shopping_cart_badge").click();
    cy.get('[name="checkout"]').click();
  });

  it("should complete the checkout process", () => {
    cy.get(".inventory_item").first().find("button").click();
    cy.get(".shopping_cart_badge").click();
    cy.get('[name="checkout"]').click();
    cy.get('[name="firstName"]').type("John");
    cy.get('[name="lastName"]').type("Doe");
    cy.get('[name="postalCode"]').type("12345");
    cy.get(".submit-button.btn.btn_primary.cart_button.btn_action").click();
    cy.get(".summary_info_label")
      .should("contain.text", "Payment Information")
      .and("contain.text", "Shipping Information")
      .and("contain.text", "Price Total");
    cy.get(".btn.btn_action.btn_medium.cart_button").click();
    cy.get(".complete-header").should("have.text", "Thank you for your order!");
  });
});
