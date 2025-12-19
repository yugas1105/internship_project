import { createInstance } from "./AxiosInstance.jsx";

export const loginuser = async (loginReqData) => {
  let aInstance = createInstance();
  try {
    const response = await aInstance.post("dologin", loginReqData, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || "An error occurred during registration."
    );
  }
};

export const registeruser = async (userReqData) => {
  let aInstance = createInstance();
  try {
    const response = await aInstance.post("createuser", userReqData, {
      headers: { "Content-Type": "application/json" },
    });
    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const registerCollege = async (collegeData) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post("createcollege", collegeData, {
      headers: { "Content-Type": "application/json" },
    });

    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const registerIndustry = async (industryData) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post("createindustry", industryData, {
      headers: { "Content-Type": "application/json" },
    });

    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const updateStudentProfileImage = async (userId, file) => {
  const aInstance = createInstance();

  try {
    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("profileImage", file);

    const response = await aInstance.put(
      "updateprofileimage",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};
