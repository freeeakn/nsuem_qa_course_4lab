import { calculateDiscount } from "../utils/calculateDiscount";

describe("calculateDiscount", () => {
  it("VIP + промокод = 35%", () => {
    const res = calculateDiscount(10000, "VIP", true, "ANY");
    expect(res.finalAmount).toBe(6500);
    expect(res.discountPercent).toBe(35);
  });

  it("Обычный + SALE2025 = 5%", () => {
    const res = calculateDiscount(20000, "ORDINARY", true, "SALE2025");
    expect(res.finalAmount).toBe(19000);
  });

  it("Неверная сумма", () => {
    const res = calculateDiscount(0, "ORDINARY", false, null);
    expect(res.error).toContain("от 1 до 500000");
  });
});
