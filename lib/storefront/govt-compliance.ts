/**
 * The store's statutory (GST / grievance) disclosures, shown on /contact and
 * in the licence modal. Kept in a plain module, not the "use client" modal:
 * a Server Component that imports a value from a client module gets a client
 * reference instead of the object, so reading `.address.formatted` on /contact
 * crashed the page in production.
 */
export const GOVT_COMPLIANCE_DETAILS = {
  gstin: "27OVIPS7123H2ZV",
  formNumber: "Form GST REG-06",
  rule: "[See Rule 10(1)]",
  legalName: "NEEL HITESH SONAR",
  tradeName: "KESHAV GOLD",
  additionalTradeNames: "jewelsecstasy.com",
  constitution: "Proprietorship",
  address: {
    floor: "Floor No. 1",
    building: "S. N. 1546",
    street: "Chavdi Chawk",
    landmark: "Chavdi Chawk",
    locality: "Kukdel",
    city: "Shahada",
    district: "Nandurbar",
    state: "Maharashtra",
    pincode: "425409",
    country: "India",
    formatted: "Floor No. 1, S. N. 1546, Chavdi Chawk, Kukdel, Shahada, District Nandurbar, Maharashtra - 425409, India",
  },
  type: "Regular",
  jurisdiction: "State of Maharashtra (State Code: 27)",
  grievanceOfficer: {
    name: "Neel Hitesh Sonar",
    designation: "Grievance Officer & Proprietor",
    email: "grievance@jewelsecstasy.com",
    /** The store phone from Admin → Settings → General is shown as the helpline. */
    helpline: "",
    timings: "Monday to Saturday, 10:00 AM – 7:00 PM IST",
    resolutionWindow: "Acknowledgement within 48 hrs | Redressal within 30 days",
  },
  purityCertifications: [
    "100% BIS Hallmarked Gold (with HUID - Hallmark Unique Identification)",
    "IGI & GSI Certified Natural Diamonds",
    "IBJA Compliant Daily Benchmarked Rates",
  ],
  pdfUrl: "/licence.pdf",
};
