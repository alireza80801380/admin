import httpsServices from "../httpsServices";

export const getColor = async () => {
    return await httpsServices(`admin/colors`, "get");
};


export const addColor = async (data) => {
    return await httpsServices("admin/colors", 'POST', data)
}

export const getOneColor = async (id) => {
    return await httpsServices(`admin/colors/${id}`, "get")
}


export const editColor = async (id, data) => {
    return await httpsServices(`admin/colors/${id}`, 'PUT', data)
}

export const deleteColor = async (id) => {
    return await httpsServices(`admin/colors/${id}`, 'DELETE')
}