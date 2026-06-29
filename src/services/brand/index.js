import httpsServices from "../httpsServices";

export const getBrands = async () => {
    return await httpsServices(`admin/brands`, "get")
};


export const getOneBrands = async (id) => {
    return await httpsServices(`admin/brands/${id}`, "get")
};



export const addBrand = async (data) => {
    return await httpsServices("admin/brands", 'POST', data)
};


export const editBrand = async (id, data) => {
    return await httpsServices(`admin/brands/${id}`, 'Post', data)
};

export const deleteBrand = async (id) => {
    return await httpsServices(`admin/brands/${id}`, "DELETE", 'delete')
}