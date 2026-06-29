import React from "react";
import { useNavigate } from "react-router";
import ActionIcon from "../../../components/ActionIcon";
import HasPermissition from "../../../components/HasPermissition";

const ActionOrder = ({ item, handleDelete }) => {
    const navigate = useNavigate();
  return (
    <>
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-shopping-cart"}
            color={"info"}
            onClick={() => navigate("/Order/orderModal", { state: item })}
          />
        }
        title="read_order"
      />

      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-trash"}
            color={"danger"}
            onClick={() => handleDelete(item.id)}
          />
        }
        title="delete_order"
      />
    </>
  );
};

export default ActionOrder;
