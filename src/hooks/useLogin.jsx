import React, { use, useEffect, useState } from "react";
import { isLoggedIn } from "../services/authServices";
import { useDispatch } from "react-redux";
import { getRoleSuccess } from "../redux/roles/actionRoles";

const useLogin = () => {
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  const getUser = async () => {
    try {
      const res = await isLoggedIn();
      if (res.status == 200) {
        setIsLogin(true);
        setLoading(false);
        dispatch(getRoleSuccess(res.data));
      }
    } catch (e) {
      console.log(e);
      setIsLogin(false);
      setLoading(false);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return [isLogin, loading];
};

export default useLogin;
