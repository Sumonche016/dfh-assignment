/**
 * Card carousel indicator component
 */
const CardCarouselIndicator = ({ currentIndex = 0, total = 3 }) => {
  return (
    <div className="flex justify-center gap-2 mt-4">
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className={`h-2 rounded-full transition-all ${
            index === currentIndex
              ? "w-5 bg-white md:bg-[#325BAF]"
              : "w-3 bg-gray-400 md:bg-gray-300"
          }`}
        />
      ))}
    </div>
  );
};

export default CardCarouselIndicator;
