import { createInstance } from "./AxiosInstance";

export const createFacultyWithCollege = async (facultyData) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post(
      "createfacultyuserwithcollege",
      facultyData,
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

export const fetchFacultyByCollege = async (collegeId) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post(
      "fetchfacultybycollege",
      { collegeId },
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
