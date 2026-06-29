import React, { useEffect, useState } from "react";
import PageTable from "../../components/PageTabel";
import BrandActions from "./brandactions/BrandActions";
import BrandModal from "./BrandModal";
import { deleteBrand, getBrands } from "../../services/brand";
import { alert, confirm } from "../../utils/sweetAlert";

const BrandTable = () => {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);

  const handelDelete = async (id) => {
    try {
      const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
      const { isConfirmed } = res;
      if (isConfirmed) {
        const res = await deleteBrand(id);
        if (res.status === 200) {
          alert("پاک شد", true);
          setData(data.filter((item) => item.id !== id));
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getDataBrand = async () => {
    const res = await getBrands();
    if (res.status === 200) {
      setData(res.data.data);
    }
  };

  useEffect(() => {
    getDataBrand();
  }, []);

  const dataInfo = [
    { field: "id", title: "#" },
    { field: "original_name", title: "نام" },
    { field: "persian_name", title: "نام فارسی" },
    { field: "descriptions", title: "توضیح" },
    {
      field: "",
      title: "لوگو",
      elements: (item) => (
        <div className="flex items-center justify-center">
          <img
            src={`https://ecomadminapi.azhadev.ir/${item.logo}`}
            className="w-8"
            alt="logo"
          />
        </div>
      ),
    },
    {
      field: "",
      title: "عملیات",
      elements: (item) => (
        <BrandActions
          item={item}
          handelDelete={handelDelete}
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
        modalId="add_brand_modal"
        setEditIds={setEditId}
      />
      <BrandModal setData={setData} editId={editId} />
    </>
  );
};

export default BrandTable;
