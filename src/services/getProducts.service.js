
import axiosInstance from "../api/axiosInstance";

const getProducts = async ({ page, limit, sortBy, ascending } = {})=>{
  const response =  await axiosInstance.get(`Products`, {
    params: { page, limit, sortBy, ascending },
  });
   
      return response.data.response.data;
  } 
  export default getProducts;