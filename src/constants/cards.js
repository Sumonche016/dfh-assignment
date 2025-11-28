/**
 * Card-related constants
 */
export const CARD_TABS = [
  { id: "credit", label: "My credit cards" },
  { id: "debit", label: "My debit cards" },
  { id: "virtual", label: "My virtual cards" },
];

export const CARD_ACTIONS = [
  {
    id: "freeze",
    icon: "Freeze card.svg",
    alt: "Freeze card",
    label: "Freeze card",
    shortLabel: "Freeze\ncard",
  },
  {
    id: "spendLimit",
    icon: "Set spend limit.svg",
    alt: "Set spend limit",
    label: "Set spend\nlimit",
    shortLabel: "Set spend\nlimit",
  },
  {
    id: "addToGPay",
    icon: "add-to-gpay.svg",
    alt: "Add to GPay",
    label: "Add to\nGPay",
    shortLabel: "Add to\nGPay",
  },
  {
    id: "replace",
    icon: "replace card.svg",
    alt: "Replace card",
    label: "Replace card",
    shortLabel: "Replace\ncard",
  },
  {
    id: "deactivate",
    icon: "Deactivate card.svg",
    alt: "Cancel card",
    label: "Cancel card",
    shortLabel: "Cancel\ncard",
  },
];

export const CARD_INFO = {
  holderName: "James Jones",
  cardNumber: "3910 2910 3936 8102",
  expiryDate: "12/28",
  cvv: "659",
  availableCredit: 9472.39,
  currentBalance: 2527.61,
  balanceDue: "6 Dec 2025",
};
