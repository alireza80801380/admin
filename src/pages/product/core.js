import { mixed, object, string } from "yup";
import { addProduct, editProduct } from "../../services/product";
import { alert } from "../../utils/sweetAlert";

export const initialValues = {
  category_ids: "",
  title: "",
  price: "",
  weight: "",
  brand_id: "",
  color_ids: "",
  guarantee_ids: "",
  descriptions: "",
  image: "",
  stock: "",
  discount: "",
};

export const onSubmit = async (values,editId) => {  
  if(editId){
    const res = await editProduct(editId, values);
    console.log(res);
    
    if (res.status === 200) {
      return alert("ویرایش با موفقیت انجام شد", true);
    }
  }
  const res = await addProduct(values);
  if (res.status === 201) {
    alert("افزودن با موفقیت انجام شد", true);
  }
};

export const validationSchema = object({
  category_ids: string().required("لطفا دسته بندی را انتخاب کنید"),
  title: string(),
  price: string(),
  weight: string(),
  brand_id: string(),
  color_ids: string(),
  guarantee_ids: string(),
  descriptions: string(),
  image: mixed(),
  stock: string(),
  discount: string(),
});