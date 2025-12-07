import axios from "axios";

export const createInstance = () => {
    let Base_URL = "http://localhost:5001/api/"
    // let Base_URL = "https://prashantebooks.com:\/api/"

    let mInstance = axios.create({
        baseURL: Base_URL,

    })
    return mInstance
}