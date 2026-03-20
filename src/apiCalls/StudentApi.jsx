import { createInstance } from "./AxiosInstance";

export const registerStudentWithCollege = async (studentData) => {
  const aInstance = createInstance();
  try {
    const response = await aInstance.post(
      "createstudentwithcollege",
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

export const fetchStudentsWithCollege = async (collegeId) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post(
      "fetchstudent",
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

export const fetchStudentsWithFaculty = async (facultyId) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post("fetchstudentforfaculty", {
      facultyId,
    });

    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);

    throw error;
  }
};

export const uploadStudentDocuments = async (
  studentId,
  enrollmentNumber,
  files
) => {
  const aInstance = createInstance();

  try {
    const formData = new FormData();

    formData.append("studentId", studentId);
    formData.append("enrollmentNumber", enrollmentNumber);

    files.forEach((file) => {
      formData.append("documents", file);
    });

    const response = await aInstance.put("uploadstudentdocuments", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const updateStudentSkills = async (studentId, skills) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.put(
      "updatestudent",
      {
        studentId,
        skills,
      },
      {
        headers: {
          "Content-Type": "application/json",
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
