import { Outlet } from "react-router";

const AppLayout = () => {
  return (
    <>
      <nav>This is Navbar.</nav>
      <Outlet />
      <footer>This is Footer.</footer>
    </>
  );
};

export default AppLayout;
