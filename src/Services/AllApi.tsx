import { CommonApi } from "./CommonApi";``


const Base_Url = "http://localhost:8000"



// Get Products
export const GetAllProducts = async () => {

    return await CommonApi("GET", `${Base_Url}/products/`, "", "")

}