import axios from "axios";

export const createInstance = () => {
  
    let mInstance = axios.create({
        baseURL: import.meta.env.VITE_API_BASE_URL,

    })
    return mInstance
}