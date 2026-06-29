import React from "react";
import RightNavbar from "./RightNavbar";
import LeftNavbar from "./LeftNavbar";
import AdminContext from "../../context/AdminContext";

const IndexNav = () => {
  return (
      <nav className="navbar fixed-top navbar-dark bg-secondary top_navbar py-0">
        <div className="container-fluid h-100 pe-0">
          <RightNavbar />
          <LeftNavbar />
        </div>
      </nav>
  );
};

export default IndexNav;
