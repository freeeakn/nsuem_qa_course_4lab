/// <reference types="cypress" />
import { DiscountForm } from "../../components/DiscountForm";

describe("DiscountForm — Cypress Component Test", () => {
  it("должен показывать 35% для VIP + промокод", () => {
    cy.mount(<DiscountForm />);

    cy.get('[data-testid="amount-input"]').type("15000");
    cy.contains("VIP").click();
    cy.get('[data-testid="has-promo"]').check();
    cy.get('[data-testid="promo-input"]').type("TEST");
    cy.contains("Рассчитать скидку").click();

    cy.contains("9750.00").should("be.visible");
    cy.contains("35%").should("be.visible");
  });
});
