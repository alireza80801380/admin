import React, { useEffect, useState } from "react";
import PageTable from "../../components/PageTabel";
import { getAllPermissions } from "../../services/permissions";

const PermissionTable = () => {
 const [data, setData] = useState([]);


  const getData = async () => {
    const res = await getAllPermissions();
    if (res.status === 200) {
      setData(res.data.data);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const dataInfo = [
    { field: "id", title: "#" },
    { field: "title", title: "عنوان" },
    { field: "description", title: "توضیحات" },
  ];


  return (
    <>
      <PageTable
        data={data}
        dataInfo={dataInfo}
      />
    </>
  );
};

export default PermissionTable;
