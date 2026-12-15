
import { createInstance } from "./AxiosInstance";

// CREATE INTERNSHIP POSTING
export const createInternshipPostings = async (postingsReqData) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post(
      "createinternshiposting",
      postingsReqData
    );
    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

// FETCH POSTINGS BY COMPANY ID
export const fetchInternshipPostingsByCompanyId = async (companyId) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post(
      "fetchinternshippostingbycompanyid",
      { companyId }
    );

    return response.data;
  } catch (error) {
    console.log("Fetch error:", error?.response?.data || error);
    throw error;
  }
};

// FETCH LOGGED-IN INDUSTRY POSTINGS
export const getMyInternshipPostings = async (companyId) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.post(
      "my-internship-postings",
      { companyId }
    );

    return response.data;
  } catch (error) {
    console.log("Axios error status:", error?.response?.status);
    console.log("Axios error data:", error?.response?.data);
    throw error;
  }
};

export const updateInternshipPostingStatus = async (statusData) => {
  const aInstance = createInstance();

  try {
    const response = await aInstance.put(
      "updateinternshippostingstatus",
      statusData
    );

    return response.data;
  } catch (error) {
    console.log("Status update error:", error?.response?.data || error);
    throw error;
  }
};