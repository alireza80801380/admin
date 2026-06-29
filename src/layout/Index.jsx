import IndexContent from "./content/Index";
import IndexNav from "./navbar/Index";
import IndexSide from "./sidebar/Index";
import useLogin from "../hooks/useLogin";
import { Navigate } from "react-router";

const Index = () => {
  const [isLogin, loading] = useLogin();

  if (loading) {
    return (
      <div className="h-dvh flex items-center justify-center bg-blue-400">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (!isLogin) {
    return <Navigate to="/auth/login" />;
  }

  return (
    <>
      <IndexContent />
      <IndexNav />
      <IndexSide />
    </>
  );
};

export default Index;
