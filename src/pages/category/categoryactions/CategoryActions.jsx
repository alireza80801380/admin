import React from "react";
import { useNavigate, useParams } from "react-router";
import { CategoryContext } from "../../../layout/content/categoryContext/Index";
import HasPermissition from "../../../components/HasPermissition";
import ActionIcon from "../../../components/ActionIcon";

const CategoryActions = ({ item, handelDelete }) => {
  const navigate = useNavigate();
  const params = useParams();
  const { setEditId } = React.useContext(CategoryContext);

  return (
    <>
      {!params.id && (
        <HasPermissition
          component={
            <ActionIcon
              icon={"fa-project-diagram"}
              color={"info"}
              onClick={() => navigate("/Category/" + item.id, { state: item })}
            />
          }
          title="read_category_attrs"
        />
      )}
      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-edit"}
            modal={"#add_product_category_modal"}
            color={"warning"}
            onClick={() => setEditId(item.id)}
          />
        }
        title={"update_category"}
      />

      {item.parent_id ? (
        <ActionIcon
          icon={"fa-book"}
          color={"success"}
          onClick={() =>
            navigate(`/category/${item.id}/atteributs`, { state: item })
          }
        />
      ) : null}

      <HasPermissition
        component={
          <ActionIcon
            icon={"fa-times"}
            color={"danger"}
            onClick={() => handelDelete(item.id)}
          />
        }
        title={"delete_category"}
      />
    </>
  );
};

export default CategoryActions;
