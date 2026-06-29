import httpsServices from "../httpsServices";

export const getOrders = async (page = null, count = null, char = null) => {
    return await httpsServices(`admin/orders${page ? "?page=" + page : ""}${count ? "&count=" + count : ""}${char ? "&searchChar=" + char : ""}`, "get")
};

export const deleteOrder = async (id) => {
    return await httpsServices(`admin/orders/${id}`, "delete")
};


export const addOrder = async (data) => {
    return await httpsServices(`admin/orders`, "post", data)
};

export const orders_statistics = async () => {
    return await httpsServices(`admin/orders/orders_statistics`, "get")
};

export const this_year_orders = async () => {
    return await httpsServices(`admin/orders/this_year_orders`, "get")
};