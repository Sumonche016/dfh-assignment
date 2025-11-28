import { useState } from "react";
import CardActionButtons from "./CardActionButtons";
import ExpandableSection from "./ui/ExpandableSection";
import TransactionItem from "./ui/TransactionItem";
import Button from "./ui/Button";
import { TRANSACTIONS, QUICK_ACTION_SECTIONS } from "../constants/transactions";
import cardDetailsIcon from "../assets/icons/card-details.svg";
import recentTransactionIcon from "../assets/icons/recent-transaction.svg";
import cardHolderBenefitsIcon from "../assets/icons/card-holder-benifits.svg";

const CardQuickActions = () => {
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  const getSectionIcon = (sectionId) => {
    const iconMap = {
      details: cardDetailsIcon,
      transactions: recentTransactionIcon,
      benefits: cardHolderBenefitsIcon,
    };
    return iconMap[sectionId];
  };

  return (
    <div className="lg:w-full w-full flex-col h-full md:mt-0 lg:flex lg:flex-col">
      <div className="md:hidden mb-4">
        <CardActionButtons isMobile={true} />
      </div>
      <div className="space-y-3 md:space-y-4 flex flex-col">
        {QUICK_ACTION_SECTIONS.map((section) => (
          <ExpandableSection
            key={section.id}
            id={section.id}
            label={section.label}
            icon={getSectionIcon(section.id)}
            isExpanded={expandedSection === section.id}
            onToggle={toggleSection}
          >
            {section.id === "transactions" && (
              <div className="bg-[#FAFCFF] border-t border-[#F5F5F5] rounded-b-xl">
                <div
                  className="pt-2 max-h-[400px] overflow-y-auto transaction-list-scroll"
                  data-transaction-expanded={expandedSection === "transactions"}
                  style={{
                    touchAction: "pan-y",
                    overscrollBehavior: "contain",
                    WebkitOverflowScrolling: "touch",
                  }}
                  onTouchStart={(e) => {
                    if (expandedSection === "transactions") {
                      e.stopPropagation();
                    }
                  }}
                  onTouchMove={(e) => {
                    if (expandedSection === "transactions") {
                      e.stopPropagation();
                    }
                  }}
                  onWheel={(e) => {
                    if (expandedSection === "transactions") {
                      e.stopPropagation();
                      e.nativeEvent.stopImmediatePropagation();
                    }
                  }}
                  onScroll={(e) => {
                    if (expandedSection === "transactions") {
                      e.stopPropagation();
                    }
                  }}
                >
                  {TRANSACTIONS.map((transaction, index) => (
                    <TransactionItem
                      key={transaction.id}
                      transaction={transaction}
                      index={index}
                      isExpanded={expandedSection === "transactions"}
                    />
                  ))}
                </div>
                <div className="rounded-b-xl overflow-hidden">
                  <Button
                    variant="emerald"
                    className="w-full py-3 md:py-3.5 rounded-lg"
                  >
                    View all card transactions
                  </Button>
                </div>
              </div>
            )}
          </ExpandableSection>
        ))}
      </div>
    </div>
  );
};

export default CardQuickActions;
