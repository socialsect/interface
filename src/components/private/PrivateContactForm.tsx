"use client";

import { useState } from "react";

export function PrivateContactForm() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !phone.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
    setFirstName("");
    setLastName("");
    setPhone("");
    setMessage("");
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="bg-[#F8F9FA] border border-[#027A48] rounded-[10px] p-8 text-center space-y-3"
      >
        <h3 className="text-[22px] font-bold text-[#027A48]">
          Thank you for your enquiry
        </h3>
        <p className="text-[16px] text-black">
          We have received your message and a member of our clinic team will
          call you back as soon as possible.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-2 inline-block bg-[#771D39] hover:bg-[#550921] text-white font-semibold text-[15px] px-6 py-2.5 rounded-[5px] cursor-pointer transition-colors"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label
            htmlFor="contact-first-name"
            className="block text-[15px] font-semibold text-black mb-1.5"
          >
            First name <span className="text-[#771D39]">*</span>
          </label>
          <input
            id="contact-first-name"
            type="text"
            required
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full border border-[#666666] focus:border-[#771D39] focus:outline-none rounded-[5px] px-4 py-3 text-[16px] text-black bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-last-name"
            className="block text-[15px] font-semibold text-black mb-1.5"
          >
            Last name <span className="text-[#771D39]">*</span>
          </label>
          <input
            id="contact-last-name"
            type="text"
            required
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full border border-[#666666] focus:border-[#771D39] focus:outline-none rounded-[5px] px-4 py-3 text-[16px] text-black bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-[15px] font-semibold text-black mb-1.5"
          >
            Phone number <span className="text-[#771D39]">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-[#666666] focus:border-[#771D39] focus:outline-none rounded-[5px] px-4 py-3 text-[16px] text-black bg-white"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[15px] font-semibold text-black mb-1.5"
        >
          Message <span className="text-[#771D39]">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border border-[#666666] focus:border-[#771D39] focus:outline-none rounded-[5px] px-4 py-3 text-[16px] text-black bg-white resize-y min-h-[140px]"
        />
      </div>

      <div>
        <button
          type="submit"
          className="bg-[#771D39] hover:bg-[#550921] text-white font-semibold text-[16px] px-8 py-3.5 rounded-[5px] shadow-[0_0_10px_0_rgba(119,29,57,0.45)] transition-colors cursor-pointer"
        >
          Submit
        </button>
      </div>
    </form>
  );
}
