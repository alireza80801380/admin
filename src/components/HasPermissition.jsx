import { Navigate, useNavigate } from "react-router";
import usePermissions from "../hooks/usePermissions";

const HasPermissition = ({ component, title }) => {
  const [isAdmin, permissition] = usePermissions();
  const navigate = useNavigate();
  if (typeof title === "object") {
    const haspermissitions = title.some((item) => permissition.some((i) => i.title === item));
    if (haspermissitions || isAdmin) {
      return component;
    } else {
      return null;
    }
  } else {
    const haspermissitions = permissition.some((item) => item.title === title);
    if (haspermissitions || isAdmin) {
      return component;
    } else {
      return navigate(-1);
    }
  }
};

export default HasPermissition;
