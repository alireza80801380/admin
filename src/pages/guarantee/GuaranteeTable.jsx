import React, { useEffect, useState } from "react";
import GuaranteeActions from "./guaranteeaction/GuaranteeActions";
import { getGuarantee } from "../../services/guaranti";
import PageTable from "../../components/PageTabel";
import GuaranteeModal from "./GuaranteeModal";
import { deleteGuarantee } from "../../services/guaranti";
import { alert, confirm } from "../../utils/sweetAlert";

const GuaranteeTable = () => {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);

  const hadelDelete = async (id) => {
    try {
      const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
      const { isConfirmed } = res;
      if (isConfirmed) {
        const res = await deleteGuarantee(id);
        if (res.status === 200) {
          alert("پاک شد", true);
          setData(data.filter((item) => item.id !== id));
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getData = async () => {
    const res = await getGuarantee();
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
    { field: "descriptions", title: "توضیح" },
    { field: "length", title: "مدت" },
    { field: "length_unit", title: "زمان" },
    {
      field: "",
      title: "عملیات",
      elements: (item) => (
        <GuaranteeActions
          item={item}
          handelDelete={hadelDelete}
          setEditId={setEditId}
        />
      ),
    },
  ];


  return (
    <>
      <PageTable
        data={data}
        dataInfo={dataInfo}
        setButton={true}
        editId={true}
        modalId="add_guarantee_modal"
        setEditIds={setEditId}
      />
      <GuaranteeModal setData={setData} editId={editId} />
    </>
  );
};

export default GuaranteeTable;
