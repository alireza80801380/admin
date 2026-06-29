import React from "react";
import HasPermissition from "../../../components/HasPermissition";
import ActionIcon from "../../../components/ActionIcon";

const GuaranteeActions = ({item,handelDelete,setEditId}) => {
  return (
      <>
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-edit"}
            color={"warning"}
            modal={"#add_guarantee_modal"}
            onClick={() => setEditId(item)}
          />
        }
        title="update_guarantee"
      />
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-times"}
            color={"danger"}
            onClick={() => handelDelete(item.id)}
          />
        }
        title="delete_guarantee"
      />
      </>
  );
};

export default GuaranteeActions;
