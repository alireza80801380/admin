import React from "react";
import HasPermissition from "../../../components/HasPermissition";
import ActionIcon from "../../../components/ActionIcon";

const ActionAttributes = ({ item, handelDelete, setEditId }) => {
  return (
    <>
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-edit"}
            color={"warning"}
            onClick={() => setEditId(item)}
          />
        }
        title="read_category_attr"
      />
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-trash"}
            color={"danger"}
            onClick={() => handelDelete(item.id)}
          />
        }
        title="delete_category_attr"
      />
    </>
  );
};

export default ActionAttributes;
