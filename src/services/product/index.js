import httpsServices from "../httpsServices";

export const getProducts = async (page = null, count = null, char = null) => {
    return await httpsServices(`admin/products${page ? "?page=" + page : ""}${count ? "&count=" + count : ""}${char ? "&searchChar=" + char : ""}`, "get")
};

export const addProduct = async (data) => {
    if (data.image) {
        const formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key]);
        }
        data = formData;
    }
    return await httpsServices(`admin/products`, "post", data)
};


export const getOneProduct = async (id) => {
    return await httpsServices(`admin/products/${id}`, "get")
};


export const editProduct = async (id, data) => {
    if (data.image) {
        const formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key]);
        }
        data = formData;
    }
    return await httpsServices(`admin/products/${id}`, "put", data)
};


export const deleteProduct = async (id) => {
    return await httpsServices(`admin/products/${id}`, "delete")
};


export const addProductAttribute = async (id, data) => {
    return await httpsServices(`admin/products/${id}/add_attr`, "post", data)
};

export const getProductAttribute = async (id) => {
    return await httpsServices(`admin/products/${id}/get_attr`, "get")
};


export const addImageProduct = async (id, data) => {
    return await httpsServices(`admin/products/${id}/add_image`, "post", data)
};

export const deleteGalleryImage = async (id) => {
    return await httpsServices(`admin/products/gallery/${id}`, "delete")
};

export const allTitlesProduct = async ()=>{
    return await httpsServices(`admin/products/all_titles`, "get")
}


export const fewer_products = async ()=>{
    return await httpsServices(`admin/products/fewer_products`, "get")
}

export const toggle_notification = async (id)=>{
    return await httpsServices(`admin/products/toggle_notification/${id}`, "get")
}