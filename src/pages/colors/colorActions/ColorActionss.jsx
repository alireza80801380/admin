import React from "react";
import HasPermissition from "../../../components/HasPermissition";
import ActionIcon from "../../../components/ActionIcon";

const ColorActionss = ({ item, handelDelete, setEditId }) => {
  return (
    <>
    <HasPermissition
        component={
          <ActionIcon
            icon={"fa-edit"}
            color={"warning"}
            modal={"#add_color_modal"}
            onClick={() => setEditId(item)}
          />
        }
        title="update_color"
      />
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-times"}
            color={"danger"}
            onClick={() => handelDelete(item.id)}
          />
        }
        title="delete_color"
      />
    </>
  );
};

export default ColorActionss;
