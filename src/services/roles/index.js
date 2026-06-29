import httpsServices from "../httpsServices";

export const getRoles = () => {
    return httpsServices("admin/roles", "get");
};

export const deleteRole = (id) => {
    return httpsServices(`admin/roles/${id}`, "delete");
};

export const addRole = (data) => {
    return httpsServices("admin/roles", "post", data);
};

export const editRole = (id, data) => {
    return httpsServices(`admin/roles/${id}`, "put", data);
};
export const editPermissions = (id, data) => {
    return httpsServices(`admin/roles/${id}/permissions`, "put", data);
};