import { createInstance } from "./AxiosInstance.jsx";

export const createSkillModule = async (skillModuleReqData) => {
  let aInstance = createInstance();

  try {
    const response = await aInstance.post(
      "createskillmodule",
      skillModuleReqData
    );
    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};
