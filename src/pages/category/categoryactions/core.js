import { mixed, object, string } from "yup";
import { addCategory, editCategory } from "../../../services/category";

export const initialValues = {
  title: "",
  descriptions: "",
  parent_id: "",
  is_active: "",
  image: "",
};

export const onSubmit = async (values, actions, setForcerender, editId) => {
  values = {
    ...values,
    is_active: values.is_active ? 1 : 0,
  };

  try {
    if (editId) {
      const res = await editCategory(editId, values);
      if (res.status === 200) {
        alert("ویرایش با موفقیت انجام شد", true);
        setForcerender((prev) => prev + 1);
      }
      actions.setSubmitting(false);
      actions.resetForm();
    } else {
      const res = await addCategory(values);
      if (res.status === 201) {
        alert("افزودن با موفقیت انجام شد", true);
        setForcerender((prev) => prev + 1);
      }
      actions.setSubmitting(false);
      actions.resetForm();
    }
  } catch (error) {
    alert(error.response.data.message, false);
  }
};

export const validationSchema = object({
  title: string().required("لطفا عنوان را وارد کنید"),
  descriptions: string(),
  parent_id: string(),  
  is_active: string(),
  image: mixed(),
});
