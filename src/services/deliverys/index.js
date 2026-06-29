import httpsServices from "../httpsServices";

export const getDelivery = () => {
    return httpsServices("admin/deliveries", "get");
}
export const deleteDelivery = (id) => {
    return httpsServices(`admin/deliveries/${id}`, "delete");
}

export const addDelivery = (data) => {
    return httpsServices("admin/deliveries", "post", data);
}

export const editDelivery = (id, data) => {
    return httpsServices(`admin/deliveries/${id}`, "put", data);
}