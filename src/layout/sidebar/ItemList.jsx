import React from "react";
import { Link, NavLink } from "react-router";

const ItemList = ({title , icon , to}) => {
  return (
    <NavLink
      className="py-1 text-start pe-4 sidebar_menu_item mt-2 "
      data-section-id="dashboard_section"
      to={to}
    >
      <i className={`ms-3 icon ${icon} text-light`}></i>
      <span className="hiddenable no_wrap font_08">{title}</span>
    </NavLink>
  );
};

export default ItemList;
