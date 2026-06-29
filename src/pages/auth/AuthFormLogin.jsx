import "../../../public/assets/css/formik.css";
import { LuUser } from "react-icons/lu";
import { Form, Formik } from "formik";
import { boolean, number, object, string } from "yup";
import AuthFormikControl from "../../components/authFormik/AuthFormikControl";
import { login } from "../../services/authServices";
import { useNavigate } from "react-router";

const initialValues = {
  moblie: "",
  password: "",
  remember_me: false,
};

const onSubmit = async (values, navigate) => {  
  try {
    const token = await login(values);  
    if (token.status == 200) {
      localStorage.setItem("token", token.data.token);      
      navigate("/");
    }
  } catch (error) {
    console.log(error);
  }
};

const validationSchema = object({
  moblie: number().required("لطفا شماره موبایل خود را وارد کنید"),
  password: string()
    .required("لطفا پسورد خود را وارد کنید")
    .min(6, "حداقل 8 کاراکتر"),
  remember_me: boolean(),
});

const AuthFormLogin = () => {
  const navigate = useNavigate();

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values) => onSubmit(values, navigate)}
    >
      {() => {
        return (
          <div className="w-full h-dvh flex items-center justify-center bg-gradient-to-b animation">
            <div className="w-1/3 bg-linear-to-r from-blue-300/50 to-cyan-600/50 rounded-lg shadow-lg p-6">
              <Form className="w-full flex flex-col">
                <h2 className="font-bold mb-6 text-white text-7xl flex items-center justify-center">
                  <LuUser />
                </h2>

                <AuthFormikControl
                  control="input"
                  label="موبایل"
                  name="moblie"
                  type="text"
                  placeholder="موبایل کاربر"
                  className="rounded-lg bg-gray-700/50 w-full h-10 p-2 mb-5 placeholder:text-white "
                />

                <AuthFormikControl
                  control="input"
                  label="پسورد"
                  name="password"
                  type="password"
                  placeholder="رمز کاربر"
                  className="rounded-lg bg-gray-700/50 w-full h-10 p-2 mb-5 placeholder:text-white "
                />

                <AuthFormikControl
                  control="switch"
                  label="مرا به خاطر بسپار"
                  name="remember_me"
                  type="checkbox"
                />
                <div className="flex justify-center w-full">
                  <button
                    className="w-32 h-16 text-white bg-cyan-700 text-center hover:bg-cyan-800 transition-colors rounded shadow-2xl mt-5"
                    type="submit"
                  >
                    وارد شو
                  </button>
                </div>
              </Form>
            </div>
          </div>
        );
      }}
    </Formik>
  );
};

export default AuthFormLogin;
