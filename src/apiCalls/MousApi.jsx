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
    const response = await aInstance.get("fetchmou", {
      headers: { "Content-Type": "application/json" },
    });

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

export const fetchMouByCollege = async (collegeId) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post(
      "fetchmousbycollege",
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

export const updateMouStatus = async ({ mouId, status }) => {
  const aInstance = createInstance();
  try {
    const response = await aInstance.put(
      "updatemoustatus",
      { mouId, status },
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

export const uploadMouDocs = async ({ mouId, documents }) => {
  const aInstance = createInstance();

  try {
    const formData = new FormData();

    formData.append("mouId", mouId);

    documents.forEach((doc, index) => {
      formData.append("docNames[]", doc.docName);
      formData.append("mouDocs", doc.file);
    });

    const response = await aInstance.put("/uploadmoudocs", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};
