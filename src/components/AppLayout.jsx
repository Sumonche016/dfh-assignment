import Sidebar from "./Sidebar";
import BottomNavigation from "./BottomNavigation";
import { Outlet } from "react-router-dom";
import { useState } from "react";

const AppLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="grid grid-cols-[1fr] lg:grid-cols-[22rem_1fr] md:grid-cols-[15rem_1fr] grid-rows-[auto_1fr] h-screen">
      <Sidebar
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      <main className="p-4 md:p-6 overflow-auto pb-20 md:pb-6 bg-gradient-to-br from-[#0C365A] to-[#0C365A] md:bg-none md:bg-white">
        <Outlet />
      </main>
      <BottomNavigation />
    </div>
  );
};

export default AppLayout;
