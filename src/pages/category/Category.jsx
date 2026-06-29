import TableCategory from "./CategoryTable";
import Index from "../../layout/content/categoryContext/Index.jsx";

const Category = () => {
  return (
    <Index>
      <div
        id="manage_product_category"
        className="manage_product_category main_section"
      >
        <h4 className="text-center my-3">مدیریت دسته‌بندی محصولات</h4>
        <TableCategory />
      </div>
    </Index>
  );
};

export default Category;
