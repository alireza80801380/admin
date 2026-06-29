import httpsServices from "../httpsServices";

export const getAllUsers = async (page = null, count = null, char = null) => {
    return await httpsServices(`admin/users${page ? "?page=" + page : ""}${count ? "&count=" + count : ""}${char ? "&searchChar=" + char : ""}`, "get")
};


export const addUser = async (data) => {
    return await httpsServices("admin/users", 'POST', data)
}

export const editUser = async (id, data) => {
    return await httpsServices(`admin/users/${id}`, 'PUT', data)
}

export const deleteUser = async (id) => {
    return await httpsServices(`admin/users/${id}`, 'DELETE')
}