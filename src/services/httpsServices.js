import axios from "axios"
import { api } from "./api"
import { alert } from "../utils/sweetAlert";

const httpsServices = (url, method, data) => {


    axios.interceptors.response.use(res => {
        
        try {
            let message;
            if (res.status !== 200 && res.status !== 201) {
                if (typeof (res.data) === 'object') {
                    for (const key in res.data) {                                                
                        message = res.data[key]
                        alert(message, false)
                    }
                }
            }
            return res
        } catch (error) {
            console.log(error);
        }
    }, err => {
        if (err.message) {            
            console.log(err);
            
            alert(`${err.response.data.message}`, false)
        }
    })


    const token = localStorage.getItem('token') ? `Bearer ${localStorage.getItem('token')}` : ''


    return axios({
        url: api + url,
        method: method,
        data: data,
        headers: {
            "authorization": token,
        }
    });


}




export default httpsServices