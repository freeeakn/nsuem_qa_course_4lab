describe("Калькулятор скидок E2E", () => {
  it("VIP клиент с промокодом получает 35%", () => {
    cy.visit("/");
    cy.get('[data-testid="amount-input"]').type("20000");
    cy.contains("VIP").click();
    cy.get('[data-testid="has-promo"]').check();
    cy.get('[data-testid="promo-input"]').type("TEST");
    cy.contains("Рассчитать").click();
    cy.contains("13000").should("be.visible");
    cy.contains("35%").should("be.visible");
  });
});
