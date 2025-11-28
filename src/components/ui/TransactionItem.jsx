/**
 * Reusable TransactionItem component
 */
import { getTransactionIcon } from "../../utils/iconMapper";
import { formatCurrency } from "../../utils/formatCurrency";

const TransactionItem = ({ transaction, index, isExpanded }) => {
  const roundedClass =
    transaction.shape === "circle" ? "rounded-full" : "rounded-lg";

  return (
    <div
      className={`flex items-center justify-between px-4 md:px-5 py-3 md:py-3.5 border-b border-gray-100 transition-all duration-500 ease-in-out min-h-[60px] md:min-h-[64px] ${
        isExpanded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
      }`}
      style={{
        transitionDelay: `${index * 80}ms`,
      }}
    >
      <div className="flex items-center gap-3 md:gap-3.5">
        <div
          className={`w-9 h-9 ${transaction.iconColor} ${roundedClass} flex items-center justify-center flex-shrink-0`}
        >
          <img
            src={getTransactionIcon(transaction.icon)}
            alt={transaction.name}
            className="w-5 h-5 object-contain"
          />
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-gray-900">
            {transaction.name}
          </p>
          <p className="text-xs text-gray-500">{transaction.date}</p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 md:gap-2">
        <span
          className={`text-sm font-medium ${
            transaction.amount > 0 ? "text-[#10B981]" : "text-gray-700"
          }`}
        >
          {formatCurrency(transaction.amount, true)}
        </span>
        <svg
          className="w-3 h-3 md:w-3.5 md:h-3.5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </div>
    </div>
  );
};

export default TransactionItem;
