import { createInstance } from "./AxiosInstance";

export const createInternshipPostings = async (postingsReqData) => {
  let aInstance = createInstance();

  try {
    const response = await aInstance.post(
      "createinternshiposting",
      postingsReqData,
    );
    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};