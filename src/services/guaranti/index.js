import httpsServices from "../httpsServices";

export const getGuarantee = async () => {
    return await httpsServices(`admin/guarantees`, "get")
};


export const addGuarantee = async (data) => {
    return await httpsServices("admin/guarantees", 'POST', data)
}

export const deleteGuarantee = async (id) => {
    return await httpsServices(`admin/guarantees/${id}`, 'DELETE')
}


export const editGuarantee = async (id, data) => {
    return await httpsServices(`admin/guarantees/${id}`, 'PUT', data)
}