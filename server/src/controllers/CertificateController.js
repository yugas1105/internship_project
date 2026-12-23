
import * as certificateService from "../services/CertificateService.js";
import { sendResponse } from "../utils/response.js";


// CREATE CERTIFICATE
export const createCertificate = async (req, res) => {

  const certificate =
    await certificateService.createCertificate(req.body);

  return sendResponse(
    res,
    201,
    "Certificate created successfully",
    certificate
  );
};


// FETCH CERTIFICATES
export const fetchCertificate = async (req, res) => {

  const certificates =
    await certificateService.fetchCertificate(req.query);

  return sendResponse(
    res,
    200,
    "Certificates fetched successfully",
    certificates
  );
};


// UPDATE CERTIFICATE
export const updateCertificate = async (req, res) => {

  const { certificateId, ...updateData } = req.body;

  const certificate =
    await certificateService.updateCertificate(
      certificateId,
      updateData
    );

  return sendResponse(
    res,
    200,
    "Certificate updated successfully",
    certificate
  );
};


// DELETE CERTIFICATE
export const deleteCertificate = async (req, res) => {

  const { certificateId } = req.body;

  const certificate =
    await certificateService.deleteCertificate(certificateId);

  return sendResponse(
    res,
    200,
    "Certificate deleted successfully",
    certificate
  );
};

// VERIFY CERTIFICATE
export const verifyCertificate = async (req, res) => {
  const result = await certificateService.verifyCertificate(req.body.qrCodeHash);

  return sendResponse(res, 200, "Certificate is valid", result);
};

// import * as certificateService from "../services/CertificateService.js";
// import { sendResponse } from "../utils/response.js";


// // CREATE CERTIFICATE
// export const createCertificate = async (req, res) => {

//   const certificate =
//     await certificateService.createCertificate(req.body);

//   return sendResponse(
//     res,
//     201,
//     "Certificate created successfully",
//     certificate
//   );
// };


// // FETCH CERTIFICATES
// export const fetchCertificate = async (req, res) => {

//   const certificates =
//     await certificateService.fetchCertificate(req.query);

//   return sendResponse(
//     res,
//     200,
//     "Certificates fetched successfully",
//     certificates
//   );
// };


// // UPDATE CERTIFICATE
// export const updateCertificate = async (req, res) => {

//   const { certificateId, ...updateData } = req.body;

//   const certificate =
//     await certificateService.updateCertificate(
//       certificateId,
//       updateData
//     );

//   return sendResponse(
//     res,
//     200,
//     "Certificate updated successfully",
//     certificate
//   );
// };


// // DELETE CERTIFICATE
// export const deleteCertificate = async (req, res) => {

//   const { certificateId } = req.body;

//   const certificate =
//     await certificateService.deleteCertificate(certificateId);

//   return sendResponse(
//     res,
//     200,
//     "Certificate deleted successfully",
//     certificate
//   );
// };
