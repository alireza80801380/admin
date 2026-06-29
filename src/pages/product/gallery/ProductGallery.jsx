import React, { useEffect, useState } from "react";
import { useLocation } from "react-router";
import { addImageProduct, deleteGalleryImage } from "../../../services/product";
import { alert, confirm } from "../../../utils/sweetAlert";

const ProductGallery = () => {
  const [images, setImages] = useState([]);
  const [error, setError] = useState(null);
  const location = useLocation();
  const { id } = location.state;

  useEffect(() => {
    if (location.state) {
      setImages(location.state.gallery);
    }
  }, [location.state]);

  const handleCreateImage = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2000000) {
      setError("حجم عکس باید کمتر از 2 مگابایت باشد");
      return;
    }

    if (file.type !== "image/jpeg" && file.type !== "image/png") {
      setError("فرمت عکس باید jpeg یا png باشد");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    const addRes = await addImageProduct(id, formData);
    if (addRes.status === 201) {
      alert("افزودن با موفقیت انجام شد", true);
      setImages([...images, addRes.data.data]);
      setError(null);
    }
  };


  const handleDeleteImage = async (id) => {
    const res = await confirm("پاک کردن", "آیا مطمئن هستید؟");
    const { isConfirmed } = res;
    if (isConfirmed) {
      const res = await deleteGalleryImage(id);
      if (res.status === 200) {
        alert("پاک شد", true);
        setImages(images.filter((item) => item.id !== id));
      }
    }
  };

  return (
    <div className="grid grid-cols-8 grid-rows-4 h-full ">
      {images.length > 0 ? (
        images.map((item) => (
          <div
            className="w-full h-full flex items-center relative"
            key={item.image}
          >
            <div className="w-40 h-40 absolute border border-gray-400 rounded-2xl opacity-0 hover:bg-gray-600/50 hover:opacity-100 transition-all duration-500">
              <i className="fa fa-trash text-2xl text-red-700/80 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" onClick={() => handleDeleteImage(item.id)}></i>
            </div>
            <img
              src={`https://ecomadminapi.azhadev.ir/${item.image}`}
              alt=""
              className="w-40 h-40 border border-gray-400 rounded-2xl hover:opacity-50"
            />
          </div>
        ))
      ) : (
        <div className="text-center text-2xl text-red-700 flex items-center">
          عکسی وجود ندارد
        </div>
      )}
      <div className="flex items-center">
        <div className="w-40 h-40 border border-gray-400 rounded-2xl bg-white relative">
          <span className="w-full h-full flex items-center justify-center">
            <div className="absolute w-full h-full ">
              <input
                type="file"
                className="opacity-0 w-full h-full"
                onChange={handleCreateImage}
              />
            </div>
            <i className="fa fa-plus rounded-full border-2 w-16 h-16 text-3xl text-center pt-3 cursor-pointer text-green-600 box-content"></i>
          </span>
          {error && <div className="text-red-600">{error}</div>}
        </div>
      </div>
    </div>
  );
};

export default ProductGallery;
