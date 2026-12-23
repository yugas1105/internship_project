
import {
  createLogbookEntry as createLogbookEntryService,
  fetchLogbookEntry as fetchLogbookEntryService,
  updateLogbookEntry as updateLogbookEntryService,
  deleteLogbookEntry as deleteLogbookEntryService,
  reviewLogbookEntry as reviewLogbookEntryService
} from "../services/LogbookEntryService.js";

export const createLogbookEntry = async (req, res) => {
  const result = await createLogbookEntryService(req.body);

  return res.status(201).json({
    data: result,
    message: "Logbook Entry Created!"
  });
};

export const fetchLogbookEntry = async (req, res) => {
  const result = await fetchLogbookEntryService(req.query);

  return res.status(200).json({
    data: result,
    message: "Logbook Entry Details Fetched!"
  });
};

export const updateLogbookEntry = async (req, res) => {
  const { logbookEntryId, ...entryData } = req.body;

  const result = await updateLogbookEntryService(
    logbookEntryId,
    entryData
  );

  return res.status(200).json({
    data: result,
    message: "Updated!"
  });
};

export const deleteLogbookEntry = async (req, res) => {
  const result = await deleteLogbookEntryService(
    req.body.logbookEntryId
  );

  return res.status(200).json({
    data: result,
    message: "LogbookEntry Deleted!"
  });
};

export const reviewLogbookEntry = async (req, res) => {
  const { logbookEntryId, ...reviewData } = req.body;

  const result = await reviewLogbookEntryService(logbookEntryId, reviewData);

  return res.status(200).json({
    data: result,
    message: "Logbook entry reviewed!"
  });
};

// import {
//   createLogbookEntry as createLogbookEntryService,
//   fetchLogbookEntry as fetchLogbookEntryService,
//   updateLogbookEntry as updateLogbookEntryService,
//   deleteLogbookEntry as deleteLogbookEntryService
// } from "../services/LogbookEntryService.js";

// export const createLogbookEntry = async (req, res) => {
//   const result = await createLogbookEntryService(req.body);

//   return res.status(201).json({
//     data: result,
//     message: "Logbook Entry Created!"
//   });
// };

// export const fetchLogbookEntry = async (req, res) => {
//   const result = await fetchLogbookEntryService(req.query);

//   return res.status(200).json({
//     data: result,
//     message: "Logbook Entry Details Fetched!"
//   });
// };

// export const updateLogbookEntry = async (req, res) => {
//   const { logbookEntryId, ...entryData } = req.body;

//   const result = await updateLogbookEntryService(
//     logbookEntryId,
//     entryData
//   );

//   return res.status(200).json({
//     data: result,
//     message: "Updated!"
//   });
// };

// export const deleteLogbookEntry = async (req, res) => {
//   const result = await deleteLogbookEntryService(
//     req.body.logbookEntryId
//   );

//   return res.status(200).json({
//     data: result,
//     message: "LogbookEntry Deleted!"
//   });
// };
