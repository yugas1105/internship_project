import { createInstance } from "./AxiosInstance.jsx";

export const createSkillModule = async (skillModuleReqData) => {
  let aInstance = createInstance();

  try {
    const response = await aInstance.post(
      "createskillmodule",
      skillModuleReqData,
    );
    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const fetchSkillModuleByFaculty = async (facultyId) => {
  let aInstance = createInstance();

  try {
    const response = await aInstance.post("fetchskillmodulesbyfaculty", {
      facultyId,
    });
    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const createSkillAssignment = async (data) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post("createskillassignment", data);
    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const UpdateSkillAssignedStatus = async (
  skillAssignmentId,
  data
) => {
  let aInstance = createInstance();

  try {
    const response = await aInstance.put("updateskillassignment", {
      skillAssignmentId, // ✅ REQUIRED
      ...data,           // ✅ spread all fields
    });

    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const fetchSkillAssignmentByStudent = async ({ studentId }) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post("fetchskillassignmentbystudent", {
      studentId,
    });
    console.log("RES", response.data);
    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const createSkillSubmission = async (data) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post("createskillsubmission", data);
    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const fetchSkillSubmissionsByStudent = async (studentId) => {
  let aInstance = createInstance();

  try {
    const response = await aInstance.post("fetchskillsubmissionbystudent", {
      studentId,
    });
    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};
