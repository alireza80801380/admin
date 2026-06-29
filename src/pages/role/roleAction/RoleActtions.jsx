import React from "react";
import { useNavigate } from "react-router";
import HasPermissition from "../../../components/HasPermissition";
import ActionIcon from "../../../components/ActionIcon";

const RoleActtions = ({ item, handelDelete }) => {
  const navigate = useNavigate();
  return (
    <>
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-edit"}
            color={"warning"}
            onClick={() =>
              navigate("/role/addRole", { state: { item, editType: "role" } })
            }
          />
        }
        title="update_role"
      />
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-file"}
            color={"success"}
            onClick={() =>
              navigate("/role/addRole", {
                state: { item, editType: "permission" },
              })
            }
          />
        }
        title={"update_role_permissions"}
      />
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-times"}
            color={"danger"}
            onClick={() => handelDelete(item.id)}
          />
        }
        title="delete_role"
      />

   
    </>
  );
};

export default RoleActtions;
