import httpsServices from "../httpsServices";

export const getCart = (page = null, count = null, char = null) => {
    return httpsServices(`admin/carts${page ? "?page=" + page : ""}${count ? "&count=" + count : ""}${char ? "&searchChar=" + char : ""}`, "get")
};


export const deleteCart = (id) => {
    return httpsServices(`admin/carts/${id}`, "delete")
};


export const addCart = (data) => {
    return httpsServices(`admin/carts`, "post", data)
};

export const getOneCart = (id)=>{
    return httpsServices(`admin/carts/${id}`, "get")
}

export const editCart = (id,data)=>{
    return httpsServices(`admin/carts/${id}`,"put",data)
}