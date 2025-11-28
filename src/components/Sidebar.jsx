import { NavLink } from "react-router-dom";
import Icon from "./Icon";
import { NAVIGATION_ITEMS, PROFILE_NAV_ITEM } from "../constants/navigation";
import UserIcon from "../assets/icons/profile.svg";
import LogoIcon from "../assets/icons/logo.png";

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {
  return (
    <>
      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-neutral-900 bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:sticky top-0 left-0 h-screen bg-[#0C365A] border-r border-border
          transform transition-transform duration-300 z-50
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 lg:w-[22rem] w-[15rem]
          flex flex-col
        `}
      >
        {/* Top Section - Logo */}
        <div className="p-6">
          <div className="flex items-center gap-3">
            <img src={LogoIcon} alt="Logo" />
            <h1 className="text-white text-lg">
              ITO Health<span className="font-semibold">Base</span>
            </h1>
          </div>
        </div>

        {/* Middle Section - Navigation Items */}
        <div className="flex-1 p-6 overflow-y-auto flex items-center">
          <nav className="space-y-4 w-full">
            {NAVIGATION_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                    isActive
                      ? "bg-white text-[#325BAF] font-semibold"
                      : "text-white hover:bg-white/10"
                  }`
                }
                onClick={() => setIsSidebarOpen(false)}
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      name={item.icon}
                      className="w-6 h-6"
                      color={isActive ? "#325BAF" : "#DDDDDD"}
                    />
                    <span>{item.name}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Section - Profile Button */}
        <div className="p-6">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition text-white">
            <img src={UserIcon} alt="Profile" className="w-6 h-6" />
            <span className="font-medium">{PROFILE_NAV_ITEM.name}</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
