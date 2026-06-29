import React from "react";
import AuthFormLogin from "../../pages/auth/AuthFormLogin";
import { Navigate, Route, Routes } from "react-router";
import Logout from "../../pages/auth/LogOut";
import useLogin from "../../hooks/useLogin";

const AuthLayout = () => {
  const [isLogin] = useLogin();
  return (
    <>
      {isLogin ? (
        <Navigate to="/" />
      ) : (
        <Routes>
          <Route path="/auth/login" element={<AuthFormLogin />} />
          <Route path="/auth/logout" element={<Logout />} />
        </Routes>
      )}
    </>
  );
};

export default AuthLayout;
