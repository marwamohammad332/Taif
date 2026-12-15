import axiosInstance from "../api/axiosInstance";

const getProducts = async (params = {}) => {
  const response = await axiosInstance.get("Products", { params });
  console.log("FULL:", response.data.response);
  return response.data.response;
};

export default getProducts;