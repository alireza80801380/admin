import moment from "moment-jalaali";
import React from "react";

const CategoryDate = ({data}) => {
  return (
    <div className="text-center">
      {moment(data.created_at).format("jYYYY/jMM/jDD")}
    </div>
  );
};

export default CategoryDate;
