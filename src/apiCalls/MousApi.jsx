import { createInstance } from "./AxiosInstance";

export const createMou = async (mouData) => {
  const aInstance = createInstance();
  try {
    const response = await aInstance.post("createmou", mouData, {
      headers: { "Content-Type": "application/json" },
    });

    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const fetchMou = async () => {
  const aInstance = createInstance();
  try {
    const response = await aInstance.get(
      "fetchmou",
      {
        headers: { "Content-Type": "application/json" },
      }
    );

    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const fetchMouByCompany = async (companyId) => {
  const aInstance = createInstance();
  try {
    const response = await aInstance.post(
      "fetchmousbycompany",
      { companyId },
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};
