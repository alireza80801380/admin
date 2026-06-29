import { configureStore} from "@reduxjs/toolkit";
import { roleReducer } from "./roles/reducerRoles";



export const store = configureStore({
    reducer:{roleReducer},
})

