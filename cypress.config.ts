// cypress.config.ts
import { defineConfig } from "cypress";
import { mount } from "@cypress/react"; // ← ЭТО КЛЮЧЕВОЕ!

export default defineConfig({
  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
    },
    specPattern: "cypress/component/**/*.cy.{ts,tsx}",
    supportFile: "cypress/support/component.ts",
    indexHtmlFile: "cypress/support/component-index.html",
    setupNodeEvents(on, config) {
      // Добавляем cy.mount в глобальный объект cy
      on("task", {
        // не обязательно, но полезно
      });
    },
  },

  e2e: {
    baseUrl: "http://localhost:5173",
    specPattern: "cypress/e2e/**/*.cy.{ts,tsx}",
    supportFile: "cypress/support/e2e.ts",
  },
});

// Расширяем типы Cypress — это УБИРАЕТ ошибку "mount does not exist"
declare global {
  namespace Cypress {
    interface Chainable {
      mount: typeof mount;
    }
  }
}
