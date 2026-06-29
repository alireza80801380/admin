import React from "react";
import { useNavigate } from "react-router";
import HasPermissition from "../../../components/HasPermissition";
import ActionIcon from "../../../components/ActionIcon";

const ProductActions = ({ item, handleDelete, setEditId,handle_toggel_status }) => {
  const navigate = useNavigate();

  return (
    <>
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-edit"}
            color={"warning"}
            modal={"#add_product_modal"}
            onClick={() => setEditId(item.id)}
          />
        }
        title="update_product"
      />
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-book"}
            color={"success"}
            onClick={() => navigate("/product/atteributs", { state: item })}
          />
        }
        title="create_product_attr"
      />

      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-image"}
            color={"success"}
            onClick={() => navigate("/product/gallery", { state: item })}
          />
        }
        title="create_product_image"
      />

      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-times"}
            color={"danger"}
            onClick={() => handleDelete(item.id)}
          />
        }
        title="delete_product"
      />

      <ActionIcon
        icon={"fa-bell"}
        color={"warning"}
        onClick={() => handle_toggel_status(item.id)}
      />
    </>
  );
};

export default ProductActions;
