import { number, object, string } from "yup";
import { addGuarantee, editGuarantee } from "../../services/guaranti";
import { alert } from "../../utils/sweetAlert";

export const initailValues = {
  title: "",
  descriptions: "",
  length: "",
  length_unit: "",
};

export const onSubmit = async (values, setData, editId) => {
  if (editId) {
    const res = await editGuarantee(editId.id, values);    
    if (res.status === 200) {
      alert("ویرایش با موفقیت انجام شد", true);
      setData((data) => {
        const index = data.findIndex((item) => item.id === editId.id);
        data[index] = res.data.data;
        return [...data];
      });
    }
  } else {
    const res = await addGuarantee(values);
    if (res.status === 201) {
      alert("افزودن با موفقیت انجام شد", true);
      setData((data) => [...data, res.data.data]);
    }
  }
};

export const validationSchema = object({
  title: string().required("لطفا عنوان را وارد کنید"),
  descriptions: string().required("لطفا توضیحات را وارد کنید"),
  length: number().required("لطفا طول را وارد کنید"),
  length_unit: string().required("لطفا واحد زمان را وارد کنید"),
});
