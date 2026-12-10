/**
 * Builds the URL encoded in the retrospective-audit QR code (flow chart 8).
 *
 * The format is unchanged from ICP v1.7, so the retrospective audit form
 * (FormRetrospectiveStart.vue) reads QR codes from either version. The QR
 * code is generated in the browser and is never sent to the server.
 *
 * The audit query object is encoded as URL-safe Base64 (RFC 4648 §5):
 * TextEncoder converts the JSON to UTF-8 bytes before btoa() encodes it, and
 * +, / and = padding are replaced/stripped so the result can be embedded in a
 * query parameter without percent-encoding.
 *
 * @param {Object} req - The worker/pathway request object (see
 *   GenerateProtocol.vue prepareWorkerData()).
 * @param {string} clientUrl - Base URL of the calculator.
 * @returns {string}
 */
export function buildAuditQrUrl(req, clientUrl) {
  const qrQueryObj = {
    id: req.auditID,
    dob: req.patientDOB,
    nhs: req.patientNHS,
    start: req.protocolStartDatetime.substring(0, 10),
    region: req.region,
    centre: req.centre,
    pcode: req.patientPostcode,
    pre: req.preExistingDiabetes,
    factors: req.preventableFactors,
    eth: req.ethnicGroup,
    ethSub: req.ethnicSubgroup,
  };

  const jsonString = JSON.stringify(qrQueryObj);
  const binaryString = String.fromCharCode(...new TextEncoder().encode(jsonString));
  const b64QueryObj = btoa(binaryString)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");

  return `${clientUrl}/audit/?q=${b64QueryObj}`;
}
