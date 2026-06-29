import React, { useContext } from "react";
import ItemList from "./ItemList";
import ItemListTitle from "./ItemListTitle";
import { adminContext } from "../../context/AdminContext";
import Avatar from "./Avatar";
import HasPermissition from "../../components/HasPermissition";

const IndexSide = () => {
  const { showTogell } = useContext(adminContext);

  return (
    <section id="sidebar_section">
      <div
        className={`mini_sidebar collapsedd bg-dark h-100 ${
          showTogell ? "expanded" : null
        }`}
      >
        <ul className="p-0 m-0">
          <Avatar name="علیرضا خادمی" image="" />
          <ItemList title="داشبورد" icon="fas fa-tachometer-alt" to={'/'} />


          <HasPermissition component={<ItemListTitle title="فروشگاه" />} title={["read_categories","read_products","read_brands","read_guarantees","read_colors","read_discounts"]} />
          <HasPermissition component={<ItemList title={"مدیریت گروه محصول"} icon="fas fa-stream" to={'/Category'} />} title="read_categories" />
          <HasPermissition component={<ItemList title={"مدیریت محصولات"} icon="fas fa-cubes" to={'/Product'} />} title="read_products" />
          <HasPermissition component={<ItemList title={"مدیریت برند ها"} icon="fas fa-tags" to={'/Brand'} />} title="read_brands" />
          <HasPermissition component={<ItemList title={"مدیریت گارانتی"} icon="fas fa-shield-alt" to={'/Guarantee'} />} title="read_guarantees" />
          <HasPermissition component={<ItemList title={"مدیریت رنگ ها"} icon="fas fa-palette" to={'/Color'} />} title="read_colors" />
          <HasPermissition component={<ItemList title={"مدیریت تخفیف ها"} icon="fas fa-percentage" to={'/Discount'} />} title="read_discounts" />



          <HasPermissition component={<ItemListTitle title="سفارشات و سبد" /> } title={["read_carts","read_orders","read_deliveries"]} />
          <HasPermissition component={<ItemList title={"مدیریت سبد ها"} icon="fas fa-luggage-cart" to={'/Cart'} />} title="read_carts" />
          <HasPermissition component={<ItemList title={"مدیریت سفارشات"} icon="fas fa-luggage-cart" to={'/Order'} />} title="read_orders" />
          <HasPermissition component={<ItemList title={"مدیریت نحوه ارسال"} icon="fas fa-truck-loading" to={'/Delivery'} />} title="read_deliveries" />


          <HasPermissition component={<ItemListTitle title="کاربران و همکاران" /> } title={["read_users","read_roles","read_permissions"]} />
          <HasPermissition component={<ItemList title={"مشاهده کاربران"} icon="fas fa-users" to={'/User'} />} title="read_users" />
          <HasPermissition component={<ItemList title={"مدیریت نقش ها"} icon="fas fa-user-tag" to={'/Role'} />} title="read_roles" />
          <HasPermissition component={<ItemList title={"مدیریت مجوز ها"} icon="fas fa-shield-alt" to={'/Permission'} />} title="read_permissions" />

          

          <HasPermissition component={<ItemListTitle title="ارتباطات" />  } title={["read_comments","read_questions"]} />
          <HasPermissition component={<ItemList title={"سوال ها"} icon="fas fa-envelope" to={'/Comments'} />} title="read_comments" />
          <HasPermissition component={<ItemList title={"نظرات"} icon="fas fa-comment" to={'/Question'} />} title="read_questions" />
        </ul>
      </div>
    </section>
  );
};

export default IndexSide;
