"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ShieldCheck, FileText, Download, ExternalLink, Building2, User, MapPin, CheckCircle2 } from "lucide-react";

interface GovtLicenseModalProps {
  children?: React.ReactNode;
  triggerClassName?: string;
  triggerText?: string;
}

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
    helpline: "+91 98765 43210",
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

export function GovtLicenseModal({
  children,
  triggerClassName,
  triggerText = "View Govt. Registration Certificate (GST REG-06)",
}: GovtLicenseModalProps) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children ? (
          children
        ) : (
          <button
            type="button"
            className={
              triggerClassName ||
              "inline-flex items-center gap-1.5 text-xs font-semibold text-[#841319] hover:underline cursor-pointer"
            }
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#008A12]" />
            <span>{triggerText}</span>
          </button>
        )}
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FFFDF9] border border-[#D8C5A8] p-6 text-[#2A1B14] rounded-xl shadow-2xl">
        <DialogHeader className="border-b border-[#EADBCC] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FAF2E2] border border-[#C5A46D] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#916600]" />
            </div>
            <div>
              <DialogTitle className="text-lg font-serif font-bold text-[#4A0B16] leading-tight">
                Government of India — Registration Certificate
              </DialogTitle>
              <p className="text-xs text-[#736050] mt-0.5">
                Central Goods and Services Tax Act, 2017 • Form GST REG-06 [See Rule 10(1)]
              </p>
            </div>
          </div>
        </DialogHeader>

        {/* Verified Certificate Details */}
        <div className="space-y-4 pt-3 text-xs">
          {/* Certificate Badge Banner */}
          <div className="p-3 rounded-lg bg-[#FAF5EE] border border-[#E5D7C3] flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#8C7A6B] block">
                GST Identification Number (GSTIN)
              </span>
              <span className="text-base font-mono font-bold text-[#4A0B16]">
                {GOVT_COMPLIANCE_DETAILS.gstin}
              </span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#E8F5E9] text-[#1B5E20] border border-[#A5D6A7] font-semibold text-[11px]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32]" />
              <span>Government Verified</span>
            </div>
          </div>

          {/* Business Details Table */}
          <div className="rounded-lg border border-[#E5D7C3] divide-y divide-[#E5D7C3] bg-white overflow-hidden shadow-2xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 p-3 text-xs gap-1 sm:gap-2">
              <span className="font-semibold text-[#6E5D53] flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#8C7A6B]" />
                Legal Name:
              </span>
              <span className="sm:col-span-2 font-bold text-[#2A1B14]">
                {GOVT_COMPLIANCE_DETAILS.legalName}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 p-3 text-xs gap-1 sm:gap-2">
              <span className="font-semibold text-[#6E5D53] flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-[#8C7A6B]" />
                Trade Name:
              </span>
              <span className="sm:col-span-2 font-bold text-[#4A0B16]">
                {GOVT_COMPLIANCE_DETAILS.tradeName}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 p-3 text-xs gap-1 sm:gap-2">
              <span className="font-semibold text-[#6E5D53]">Additional Trade Name:</span>
              <span className="sm:col-span-2 font-medium text-[#2A1B14]">
                {GOVT_COMPLIANCE_DETAILS.additionalTradeNames} (Online Storefront)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 p-3 text-xs gap-1 sm:gap-2">
              <span className="font-semibold text-[#6E5D53]">Constitution of Business:</span>
              <span className="sm:col-span-2 font-medium text-[#2A1B14]">
                {GOVT_COMPLIANCE_DETAILS.constitution}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 p-3 text-xs gap-1 sm:gap-2">
              <span className="font-semibold text-[#6E5D53] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#8C7A6B]" />
                Principal Place of Business:
              </span>
              <span className="sm:col-span-2 text-[#2A1B14] leading-relaxed">
                {GOVT_COMPLIANCE_DETAILS.address.formatted}
              </span>
            </div>

          </div>

          {/* Consumer Protection (E-Commerce) Rules Grievance Mechanism */}
          <div className="p-3.5 rounded-lg bg-[#FAF5EE] border border-[#E5D7C3] space-y-1.5">
            <div className="flex items-center justify-between">
              <h5 className="font-semibold text-xs text-[#4A0B16] uppercase tracking-wider">
                Statutory Grievance Redressal Officer
              </h5>
              <span className="text-[10px] text-[#7A6A5E] bg-white px-2 py-0.5 rounded border border-[#EADBCC]">
                Rule 4(4) Compliant
              </span>
            </div>
            <p className="text-[11.5px] text-[#554B46]">
              <strong>{GOVT_COMPLIANCE_DETAILS.grievanceOfficer.name}</strong> — {GOVT_COMPLIANCE_DETAILS.grievanceOfficer.designation}
            </p>
            <p className="text-[11px] text-[#736050]">
              Email:{" "}
              <a href={`mailto:${GOVT_COMPLIANCE_DETAILS.grievanceOfficer.email}`} className="text-[#841319] underline font-medium">
                {GOVT_COMPLIANCE_DETAILS.grievanceOfficer.email}
              </a>{" "}
              • Helpline:{" "}
              <a href={`tel:${GOVT_COMPLIANCE_DETAILS.grievanceOfficer.helpline.replace(/[^\d+]/g, "")}`} className="text-[#841319] underline font-medium">
                {GOVT_COMPLIANCE_DETAILS.grievanceOfficer.helpline}
              </a>
            </p>
            <p className="text-[10.5px] text-[#8C7A6B]">
              Timeline: {GOVT_COMPLIANCE_DETAILS.grievanceOfficer.resolutionWindow}
            </p>
          </div>

          {/* Action buttons to view or download original PDF */}
          <div className="flex items-center justify-between pt-2 border-t border-[#EADBCC] flex-wrap gap-2">
            <span className="text-[11px] text-[#736050]">
              Original government certificate: <code className="font-mono bg-[#FAF5EE] px-1.5 py-0.5 rounded border border-[#E5D7C3]">licence.pdf</code>
            </span>

            <div className="flex items-center gap-2">
              <a
                href={GOVT_COMPLIANCE_DETAILS.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF5EE] hover:bg-[#F2E8DC] text-[#4A0B16] border border-[#D8C5A8] text-xs font-semibold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open PDF</span>
              </a>
              <a
                href={GOVT_COMPLIANCE_DETAILS.pdfUrl}
                download="licence.pdf"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#61101E] hover:bg-[#7D1426] text-white text-xs font-semibold transition-colors shadow-xs"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Certificate</span>
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
