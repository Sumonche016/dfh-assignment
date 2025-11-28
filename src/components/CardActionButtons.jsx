import { CARD_ACTIONS } from "../constants/cards";
import freezeCardIcon from "../assets/icons/Freeze card.svg";
import setSpendLimitIcon from "../assets/icons/Set spend limit.svg";
import addToGPayIcon from "../assets/icons/add-to-gpay.svg";
import replaceCardIcon from "../assets/icons/replace card.svg";
import deactivateCardIcon from "../assets/icons/Deactivate card.svg";

const CardActionButtons = ({ isMobile = false }) => {
  const iconMap = {
    "Freeze card.svg": freezeCardIcon,
    "Set spend limit.svg": setSpendLimitIcon,
    "add-to-gpay.svg": addToGPayIcon,
    "replace card.svg": replaceCardIcon,
    "Deactivate card.svg": deactivateCardIcon,
  };

  const actions = CARD_ACTIONS.map((action) => ({
    ...action,
    icon: iconMap[action.icon],
  }));

  if (isMobile) {
    return (
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 justify-around py-5 bg-[#EDF3FF]">
        {actions.map((action) => (
          <button
            key={action.id}
            className="flex flex-col items-center gap-2 group flex-shrink-0"
          >
            <img src={action.icon} alt={action.alt} />
            <span className="text-[10px] text-gray-700 font-medium text-center whitespace-nowrap">
              {action.shortLabel.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  {i < action.shortLabel.split("\n").length - 1 && <br />}
                </span>
              ))}
            </span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex justify-between gap-4">
      {actions.map((action) => (
        <button
          key={action.id}
          className="flex flex-col items-center gap-2 group"
        >
          <img src={action.icon} alt={action.alt} />
          <span className="text-xs text-gray-700 font-medium text-center">
            {action.label.split("\n").map((line, i) => (
              <span key={i}>
                {line}
                {i < action.label.split("\n").length - 1 && <br />}
              </span>
            ))}
          </span>
        </button>
      ))}
    </div>
  );
};

export default CardActionButtons;
