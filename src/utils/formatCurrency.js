/**
 * Currency formatting utility
 */
export const formatCurrency = (amount, showSign = false) => {
  const formatted = Math.abs(amount).toFixed(2);
  const sign = amount > 0 ? "+ " : "- ";
  return showSign ? `${sign}$${formatted}` : `$${formatted}`;
};
