import { createInstance } from "./AxiosInstance";

export const registerStudentWithCollege = async (studentData) => {
  const aInstance = createInstance();
  try {
    const response = await aInstance.post(
      "createstudentwithuser",
      studentData,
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

export const fetchStudentsWithCollege = async () => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.get("fetchstudent", {
      headers: { "Content-Type": "application/json" },
    });

    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);

    throw error;
  }
};
