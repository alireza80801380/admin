import React, { useEffect } from "react";
import { fewer_products, toggle_notification } from "../../services/product";
import ActionIcon from "../../components/ActionIcon";
import { alert } from "../../utils/sweetAlert";

const Table = () => {
  const [data, setData] = React.useState([]);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const res = await fewer_products();
    setData(res.data.data);
  };

  const handle_toggel_status = async (id) => {
    const res = await toggle_notification(id);
    if (res.status === 200) {
      alert("وضعیت با موفقیت تغییر یافت", true);
      setData(data.filter((item) => item.id !== id));
    }
  };

  const handle_notification = (item) => {
    return (
      <ActionIcon
        icon={"fa-bell"}
        color={"danger"}
        onClick={() => handle_toggel_status(item.id)}
      />
    );
  };

  return data.length === 0 ? (
    <p className="text-center">محصولی روبه پایانی وجود ندارد</p>
  ) : (
    <table className="table table-responsive text-center table-hover table-bordered no_shadow_back_table font_08">
      <thead className="table-secondary">
        <tr>
          <th>#</th>
          <th>دسته</th>
          <th>عنوان</th>
          <th>موجودی</th>
          <th>وضعیت</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <tr key={index}>
            <td>{item.id}</td>
            <td>{item.categories[0].title}</td>
            <td>{item.title}</td>
            <td>{item.stock}</td>
            <td>{handle_notification(item)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
