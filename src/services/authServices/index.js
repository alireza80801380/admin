import httpsServices from "../httpsServices";

export const login = async (values) => {

    return await httpsServices("auth/login", "post", { phone: values.moblie, password: values.password, remember: values.remember_me ? 1 : 0 })
};


export const isLoggedIn = async () => {


    return await httpsServices("auth/user", "get")


}