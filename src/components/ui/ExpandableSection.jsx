/**
 * Reusable ExpandableSection component
 */
import { useState } from "react";
import downArrowIcon from "../../assets/icons/down-arrow.svg";

const ExpandableSection = ({
  id,
  label,
  icon,
  iconAlt,
  children,
  isExpanded: controlledExpanded,
  onToggle: controlledOnToggle,
  defaultExpanded = false,
}) => {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);

  const isControlled = controlledExpanded !== undefined;
  const isExpanded = isControlled ? controlledExpanded : internalExpanded;

  const handleToggle = () => {
    if (isControlled && controlledOnToggle) {
      controlledOnToggle(id);
    } else {
      setInternalExpanded(!internalExpanded);
    }
  };

  return (
    <div
      className={`bg-[#FAFCFF] border transition-all duration-500 rounded-xl ${
        isExpanded ? "border-[#F5F5F5]" : "border-[#FAFCFF]"
      }`}
      style={{ boxShadow: "0px 0px 8px 0px rgba(0, 0, 0, 0.1)" }}
    >
      <button
        onClick={handleToggle}
        className="w-full flex items-center justify-between px-4 md:px-5 py-3.5 md:py-4 hover:bg-gray-50 group min-h-[52px] md:h-[56px]"
      >
        <div className="flex items-center gap-3">
          <img
            src={icon}
            alt={iconAlt || label}
            className="w-5 h-5 md:w-6 md:h-6"
          />
          <span className="text-sm font-medium text-gray-700">{label}</span>
        </div>
        <img
          src={downArrowIcon}
          alt="toggle"
          className={`w-4 h-4 md:w-5 md:h-5 transition-transform duration-500 ease-in-out ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-500 ease-in-out ${
          isExpanded
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden rounded-b-xl">{children}</div>
      </div>
    </div>
  );
};

export default ExpandableSection;
