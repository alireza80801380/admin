import React, { useContext } from "react";
import Dashbord from "../../pages/dashbord/Dashbord";
import Category from "../../pages/category/Category";
import { adminContext } from "../../context/AdminContext";
import Product from "../../pages/product/Product";
import { Route, Routes } from "react-router";
import Color from "../../pages/colors/Color";
import Guarantee from "../../pages/guarantee/guarantee";
import Brand from "../../pages/brand/Brand";
import Discount from "../../pages/discount/Discount";
import Cart from "../../pages/cart/Cart";
import Order from "../../pages/order/Order";
import Delivery from "../../pages/delivery/Delivery";
import User from "../../pages/user/User";
import Role from "../../pages/role/Role";
import Permission from "../../pages/permission/Permission";
import Comments from "../../pages/comments/Comments";
import Question from "../../pages/questions/Question";
import AddAttribute from "../../pages/category/atterbuts/AddAttribute";
import ProductAddAttribute from "../../pages/product/productAtrr/AddAttribute";
import ProductGallery from "../../pages/product/gallery/ProductGallery";
import DiscountModal from "../../pages/discount/DiscountModal";
import RoleModal from "../../pages/role/RoleModal";
import UserModal from "../../pages/user/UserModal";
import HasPermissition from "../../components/HasPermissition";
import usePermissions from "../../hooks/usePermissions";
import CartModal from "../../pages/cart/CartModal";
import OrderModal from "../../pages/order/OrderModal";

const IndexContent = () => {
  const { showTogell } = useContext(adminContext);
  const [isAdmin, permissition] = usePermissions();

  return (
    <section
      id="content_section"
      className={`bg-light py-2 px-3 ${showTogell ? "with_sidebar" : ""}`}
    >
      <Routes>
        <Route path="/" element={<Dashbord />} />
        {isAdmin ||
        permissition.some((item) => item.title === "read_categories") ? (
          <Route path="/Category" element={<Category />}>
            <Route path=":id" />
          </Route>
        ) : null}
        <Route
          path="/category/:id/atteributs"
          element={
            <HasPermissition
              component={<AddAttribute />}
              title={"read_category_attrs"}
            />
          }
        />
        <Route
          path="/product/atteributs"
          element={
            <HasPermissition
              component={<ProductAddAttribute />}
              title={"create_product_attr"}
            />
          }
        />
        <Route
          path="/product/gallery"
          element={
            <HasPermissition
              component={<ProductGallery />}
              title={"read_category_attrs"}
            />
          }
        />
        <Route
          path="/Product"
          element={
            <HasPermissition component={<Product />} title={"read_products"} />
          }
        />
        <Route
          path="/Color"
          element={
            <HasPermissition component={<Color />} title={"read_colors"} />
          }
        />
        <Route
          path="/Guarantee"
          element={
            <HasPermissition
              component={<Guarantee />}
              title={"read_guarantees"}
            />
          }
        />
        <Route
          path="/Brand"
          element={
            <HasPermissition component={<Brand />} title={"read_brands"} />
          }
        />
        {isAdmin ||
        permissition.some((item) => item.title === "read_discounts") ? (
          <Route path="/Discount" element={<Discount />}>
            <Route path="discountModal" element={<DiscountModal />} />
          </Route>
        ) : null}
        {isAdmin || permissition.some((item) => item.title === "read_carts") ? (
          <Route path="/Cart" element={<Cart />}>
            <Route path="addCart" element={<CartModal />} />
          </Route>
        ) : null}

        {isAdmin ||
        permissition.some((item) => item.title === "read_discounts") ? (
          <Route path="/Order" element={<Order />}>
            <Route path="orderModal" element={<OrderModal />} />
          </Route>
        ) : null}

        <Route
          path="/Delivery"
          element={
            <HasPermissition
              component={<Delivery />}
              title={"read_deliveries"}
            />
          }
        />
        {isAdmin || permissition.some((item) => item.title === "read_users") ? (
          <Route path="/User" element={<User />}>
            <Route path="userModal" element={<UserModal />} />
          </Route>
        ) : null}
        {isAdmin || permissition.some((item) => item.title === "read_roles") ? (
          <Route path="/Role" element={<Role />}>
            <Route path="addRole" element={<RoleModal />} />
          </Route>
        ) : null}
        <Route
          path="/Permission"
          element={
            <HasPermissition
              component={<Permission />}
              title="read_permissions"
            />
          }
        />
        <Route
          path="/Comments"
          element={
            <HasPermissition component={<Comments />} title={"read_comments"} />
          }
        />
        <Route
          path="/Question"
          element={
            <HasPermissition
              component={<Question />}
              title={"read_questions"}
            />
          }
        />
        <Route path="*" element={<Dashbord />} />
      </Routes>
    </section>
  );
};

export default IndexContent;
