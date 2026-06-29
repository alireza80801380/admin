const initalvaluse = {
    loading: '',
    user: [],
    error: ''
}






export const roleReducer = (state = initalvaluse, action) => {    
    switch (action.type) {
        case "SEND_REQUEST_ROLE":
            return { ...state, loading: true }
        case "GET_ROLE_SUCCESS":
            return { ...state, loading: false, user: action.payload }
        case "GET_ROLE_ERROR":
            return { ...state, loading: false, error: action.payload }
        default:
            return state
    }

}