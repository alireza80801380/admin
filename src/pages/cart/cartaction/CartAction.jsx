import React from "react";
import HasPermissition from "../../../components/HasPermissition";
import ActionIcon from "../../../components/ActionIcon";
import { useNavigate } from "react-router";

const CartAction = ({ item, handleDelete }) => {
  const navigate = useNavigate();
  return (
    <>
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-edit"}
            color={"warning"}
            onClick={() => navigate("/Cart/addcart", { state: item })}
          />
        }
        title="update_cart"
      />

      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-trash"}
            color={"danger"}
            onClick={() => handleDelete(item.id)}
          />
        }
        title="delete_cart"
      />
    </>
  );
};

export default CartAction;
