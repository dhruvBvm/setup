import ReduxProvider from "./Providers/ReduXProvider/ReduXProvider";
import { BrowserRouter, Routes } from "react-router";
import AppRoutes from "./Routes/AppRoutes";
import AuthRoutes from "./Routes/AuthRoutes";

const App = () => {
  return (
    <ReduxProvider>
      <BrowserRouter>
        <Routes>
          {AppRoutes()}
          {AuthRoutes()}
        </Routes>
      </BrowserRouter>
    </ReduxProvider>
  );
};

export default App;
