import React from "react";
import ActionIcon from "../../../components/ActionIcon";
import HasPermissition from "../../../components/HasPermissition";

const BrandActions = ({ item, handelDelete, setEditId }) => {
  return (
    <>
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-edit"}
            color={"warning"}
            modal={"#add_brand_modal"}
            onClick={() => setEditId(item.id)}
          />
        }
        title="update_brand"

      />

      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-trash"}
            color={"danger"}
            onClick={() => handelDelete(item.id)}
          />
        }
        title="delete_brand"
      />
    </>
  );
};

export default BrandActions;
