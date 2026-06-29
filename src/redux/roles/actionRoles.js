import { isLoggedIn } from "../../services/authServices";

export const sendRequestRole = () => ({
    type: "SEND_REQUEST_ROLE",
    payload: []
});


export const getRoleSuccess = (data) => ({
    type: "GET_ROLE_SUCCESS",
    payload: data
});


export const getRoleError = () => ({
    type: "GET_ROLE_ERROR",
    payload: []
});



export const getRoleUser = () => {
    return (dispatch) => {
        dispatch(sendRequestRole())
        isLoggedIn().then(res => {            
            if (res.status === 200) {
                dispatch(getRoleSuccess(res.data))
            }
        }).catch(err => {
            dispatch(getRoleError(err))
        })
    }
}