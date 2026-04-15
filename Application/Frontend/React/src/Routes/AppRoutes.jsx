import AppLayout from "../Components/Layouts/AppLayout/AppLayout";
import { Route } from "react-router";
import About from "../Pages/About/About";
import Contact from "../Pages/Contact/Contact";
import Home from "../Pages/Home/Home";

const AppRoutes = () => {
  return (
    <>
    <Route path="/" element={<AppLayout />}>
      <Route index element={<Home/>} />
      <Route path="about" element={<About/>} />
      <Route path="contact" element={<Contact/>} />
    </Route>
    </>
  );
};

export default AppRoutes;
