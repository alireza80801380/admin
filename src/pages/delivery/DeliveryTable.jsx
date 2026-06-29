import React, { useEffect, useState } from "react";
import { alert, confirm } from "../../utils/sweetAlert";
import { deleteDelivery, getDelivery } from "../../services/deliverys";
import PageTable from "../../components/PageTabel";
import Deliveryaction from "./deliveryAction/Deliveryaction";
import DeliverModal from "./DeliverModal";

const DeliveryTable = () => {
  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);

  const handelDelete = async (id) => {
    try {
      const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
      const { isConfirmed } = res;
      if (isConfirmed) {
        const res = await deleteDelivery(id);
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
    const res = await getDelivery();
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
    {
      field: "amount",
      title: "مبلغ",
    },
    {
      field: "time",
      title: "زمان",
    },
    {
      field: "",
      title: "عملیات",
      elements: (item) => (
        <Deliveryaction
          item={item}
          handelDelete={handelDelete}
          setEditId={setEditId}
        />
      ),
    },
  ];

  return (
    <>
      <PageTable data={data} dataInfo={dataInfo} />
      <DeliverModal editId={editId} setData={setData}/>
    </>
  );
};

export default DeliveryTable;
