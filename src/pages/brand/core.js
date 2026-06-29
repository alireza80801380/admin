import { mixed, object, string } from "yup";
import { addBrand, editBrand } from "../../services/brand";
import { alert } from "../../utils/sweetAlert";

export const initalValues = {
  original_name: "",
  persian_name: "",
  descriptions: "",
  logo: "",
};

export const onSubmit = async (values, form, setData, editId) => {
  if (values.logo) {
    let formData = new FormData();
    for (const key in values) {
      formData.append(key, values[key]);
    }
    values = formData;
  }

  if (editId) {
    const res = await editBrand(editId, values);
    if (res.status === 200) {
      form.resetForm();
      form.setSubmitting(false);
      alert("ویرایش با موفقیت انجام شد", true);
      setData((data) => {
        const index = data.findIndex((item) => item.id === editId);
        data[index] = res.data.data;
        return [...data];
      });
    }
  } else {
    const res = await addBrand(values);
    if (res.status === 201) {
      form.resetForm();
      form.setSubmitting(false);
      alert("افزودن با موفقیت انجام شد", true);
      setData((data) => [...data, res.data.data]);
    }
  }
};

export const validationSchema = object({
  original_name: string().required("لطفا نام اصلی را وارد کنید"),
  persian_name: string(),
  descriptions: string(),
  logo: mixed(),
});
