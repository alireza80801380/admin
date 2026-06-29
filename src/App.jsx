import AdminContext from "./context/AdminContext";
import { BrowserRouter, useLocation } from "react-router";
import Index from "./layout/Index";
import AuthLayout from "./layout/authLayout/AuthLayout";
import { Provider } from "react-redux";
import { store } from "./redux/store";

const App = () => {
  const location = useLocation();

  return (
    <Provider store={store}>
      <AdminContext>
        {location.pathname.includes("/auth") ? <AuthLayout /> : <Index />}
      </AdminContext>
    </Provider>
  );
};

export default App;
