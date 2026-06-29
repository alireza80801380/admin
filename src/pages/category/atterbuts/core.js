import { object, string } from "yup";
import { AddAttributeData, editAttributeData } from "../../../services/category";
import { alert } from "../../../utils/sweetAlert";

export const initalValues = {
  title: "",
  unit: "",
  in_filter: '',
};

export const validationSchema = object({
  title: string().required("لطفا عنوان را وارد کنید"),
  unit: string().required("لطفا واحد را وارد کنید"),
});

export const onSubmit = async (values, setData, id, editId) => {
  values = {
    ...values,
    in_filter: values.in_filter ? 1 : 0,
  };
  try {
    if (editId) {
      const res = await editAttributeData(editId.id, values);
      if (res.status === 200) {
        alert("ویرایش با موفقیت انجام شد", true);
        setData((perv) => {
          const index = perv.findIndex(item => item.id === editId.id)
          perv[index] = res.data.data
          return [...perv]
        });
      }
    } else {
      const res = await AddAttributeData(id, values);
      if (res.status === 201) {
        alert("افزودن با موفقیت انجام شد", true);
        setData((perv) => [...perv, res.data.data]);
      }
    }
  } catch (error) {
    console.log(error);
  }
};