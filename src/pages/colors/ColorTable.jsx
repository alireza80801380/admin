import React, { useEffect, useState } from "react";
import { deleteColor, getColor } from "../../services/color";
import { alert, confirm } from "../../utils/sweetAlert";
import PageTable from "../../components/PageTabel";
import ColorActionss from "./colorActions/ColorActionss";
import ColorsModal from "./ColorsModal";

const ColorTable = () => {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);  

  const hadelDelete = async (id) => {
    try {
      const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
      const { isConfirmed } = res;
      if (isConfirmed) {
        const res = await deleteColor(id);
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
    const res = await getColor();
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
    { field: "", title: "کد", elements: (item) => <input type="color" value={item.code} disabled /> },
    { field: "", title: "عملیات", elements: (item) => <ColorActionss item={item} handelDelete={hadelDelete} setEditId={setEditId} /> },
  ];


  return (
    <>
      <PageTable
        data={data}
        dataInfo={dataInfo}
        setButton={true}
        editId={true}
        modalId="add_color_modal"
        setEditIds={setEditId}
      />
      <ColorsModal setData={setData} editId={editId} />
    </>
  );
};

export default ColorTable;
