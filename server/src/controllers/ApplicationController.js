import {
  createApplication as createApplicationService,
  fetchApplication as fetchApplicationService,
  updateApplication as updateApplicationService,
  updateApplicationStatus as updateApplicationStatusService,
  deleteApplication as deleteApplicationService
} from "../services/ApplicationService.js";

export const createApplication = async (req, res) => {
  const result = await createApplicationService(req.body);

  return res.status(201).json({
    data: result,
    message: "Application Created!"
  });
};

export const fetchApplication = async (req, res) => {
  const result = await fetchApplicationService(req.query);

  return res.status(200).json({
    data: result,
    message: "Application Details Fetched!"
  });
};

export const updateApplication = async (req, res) => {
  const { applicationId, ...applicationData } = req.body;

  const result = await updateApplicationService(
    applicationId,
    applicationData
  );

  return res.status(200).json({
    data: result,
    message: "Updated!"
  });
};

export const updateApplicationStatus = async (req, res) => {
  const { applicationId, ...statusData } = req.body;
  const result = await updateApplicationStatusService(applicationId, statusData);
  return res.status(200).json({
    data: result,
    message: "Application status updated!"
  });
};

export const deleteApplication = async (req, res) => {
  const result = await deleteApplicationService(
    req.body.applicationId
  );

  return res.status(200).json({
    data: result,
    message: "Application Deleted!"
  });
};

// import {
//   createApplication as createApplicationService,
//   fetchApplication as fetchApplicationService,
//   updateApplication as updateApplicationService,
//   deleteApplication as deleteApplicationService
// } from "../services/ApplicationService.js";

// export const createApplication = async (req, res) => {
//   const result = await createApplicationService(req.body);

//   return res.status(201).json({
//     data: result,
//     message: "Application Created!"
//   });
// };

// export const fetchApplication = async (req, res) => {
//   const result = await fetchApplicationService(req.query);

//   return res.status(200).json({
//     data: result,
//     message: "Application Details Fetched!"
//   });
// };

// export const updateApplication = async (req, res) => {
//   const { applicationId, ...applicationData } = req.body;

//   const result = await updateApplicationService(
//     applicationId,
//     applicationData
//   );

//   return res.status(200).json({
//     data: result,
//     message: "Updated!"
//   });
// };

// export const deleteApplication = async (req, res) => {
//   const result = await deleteApplicationService(
//     req.body.applicationId
//   );

//   return res.status(200).json({
//     data: result,
//     message: "Application Deleted!"
//   });
// };
