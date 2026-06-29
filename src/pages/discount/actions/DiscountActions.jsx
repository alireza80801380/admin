import React from "react";
import { useNavigate } from "react-router";
import HasPermissition from "../../../components/HasPermissition";
import ActionIcon from "../../../components/ActionIcon";

const DiscountActions = ({ item, handelDelete }) => {
  const navigate = useNavigate();
  return (
    <>
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-edit"}
            color={"warning"}
            onClick={() => navigate("/Discount/discountModal", { state: item })}
          />
        }
        title="update_discount"
      />

      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-times"}
            color={"danger"}
            onClick={() => handelDelete(item.id)}
          />
        }
        title="delete_discount"
      />
    </>
  );
};

export default DiscountActions;
