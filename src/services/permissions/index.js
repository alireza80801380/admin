import httpsServices from "../httpsServices";

export const getAllPermissions = () => {
    return httpsServices("admin/permissions", "get");
}