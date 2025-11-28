const Header = ({ setIsSidebarOpen }) => {
  return (
    <header className="bg-primary-500 text-inverse p-4 md:col-span-2 flex items-center justify-between shadow-md">
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          className="md:hidden p-2 hover:bg-primary-600 rounded-button transition"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        <h1 className="text-xl font-bold">App Header</h1>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm ">User</span>
      </div>
    </header>
  );
};

export default Header;
