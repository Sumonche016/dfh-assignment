import { useState } from "react";
import CardActionButtons from "./CardActionButtons";
import CardNumberDisplay from "./cards/CardNumberDisplay";
import CardVisibilityToggle from "./cards/CardVisibilityToggle";
import CardCarouselIndicator from "./cards/CardCarouselIndicator";
import CardBalanceInfo from "./ui/CardBalanceInfo";
import { CARD_INFO } from "../constants/cards";
import visaImage from "../assets/icons/visa.png";

const CreditCardDisplay = () => {
  const [showCardNumber, setShowCardNumber] = useState(false);

  return (
    <div className="flex-1 flex flex-col justify-center md:justify-center lg:justify-end">
      <div className="flex flex-col">
        {/* Card Container */}
        <div className="relative flex items-center justify-center md:justify-center lg:gap-3">
          {/* Credit Card */}
          <div className="relative w-full max-w-md md:mt-9">
            <CardVisibilityToggle
              showCardNumber={showCardNumber}
              onToggle={() => setShowCardNumber(!showCardNumber)}
            />

            <div className="bg-gradient-to-br from-[#325BAF] to-[#274177] rounded-2xl p-5 md:p-6 text-white shadow-xl aspect-[1.6256/1]">
              <div className="flex flex-col h-full justify-center space-y-4">
                {/* Card Holder Name */}
                <div className="text-base md:text-lg font-medium">
                  {CARD_INFO.holderName}
                </div>

                {/* Card Number */}
                <CardNumberDisplay
                  cardNumber={CARD_INFO.cardNumber}
                  showCardNumber={showCardNumber}
                />

                {/* Bottom Section */}
                <div className="flex justify-between items-end">
                  <div className="flex gap-3 md:gap-4 text-xs md:text-sm">
                    <div>
                      <span className="text-gray-300">EXP </span>
                      <span className="font-semibold">
                        {CARD_INFO.expiryDate}
                      </span>
                    </div>
                    <div>
                      <span className="text-gray-300">CVV </span>
                      <span className="font-semibold">
                        {showCardNumber ? CARD_INFO.cvv : "•••"}
                      </span>
                    </div>
                  </div>
                </div>
                <h4 className="absolute right-9 bottom-10">
                  <img src={visaImage} className="scale-125" alt="Visa" />
                </h4>
              </div>
            </div>
          </div>

          {/* Next Arrow - Desktop Only */}
          <button className="hidden md:flex w-10 h-10 lg:mt-0 mt-10 bg-white rounded-full items-center justify-center hover:bg-gray-50 flex-shrink-0 md:ms-5 lg:ms-0">
            <svg
              className="w-10 h-10 text-[#9AC0FA]"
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
          </button>
        </div>

        {/* Carousel Indicator */}
        <CardCarouselIndicator currentIndex={0} total={3} />

        {/* Balance Information and Actions - Desktop */}
        <div className="hidden md:block bg-blue-50 rounded-2xl p-6 mt-6">
          <CardBalanceInfo
            availableCredit={CARD_INFO.availableCredit}
            currentBalance={CARD_INFO.currentBalance}
            balanceDue={CARD_INFO.balanceDue}
          />
          <CardActionButtons isMobile={false} />
        </div>
      </div>
    </div>
  );
};

export default CreditCardDisplay;
