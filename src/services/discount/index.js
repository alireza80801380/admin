import httpsServices from "../httpsServices"

export const getDiscount = ()=>{
    return httpsServices("admin/discounts","get")
}

export const postDicount = (data)=>{
    return httpsServices('admin/discounts','post',data)
}

export const deleteDiscount = (id)=>{
    return httpsServices(`admin/discounts/${id}`,"delete")
}

export const editDiscount = (id,data)=>{
    return httpsServices(`admin/discounts/${id}`,"put",data)
}

export const getOneDiscount = (id)=>{
    return httpsServices(`admin/discounts/${id}`,"get")
}