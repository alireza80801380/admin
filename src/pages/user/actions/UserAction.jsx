import React from "react";
import { useNavigate } from "react-router";
import HasPermissition from "../../../components/HasPermissition";
import ActionIcon from "../../../components/ActionIcon";

const UserAction = ({ item, handelDelete }) => {
  const navigate = useNavigate();
  return (
    <>
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-edit"}
            color={"warning"}
            onClick={() => navigate("/user/userModal", { state: item })}
          />
        }
        title="update_user"
      />
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-trash"}
            color={"danger"}
            onClick={() => handelDelete(item.id)}
          />
        }
        title="delete_user"
      />
    </>
  );
};

export default UserAction;
