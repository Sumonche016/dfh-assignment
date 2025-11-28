/**
 * Card number display component with show/hide functionality
 */
const CardNumberDisplay = ({ cardNumber, showCardNumber }) => {
  const formatCardNumber = (number, show) => {
    const parts = number.split(" ");
    if (show) {
      return parts;
    }
    return parts.map((part, index) =>
      index < parts.length - 1 ? "••••" : part
    );
  };

  const formattedNumber = formatCardNumber(cardNumber, showCardNumber);

  return (
    <div className="flex items-center gap-2 md:gap-3 text-lg md:text-xl font-normal tracking-wider">
      {formattedNumber.map((part, index) => (
        <span key={index}>{part}</span>
      ))}
    </div>
  );
};

export default CardNumberDisplay;
