// Source of truth: client letterhead. Items marked TODO need client verification before launch.
export const company = {
  name: "M A K General Transport",
  legalDesignation: "L.L.C.S.P.C", // TODO: confirm exact spelling against trade licence
  short: "M.A.K",
  city: "Abu Dhabi, U.A.E",
  tagline: "Built to Move. Driven by Excellence.",
  description: "Light & heavy truck transport",
  phones: ["+971 56 887 7470", "+971 50 616 7380", "+971 50 561 8511"], // 3rd number added by owner 2026-12-14
  emails: ["alamwazir5656@gmail.com", "makgeneraltransport1@gmail.com"],
  whatsapp: "971568877470", // owner instruction 2026-12-04: use the first letterhead number for WhatsApp (digits only). Confirm it is WhatsApp-enabled.
  address: "Abu Dhabi, U.A.E", // TODO: exact office address
  hours: "", // TODO: working hours
  social: {} as Record<string, string>, // no fake social links
} as const;
