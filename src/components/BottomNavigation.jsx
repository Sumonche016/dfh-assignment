import { useNavigate, useLocation } from "react-router-dom";
import Icon from "./Icon";
import { NAVIGATION_ITEMS, PROFILE_NAV_ITEM } from "../constants/navigation";
import UserIcon from "../assets/icons/profile.svg";

const BottomNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const allNavItems = [...NAVIGATION_ITEMS, PROFILE_NAV_ITEM];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-[1001]">
      <div className="flex justify-around items-center h-16">
        {allNavItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center gap-1 flex-1 h-full ${
                isActive ? "bg-blue-50" : ""
              }`}
            >
              {item.icon === "profile" ? (
                <img
                  src={UserIcon}
                  alt="Profile"
                  className={`w-6 h-6 ${
                    isActive ? "opacity-100" : "opacity-60"
                  }`}
                />
              ) : (
                <Icon
                  name={item.icon}
                  className="w-6 h-6"
                  color={isActive ? "#325BAF" : "#9CA3AF"}
                />
              )}
              <span
                className={`text-[10px] font-medium ${
                  isActive ? "text-[#325BAF]" : "text-gray-500"
                }`}
              >
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNavigation;
