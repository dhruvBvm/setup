import React from "react";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <>
      <nav>This is Navbar</nav>
      <Outlet />
      <footer>This is Footer</footer>
    </>
  );
};

export default AuthLayout;
