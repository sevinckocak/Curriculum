import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <div className="bg-stone-500 h-screen flex flex-col">
      <Outlet />
    </div>
  );
};

export default MainLayout;