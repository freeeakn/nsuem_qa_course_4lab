import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DiscountForm } from "../components/DiscountForm";

describe("DiscountForm — component tests", () => {
  it("VIP + промокод = 35%", async () => {
    render(<DiscountForm />);

    await userEvent.type(screen.getByTestId("amount-input"), "20000");
    await userEvent.click(screen.getByText("VIP"));
    await userEvent.click(screen.getByTestId("has-promo"));
    await userEvent.type(screen.getByTestId("promo-input"), "ANYTHING");
    await userEvent.click(screen.getByText("Рассчитать скидку"));

    await waitFor(() => {
      expect(screen.getByText("13000.00")).toBeInTheDocument();
      expect(screen.getByText("35%")).toBeInTheDocument();
    });
  });

  it("Обычный + SALE2025 = 5%", async () => {
    render(<DiscountForm />);

    await userEvent.type(screen.getByTestId("amount-input"), "10000");
    await userEvent.click(screen.getByText("Обычный"));
    await userEvent.click(screen.getByTestId("has-promo"));
    await userEvent.type(screen.getByTestId("promo-input"), "SALE2025");
    await userEvent.click(screen.getByText("Рассчитать скидку"));

    await waitFor(() => {
      expect(screen.getByText("9500.00")).toBeInTheDocument();
    });
  });

  it("Неверная сумма → ошибка", async () => {
    render(<DiscountForm />);

    await userEvent.type(screen.getByTestId("amount-input"), "0");
    await userEvent.click(screen.getByText("Рассчитать скидку"));

    await waitFor(() => {
      expect(screen.getByText(/от 1 до 500000/)).toBeInTheDocument();
    });
  });
});
