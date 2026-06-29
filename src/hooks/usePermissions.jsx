import { useSelector } from "react-redux";

const usePermissions = () => {
  const { user } = useSelector((state) => state.roleReducer);
  const isAdmin = user && user.roles.some((role) => role.title === "admin");
  let permissions = [];
  if (user) {
    for (const role of user.roles) {
      permissions.push(...role.permissions);
    }
  }
  return [isAdmin, permissions];
};

export default usePermissions;
