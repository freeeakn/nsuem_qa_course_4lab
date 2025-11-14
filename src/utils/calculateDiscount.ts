export interface DiscountResult {
  finalAmount: number;
  discountPercent: number;
  error?: string;
}

export const calculateDiscount = (
  amount: number,
  clientType: "ORDINARY" | "REGULAR" | "VIP",
  hasPromo: boolean,
  promoCode: string | null
): DiscountResult => {
  if (amount < 1 || amount > 500000) {
    return {
      finalAmount: 0,
      discountPercent: 0,
      error: "Сумма должна быть от 1 до 500000 руб.",
    };
  }

  let discount = 0;
  if (clientType === "REGULAR") discount = 10;
  if (clientType === "VIP") discount = 20;

  if (hasPromo) {
    if (clientType === "ORDINARY" && promoCode === "SALE2025") discount += 5;
    if (clientType === "REGULAR") discount += 10;
    if (clientType === "VIP") discount += 15;
  }

  const finalAmount = amount * (1 - discount / 100);
  return { finalAmount, discountPercent: discount };
};
