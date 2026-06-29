import React from "react";
import HasPermissition from "../../../components/HasPermissition";
import ActionIcon from "../../../components/ActionIcon";

const Deliveryaction = ({ item, handelDelete, setEditId }) => {
  return (
    <>
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-edit"}
            color={"warning"}
            onClick={() => setEditId(item)}
            modal={"#add_delivery_modal"}
          />
        }
        title="update_delivery"
      />
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-times"}
            color={"danger"}
            onClick={() => handelDelete(item.id)}
          />
        }
        title="delete_delivery"
      />
    </>
  );
};

export default Deliveryaction;
