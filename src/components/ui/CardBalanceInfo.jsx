/**
 * Reusable CardBalanceInfo component
 */
const CardBalanceInfo = ({ availableCredit, currentBalance, balanceDue }) => {
  return (
    <div className="grid grid-cols-3 gap-6 mb-8 pb-8 border-b-[3px] border-[#DCE4F3]">
      <div>
        <div className="text-xs text-gray-600 mb-2">Available credit</div>
        <div className="text-xl font-bold text-gray-900">
          $
          {availableCredit.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
      </div>
      <div className="border-[#DCE4F3]">
        <div className="text-xs text-gray-600 mb-2">Current balance</div>
        <div className="text-xl font-bold text-gray-900">
          $
          {currentBalance.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </div>
      </div>
      <div>
        <div className="text-xs text-gray-600 mb-2">Balance due</div>
        <div className="text-xl font-bold text-gray-900">{balanceDue}</div>
      </div>
    </div>
  );
};

export default CardBalanceInfo;
