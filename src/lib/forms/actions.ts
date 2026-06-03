"use server";

/**
 * Placeholder Server Actions for forms.
 * Week 4 will replace the console.log + sleep with:
 *   - Persist to Supabase tables (oem_inquiries, contact_messages)
 *   - Send notification email via Resend to sales@hoanggia.de
 *   - Optional: send acknowledgement email to the submitter
 */

type ActionResult =
  | { ok: true; message: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };

function required(value: FormDataEntryValue | null): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function fakeLatency() {
  await new Promise((r) => setTimeout(r, 600));
}

export async function submitOemInquiry(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const brand = required(formData.get("brand"));
  const country = required(formData.get("country"));
  const productType = required(formData.get("productType"));
  const name = required(formData.get("name"));
  const email = required(formData.get("email"));
  const message = required(formData.get("message"));

  const fieldErrors: Record<string, string> = {};
  if (!brand) fieldErrors.brand = "Required";
  if (!country) fieldErrors.country = "Required";
  if (!productType) fieldErrors.productType = "Required";
  if (!name) fieldErrors.name = "Required";
  if (!email) fieldErrors.email = "Required";
  else if (!isEmail(email)) fieldErrors.email = "Invalid email";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please fill in the required fields.",
      fieldErrors,
    };
  }

  await fakeLatency();
  console.info("[oem-inquiry]", { brand, country, productType, name, email, message });

  return {
    ok: true,
    message:
      "Thanks — your brief is with the design team. We will respond within one business day.",
  };
}

export type ProjectType =
  | "distributor"
  | "hospitality"
  | "oem-brand"
  | "end-buyer";

export type QuoteRequestPayload = {
  projectType: ProjectType;
  productSlugs: string[];
  customRequirement: string;
  estimatedQuantity: string;
  targetTiming: string;
  shippingDestination: string;
  incoterms: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  country: string;
  website: string;
  message: string;
};

export async function submitQuoteRequest(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  // ---- Project profile ----
  const projectType = formData.get("projectType");
  const productSlugs =
    (formData.get("productSlugs") as string | null)?.split(",").filter(Boolean) ??
    [];
  const customRequirement =
    (formData.get("customRequirement") as string | null)?.trim() ?? "";
  const estimatedQuantity = required(formData.get("estimatedQuantity"));
  const targetTiming = required(formData.get("targetTiming"));
  const shippingDestination = required(formData.get("shippingDestination"));
  const incoterms = required(formData.get("incoterms"));

  // ---- Contact ----
  const companyName = required(formData.get("companyName"));
  const contactName = required(formData.get("contactName"));
  const email = required(formData.get("email"));
  const phone = (formData.get("phone") as string | null)?.trim() ?? "";
  const country = required(formData.get("country"));
  const website = (formData.get("website") as string | null)?.trim() ?? "";
  const message = (formData.get("message") as string | null)?.trim() ?? "";

  const fieldErrors: Record<string, string> = {};
  if (
    projectType !== "distributor" &&
    projectType !== "hospitality" &&
    projectType !== "oem-brand" &&
    projectType !== "end-buyer"
  ) {
    fieldErrors.projectType = "Choose a project type";
  }
  if (productSlugs.length === 0 && customRequirement.length === 0) {
    fieldErrors.products = "Pick at least one product or describe a custom need";
  }
  if (!estimatedQuantity) fieldErrors.estimatedQuantity = "Required";
  if (!targetTiming) fieldErrors.targetTiming = "Required";
  if (!shippingDestination) fieldErrors.shippingDestination = "Required";
  if (!incoterms) fieldErrors.incoterms = "Required";
  if (!companyName) fieldErrors.companyName = "Required";
  if (!contactName) fieldErrors.contactName = "Required";
  if (!email) fieldErrors.email = "Required";
  else if (!isEmail(email)) fieldErrors.email = "Invalid email";
  if (!country) fieldErrors.country = "Required";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please complete the highlighted fields.",
      fieldErrors,
    };
  }

  await fakeLatency();
  console.info("[quote-request]", {
    projectType,
    productSlugs,
    customRequirement,
    estimatedQuantity,
    targetTiming,
    shippingDestination,
    incoterms,
    companyName,
    contactName,
    email,
    phone,
    country,
    website,
    message,
  });

  // TODO (when Supabase wired):
  //   await supabase.from("quote_requests").insert({ ...payload, source: "web" });
  // TODO (when Resend wired):
  //   await resend.emails.send({ to: site.email, replyTo: email, subject: ... });

  return {
    ok: true,
    message:
      "Your brief is with the sales engineering team. Expect a response within one business day.",
  };
}

export async function submitContactMessage(
  _prev: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const name = required(formData.get("name"));
  const email = required(formData.get("email"));
  const company = required(formData.get("company"));
  const subject = required(formData.get("subject"));
  const message = required(formData.get("message"));

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Required";
  if (!email) fieldErrors.email = "Required";
  else if (!isEmail(email)) fieldErrors.email = "Invalid email";
  if (!message) fieldErrors.message = "Required";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Please fill in the required fields.",
      fieldErrors,
    };
  }

  await fakeLatency();
  console.info("[contact-message]", { name, email, company, subject, message });

  return {
    ok: true,
    message: "Message received. A sales engineer will reply within one business day.",
  };
}
