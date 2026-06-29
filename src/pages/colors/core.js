import { object, string } from "yup";
import { addColor, editColor } from "../../services/color";
import { alert } from "../../utils/sweetAlert";

export const initailValues = {
  title: "",
  code: "#000000", // <-- مقدار پیش‌فرض معتبر
};

export const onSubmit = async (values, setData, editData) => {  

  if (editData) {
    const res = await editColor(editData.id, values);
    if (res.status === 200) {
      alert("ویرایش با موفقیت انجام شد", true);
      setData((data) => {
        const index = data.findIndex((item) => item.id === editData.id);
        data[index] = res.data.data;
        return [...data];
      });
    }
  } else {
    const res = await addColor(values);
    if (res.status === 201) {
      alert("افزودن با موفقیت انجام شد", true);
      setData((data) => [...data, res.data.data]);
    }
  }

};

export const validationSchema = object({
  title: string().required("لطفا نام را وارد کنید"),
  code: string(),
});
