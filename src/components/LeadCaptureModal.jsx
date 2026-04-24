"use client";

import { useState } from "react";

export default function LeadCaptureModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to submit");

      setStatus("success");
      setFormData({ name: "", email: "", company: "", phone: "", message: "" });

      setTimeout(() => {
        setStatus("idle");
        onClose();
      }, 2000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in" />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl animate-scale-in overflow-hidden">
        {/* Gradient header */}
        <div className="bg-gradient-to-r from-primary via-primary-dark to-accent p-6 pb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-extrabold text-white">Get In Touch</h3>
              <p className="text-blue-100 text-sm mt-1">
                We&apos;ll get back to you within 24 hours
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-200"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 -mt-4">
          <div className="bg-white rounded-2xl p-1 space-y-4">
            {/* Name + Email row */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="lead-name" className="block text-sm font-semibold text-text-primary mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="lead-name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-surface/50 text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 text-sm"
                />
              </div>
              <div>
                <label htmlFor="lead-email" className="block text-sm font-semibold text-text-primary mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  id="lead-email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-surface/50 text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 text-sm"
                />
              </div>
            </div>

            {/* Company + Phone */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="lead-company" className="block text-sm font-semibold text-text-primary mb-1.5">
                  Company
                </label>
                <input
                  type="text"
                  id="lead-company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Acme Inc."
                  className="w-full px-4 py-3 rounded-xl border border-border bg-surface/50 text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 text-sm"
                />
              </div>
              <div>
                <label htmlFor="lead-phone" className="block text-sm font-semibold text-text-primary mb-1.5">
                  Phone
                </label>
                <input
                  type="tel"
                  id="lead-phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-surface/50 text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 text-sm"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="lead-message" className="block text-sm font-semibold text-text-primary mb-1.5">
                Message
              </label>
              <textarea
                id="lead-message"
                name="message"
                rows={3}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your training needs..."
                className="w-full px-4 py-3 rounded-xl border border-border bg-surface/50 text-text-primary placeholder:text-text-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 text-sm resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status === "loading" || status === "success"}
              className={`w-full py-3.5 rounded-xl text-white font-semibold text-base transition-all duration-300 ${
                status === "success"
                  ? "bg-success"
                  : status === "error"
                  ? "bg-red-500"
                  : "bg-primary hover:bg-primary-dark shadow-md shadow-primary/20 hover:shadow-lg"
              } disabled:opacity-70`}
            >
              {status === "loading" && (
                <span className="inline-flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Submitting...
                </span>
              )}
              {status === "success" && "✓ Submitted Successfully!"}
              {status === "error" && "Something went wrong. Try again."}
              {status === "idle" && "Submit Enquiry"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
