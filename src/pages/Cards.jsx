import { useState } from "react";
import Icon from "../components/Icon";
import CreditCardSection from "../components/CreditCardSection";
import Tabs from "../components/ui/Tabs";
import Button from "../components/ui/Button";
import { CARD_TABS, CARD_INFO } from "../constants/cards";

const Cards = () => {
  const [activeTab, setActiveTab] = useState("credit");

  return (
    <div className="h-full flex flex-col">
      {/* Mobile: Available Credit Header */}
      <div className="md:hidden px-4 py-5 -mx-4 -mt-4">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="text-xs text-blue-200 mb-1">Available credit</div>
            <div className="text-[18px] font-bold text-white">
              $
              {CARD_INFO.availableCredit.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </div>
          </div>
          <Button variant="ghost" size="sm" className="text-[#9AC0FA]">
            <Icon name="plus" color="#9AC0FA" />
            New card
          </Button>
        </div>
      </div>

      {/* Tabs Container */}
      <div className="md:hidden flex justify-start gap-0 px-2 -mt-2 mb-5 overflow-x-auto">
        <Tabs
          tabs={CARD_TABS}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>

      {/* Desktop: Tabs and Button Container */}
      <div className="hidden md:flex justify-between items-center mb-6">
        <Tabs
          tabs={CARD_TABS}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        <Button variant="default" size="md">
          <Icon name="plus" className="h-5 w-5" color="white" />
          New card
        </Button>
      </div>

      {/* Tab Content */}
      <div className="flex-1 md:overflow-auto pb-4 md:pb-0">
        {activeTab === "credit" && <CreditCardSection />}
        {activeTab === "debit" && (
          <div className="text-gray-600">Debit cards content</div>
        )}
        {activeTab === "virtual" && (
          <div className="text-gray-600">Virtual cards content</div>
        )}
      </div>
    </div>
  );
};

export default Cards;
