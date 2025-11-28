/**
 * Reusable Tabs component
 */
const Tabs = ({ tabs, activeTab, onTabChange, className = "" }) => {
  return (
    <div className={`flex gap-0 md:gap-8 ${className}`}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`pb-3 px-3 md:px-1 text-xs md:text-sm font-normal transition-colors relative whitespace-nowrap ${
            activeTab === tab.id
              ? "text-white md:text-gray-900"
              : "text-[#7D94AC]"
          }`}
        >
          {tab.label}
          {activeTab === tab.id && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#9AC0FA]" />
          )}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
