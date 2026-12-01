"use client";

import { Suspense, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useContactSettings } from "@/context/ContactSettingsContext";
import { trackEvent } from "@/lib/analytics";
import styles from "./EnquiryForm.module.css";

const CATEGORIES = [
  "Whole Spices",
  "Powder Spices & Nutrition",
  "Fresh Vegetables",
  "Dry Fruits",
  "Makhana & Others",
  "Sprouted Atta",
  "Dehydrated Fruits",
  "Fruit Powders",
  "Dehydrated Vegetables",
  "Other / Not Sure",
];

const QUANTITIES = [
  "Sample only",
  "100–500 kg",
  "500 kg–1 MT",
  "1–5 MT",
  "5–10 MT",
  "10+ MT",
  "Container Load",
  "Not Decided Yet",
];

const PACKAGING = [
  "Bulk Packaging",
  "Retail Packaging",
  "Private Label",
  "Custom Packaging",
  "Not Required",
];

const INCOTERMS = ["EXW", "FOB", "CFR", "CIF", "Not sure"];

/** Request types a product page can pre-select through ?request=. */
const REQUEST_LABELS: Record<string, string> = {
  quote: "Quotation",
  price: "Price",
  sample: "Sample",
  coa: "Certificate of Analysis (COA)",
  spec: "Specification sheet",
};

const PROMISES = [
  "Response within one business day",
  "NDA available on request",
  "Specifications treated confidentially",
  "No marketing emails",
];

const MAX_FILE_BYTES = 10 * 1024 * 1024;

type Status = "idle" | "loading" | "success" | "error";

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === "string" ? reader.result.split(",")[1] : "";
      if (content) resolve(content);
      else reject(new Error("The attachment could not be read."));
    };
    reader.onerror = () => reject(new Error("The attachment could not be read."));
    reader.onabort = () => reject(new Error("Reading the attachment was cancelled."));
    reader.readAsDataURL(file);
  });
}

const EMPTY_FORM = {
  productSpec: "",
  quantity: "",
  targetPort: "",
  email: "",
  whatsapp: "",
  name: "",
  company: "",
  country: "",
  city: "",
  lookingFor: "",
  packaging: "",
  incoterm: "",
  deliveryDate: "",
  message: "",
};

/** Product pages link here with ?product=<name>&request=<sample|coa|spec|quote|price>. */
export default function EnquiryForm() {
  return (
    <Suspense fallback={<FormBody product="" request="" />}>
      <PrefilledForm />
    </Suspense>
  );
}

function PrefilledForm() {
  const params = useSearchParams();
  const product = params.get("product")?.slice(0, 120) ?? "";
  const request = params.get("request") ?? "";
  // key remounts the form when a different product link is followed.
  return <FormBody key={`${product}|${request}`} product={product} request={request} />;
}

function FormBody({ product, request }: { product: string; request: string }) {
  const settings = useContactSettings();
  const startedRef = useRef(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<Status>("idle");
  const [sendError, setSendError] = useState("");
  const [fileError, setFileError] = useState("");
  const requestType = REQUEST_LABELS[request] ?? "";
  const [form, setForm] = useState({ ...EMPTY_FORM, productSpec: product });
  const [file, setFile] = useState<File | null>(null);

  function update<K extends keyof typeof form>(key: K, value: string) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null;
    if (f && f.size > MAX_FILE_BYTES) {
      setFileError("File is larger than 10 MB.");
      setFile(null);
      return;
    }
    setFileError("");
    setFile(f);
  }

  async function send() {
    if (status === "loading") return;
    setStatus("loading");
    setSendError("");

    let sent = false;
    let readingAttachment = Boolean(file);
    try {
      const attachment = file ? { name: file.name, content: await fileToBase64(file) } : null;
      readingAttachment = false;

      const message = [requestType ? `Request: ${requestType}` : "", form.message]
        .filter(Boolean)
        .join("\n\n");

      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, message, attachment }),
      });
      if (!res.ok) {
        setSendError(res.status === 400
          ? "Please check your email, product, destination and attachment, then try again."
          : "The enquiry form is temporarily unavailable. Please try again later.");
        return;
      }
      const data: unknown = await res.json();
      sent = Boolean(data && typeof data === "object" && "success" in data && data.success === true);
      if (!sent) setSendError("We could not confirm your enquiry was sent. Please try again.");
    } catch {
      setSendError(readingAttachment
        ? "We could not read your attachment. Remove it or choose it again, then retry."
        : "We could not send your enquiry. Check your connection and try again.");
    } finally {
      if (sent) trackEvent("generate_lead", { form: "enquiry", request: requestType || "quote" });
      setStatus(sent ? "success" : "error");
    }
  }

  function onFirstFocus() {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent("begin_enquiry", { form: "enquiry" });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (step === 1 && submitter?.value === "details") {
      setStep(2);
      return;
    }
    void send();
  }

  if (status === "success") {
    return (
      <div className={styles.card}>
        <p className={styles.success}>
          Enquiry received. Our trade desk replies within one business day.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.card} onSubmit={handleSubmit} onFocus={onFirstFocus}>
      <div className={styles.stepHead}>
        <h3 className={styles.heading}>
          {step === 1 ? "Quick enquiry" : "Quotation details"}
        </h3>
        <span className={styles.stepCount}>Step {step} of 2</span>
      </div>
      <p className={styles.sub}>
        {step === 1
          ? "Four details are enough for a first reply. Add specifications in step 2 if you have them."
          : "Optional. More detail gives you a firmer price on the first reply."}
      </p>
      {requestType && (
        <p className={styles.requestTag}>Request: {requestType}</p>
      )}

      {step === 1 ? (
        <div className={styles.requirementGrid}>
          <label className={styles.field}>
            <span className={styles.labelText}>Product<span className={styles.req}>*</span></span>
            <input
              required
              placeholder="Example: Turmeric fingers, cashew W240"
              value={form.productSpec}
              onChange={(e) => update("productSpec", e.target.value)}
            />
          </label>
          <label className={styles.field}>
            Quantity
            <select value={form.quantity} onChange={(e) => update("quantity", e.target.value)}>
              <option value="">Select quantity</option>
              {QUANTITIES.map((q) => <option key={q} value={q}>{q}</option>)}
            </select>
          </label>
          <label className={styles.field}>
            <span className={styles.labelText}>Destination country / port<span className={styles.req}>*</span></span>
            <input
              required
              placeholder="Example: Jebel Ali, UAE"
              value={form.targetPort}
              onChange={(e) => update("targetPort", e.target.value)}
            />
          </label>
          <label className={styles.field}>
            <span className={styles.labelText}>Business email<span className={styles.req}>*</span></span>
            <input
              required
              type="email"
              placeholder="name@company.com"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </label>
          <label className={`${styles.field} ${styles.full}`}>
            WhatsApp (optional)
            <input
              placeholder="+971 50 000 0000"
              value={form.whatsapp}
              onChange={(e) => update("whatsapp", e.target.value)}
            />
          </label>
        </div>
      ) : (
        <>
          <div className={styles.contactGrid}>
            <label className={styles.field}>
              Full name
              <input value={form.name} onChange={(e) => update("name", e.target.value)} />
            </label>
            <label className={styles.field}>
              Company
              <input value={form.company} onChange={(e) => update("company", e.target.value)} />
            </label>
            <label className={styles.field}>
              Country
              <input value={form.country} onChange={(e) => update("country", e.target.value)} />
            </label>
          </div>

          <div className={styles.requirementGrid}>
            <label className={styles.field}>
              Category
              <select value={form.lookingFor} onChange={(e) => update("lookingFor", e.target.value)}>
                <option value="">Select a category</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label className={styles.field}>
              Incoterm
              <select value={form.incoterm} onChange={(e) => update("incoterm", e.target.value)}>
                <option value="">Select Incoterm</option>
                {INCOTERMS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </label>
            <label className={styles.field}>
              Required delivery date
              <input
                type="month"
                value={form.deliveryDate}
                onChange={(e) => update("deliveryDate", e.target.value)}
              />
            </label>
            <label className={styles.field}>
              Packaging
              <select value={form.packaging} onChange={(e) => update("packaging", e.target.value)}>
                <option value="">Select packaging</option>
                {PACKAGING.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </label>
          </div>

          <label className={styles.field}>
            Specification and notes
            <textarea
              placeholder="Grade, moisture, purity, mesh size, labelling, testing parameters, target price."
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
            />
          </label>

          <label className={styles.field}>
            Upload specification
            <input
              className={styles.fileInput}
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png"
              onChange={onFileChange}
            />
            <span className={styles.hint}>PDF, DOC, DOCX, XLS, XLSX, JPG, PNG, max 10 MB</span>
            {fileError && <span className={styles.fileError}>{fileError}</span>}
          </label>
        </>
      )}

      <div className={styles.actionsRow}>
        {step === 1 ? (
          <>
            <button type="submit" value="send" className={styles.submit} disabled={status === "loading"}>
              {status === "loading" ? "Sending…" : "Send quick enquiry →"}
            </button>
            <button type="submit" value="details" className={styles.secondary} disabled={status === "loading"}>
              Add specifications
            </button>
          </>
        ) : (
          <>
            <button type="submit" value="send" className={styles.submit} disabled={status === "loading"}>
              {status === "loading" ? "Sending…" : "Send enquiry →"}
            </button>
            <button type="button" className={styles.secondary} onClick={() => setStep(1)}>
              ← Back
            </button>
          </>
        )}
      </div>

      <ul className={styles.promises}>
        {PROMISES.map((p) => <li key={p}>{p}</li>)}
      </ul>

      {status === "error" && (
        <p className={styles.error} role="alert">
          {sendError}{" "}You can also email{" "}
          <a href={settings.emailHref}>{settings.contactEmail}</a> with your requirements.
        </p>
      )}
      <p className={styles.privacy}>
        Your information is used only to respond to your business enquiry.{" "}
        <a href="/privacy-policy">Privacy Policy</a>
      </p>
    </form>
  );
}
