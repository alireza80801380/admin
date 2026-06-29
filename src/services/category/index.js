import httpsServices from "../httpsServices";

export const getCategories = async (id = null) => {
    return await httpsServices(`admin/categories${id ? "?parent=" + id : ""}`, "get")
};

export const getOneCategories = async (id = null) => {
    return await httpsServices(`admin/categories/${id}`, "get")
};


export const addCategory = async (data) => {

    if (data.image) {
        let formData = new FormData();
        for (const key in data) {
            formData.append(key, data[key])
        }
        data = formData;
    }

    return await httpsServices("admin/categories", 'POST', data)
};



export const editCategory = async (id, data) => {    

    return await httpsServices(`admin/categories/${id}`, 'PUT', data)
};


export const deleteCategory = async (id) => {
    return await httpsServices(`admin/categories/${id}`, 'DELETE')
};


export const getAttributes=(id)=>{

    return httpsServices(`admin/categories/${id}/attributes`)

}

export const AddAttributeData=(id,data)=>{
    return httpsServices(`admin/categories/${id}/attributes`,"POST",data)
}
export const editAttributeData=(id,data)=>{
    return httpsServices(`admin/categories/attributes/${id}`,"PUT",data)
}

export const deleteAttribute=(id)=>{
    return httpsServices(`admin/categories/attributes/${id}`,"DELETE")
}