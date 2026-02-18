describe("Saucedemo products", () => {
  beforeEach(() => {
    cy.visit("https://www.saucedemo.com/");
    cy.login("standard_user", "secret_sauce");
  });

  it("should navigate to inventory page after login", () => {
      cy.url().should("include", "/inventory.html");
    });

    it('Should show product list', () => {
    cy.get('.inventory_item').should('have.length.greaterThan', 0)
  })

  it('Should open the first product', () => {
    cy.get('.inventory_item_name').first().click()
    cy.get('.inventory_details_name.large_size').should('be.visible')
  })

  it("shows details when product is clicked", () => {
    cy.get('.inventory_item_name').first().click()
    cy.get(".inventory_details_name.large_size").should(
      "have.text",
      "Sauce Labs Backpack"
    );
    cy.get(".inventory_details_desc").should("be.visible");
    cy.get(".inventory_details_price").should("have.text", "$29.99");
    console.log(
      "Product details are displayed correctly",
      Cypress.$(".inventory_details_name.large_size").text()
    );
  });
});
