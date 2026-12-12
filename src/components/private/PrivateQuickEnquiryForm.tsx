"use client";

import { useState } from "react";

export function PrivateQuickEnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
    setSubmitted(true);
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="w-full max-w-[440px]">
      <p className="text-[13.5px] leading-[1.5] text-black mb-3 font-medium">
        To avoid delays, please do not use this form for NHS queries. Please
        call{" "}
        <a
          href="tel:02083957985"
          className="text-[#771D39] font-bold underline hover:text-[#550921]"
        >
          020 8395 7985
        </a>
        . We will answer your call or reply to your voicemail promptly.
      </p>

      {submitted ? (
        <div
          role="status"
          className="bg-white border border-[#027A48] text-black rounded-[10px] p-4 text-[14px] space-y-2"
        >
          <p className="font-semibold text-[#027A48]">
            Thank you for your enquiry.
          </p>
          <p>
            Our clinic team will contact you promptly. For urgent enquiries,
            please call{" "}
            <a href="tel:02083957985" className="underline font-semibold">
              020 8395 7985
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-[13px] font-semibold text-[#771D39] underline cursor-pointer"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-2.5">
          <input
            type="text"
            required
            aria-label="Name"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-transparent border border-[#666666] focus:border-[#333333] focus:bg-white/60 focus:outline-none rounded-[10px] px-4 py-2 text-[14px] text-black placeholder:text-black/70"
          />
          <input
            type="tel"
            required
            aria-label="Phone"
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-transparent border border-[#666666] focus:border-[#333333] focus:bg-white/60 focus:outline-none rounded-[10px] px-4 py-2 text-[14px] text-black placeholder:text-black/70"
          />
          <input
            type="email"
            required
            aria-label="Email Address"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-transparent border border-[#666666] focus:border-[#333333] focus:bg-white/60 focus:outline-none rounded-[10px] px-4 py-2 text-[14px] text-black placeholder:text-black/70"
          />
          <textarea
            aria-label="Message"
            placeholder="Message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full bg-transparent border border-[#666666] focus:border-[#333333] focus:bg-white/60 focus:outline-none rounded-[10px] px-4 py-2 text-[14px] text-black placeholder:text-black/70 resize-y"
          />
          <button
            type="submit"
            className="w-full sm:w-auto bg-[#771D39] hover:bg-[#550921] text-white font-semibold text-[15px] px-6 py-2.5 rounded-[10px] shadow-[0_0_8px_rgba(0,0,0,0.3)] transition-colors cursor-pointer"
          >
            Send Enquiry
          </button>
        </form>
      )}
    </div>
  );
}
