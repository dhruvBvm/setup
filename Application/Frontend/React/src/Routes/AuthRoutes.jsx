import { Route } from "react-router";
import AuthLayout from "../Components/Layouts/AuthLayout/AuthLayout";

const AuthRoutes = () => {
  return (
    <Route path="/auth" element={<AuthLayout />}>
      <Route index element={<h1>this is Home page</h1>} />
      <Route path="signup" element={<h1>this is About page</h1>} />
      <Route path="login" element={<h1>this is Contact page</h1>} />
    </Route>
  );
};

export default AuthRoutes;
