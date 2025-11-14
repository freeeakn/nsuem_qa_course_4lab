describe("Полный пользовательский путь — E2E", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Сценарий 1: Обычный клиент с правильным промокодом", () => {
    cy.get('[data-testid="amount-input"]').type("30000");
    cy.contains("Обычный").click();
    cy.get('[data-testid="has-promo"]').check();
    cy.get('[data-testid="promo-input"]').type("SALE2025");
    cy.contains("Рассчитать скидку").click();

    cy.contains("28500.00").should("be.visible");
    cy.contains("5%").should("be.visible");
  });

  it("Сценарий 2: VIP клиент с промокодом", () => {
    cy.get('[data-testid="amount-input"]').type("50000");
    cy.contains("VIP").click();
    cy.get('[data-testid="has-promo"]').check();
    cy.get('[data-testid="promo-input"]').type("ANY");
    cy.contains("Рассчитать скидку").click();

    cy.contains("32500.00").should("be.visible"); // 50000 × 0.65
    cy.contains("35%").should("be.visible");
  });

  it("Сценарий 3: Граничное значение 500000", () => {
    cy.get('[data-testid="amount-input"]').type("500000");
    cy.contains("VIP").click();
    cy.get('[data-testid="has-promo"]').check();
    cy.contains("Рассчитать скидку").click();

    cy.contains("325000.00").should("be.visible");
  });

  it("Сценарий 4: Некорректная сумма 500001", () => {
    cy.get('[data-testid="amount-input"]').type("500001");
    cy.contains("Рассчитать скидку").click();
    cy.contains("от 1 до 500000").should("be.visible");
  });
});
