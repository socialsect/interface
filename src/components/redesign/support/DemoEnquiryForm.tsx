"use client";

import { useState } from "react";
import { Check } from "lucide-react";

const FIELD = "mt-2 min-h-12 w-full rounded-lg border border-[#b8c3cc] bg-white px-4 py-3 text-[16px] text-ink transition-colors hover:border-ink-muted focus:border-private-burgundy focus:outline-2 focus:outline-offset-2 focus:outline-private-burgundy";

/** Same behaviour as the original PrivateContactForm: it does not send yet.
 * Connect it to the clinic's email (SMTP) before this page goes live. */
export function DemoEnquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div role="status" className="rounded-2xl border border-line bg-surface-soft p-6 sm:p-8">
        <span className="mb-5 inline-flex size-11 items-center justify-center rounded-full bg-private-burgundy/10 text-private-burgundy">
          <Check aria-hidden="true" className="size-5" />
        </span>
        <h3 className="text-[24px] font-bold leading-tight text-ink">Thank you for your enquiry</h3>
        <p className="mt-3 text-[16px] leading-[1.7] text-ink-muted">
          We have received your message and a member of our clinic team will call you back as soon as possible.
        </p>
        <button type="button" onClick={() => setSubmitted(false)} className="mt-6 min-h-12 cursor-pointer rounded-full bg-private-burgundy px-6 py-3 text-[16px] font-semibold text-white transition-colors hover:bg-private-maroon focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-private-burgundy">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        const fields = ["firstName", "lastName", "phone", "message"];
        for (const name of fields) {
          if (!String(values.get(name) ?? "").trim()) {
            const field = event.currentTarget.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
            field.setCustomValidity("Please complete this field.");
            field.reportValidity();
            return;
          }
        }
        setSubmitted(true);
      }}
      onInput={(event) => {
        const field = event.target;
        if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setCustomValidity("");
      }}
      className="space-y-6"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="preview-first-name" className="text-[15px] font-bold text-ink">First name <span aria-hidden="true">*</span></label>
          <input id="preview-first-name" name="firstName" autoComplete="given-name" required className={FIELD} />
        </div>
        <div>
          <label htmlFor="preview-last-name" className="text-[15px] font-bold text-ink">Last name <span aria-hidden="true">*</span></label>
          <input id="preview-last-name" name="lastName" autoComplete="family-name" required className={FIELD} />
        </div>
      </div>
      <div>
        <label htmlFor="preview-phone" className="text-[15px] font-bold text-ink">Phone number <span aria-hidden="true">*</span></label>
        <input id="preview-phone" name="phone" type="tel" autoComplete="tel" required className={FIELD} />
      </div>
      <div>
        <label htmlFor="preview-message" className="text-[15px] font-bold text-ink">Message <span aria-hidden="true">*</span></label>
        <textarea id="preview-message" name="message" required rows={5} className={`${FIELD} min-h-36 resize-y`} />
      </div>
      <button type="submit" className="min-h-12 w-full cursor-pointer rounded-full bg-private-burgundy px-7 py-3 text-[16px] font-semibold text-white transition-colors hover:bg-private-maroon active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-private-burgundy sm:w-auto">
        Submit
      </button>
    </form>
  );
}
