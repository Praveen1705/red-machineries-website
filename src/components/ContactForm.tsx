"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface ContactFormProps {
  defaultProduct?: string;
}

export default function ContactForm({ defaultProduct = "" }: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState(defaultProduct);
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, product, message }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check all required fields and try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Thank you! Your enquiry has been received. Our engineering team will get back to you shortly."
      );
      setName("");
      setPhone("");
      setEmail("");
      setProduct("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Unable to send your enquiry right now. Please try again in a moment.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {status === "success" && (
        <div className="flex items-start gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <p>{feedback}</p>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-start gap-3 rounded-lg border border-crimson-200 bg-crimson-50 p-4 text-sm text-crimson-800">
          <AlertCircle className="h-5 w-5 text-crimson-600 shrink-0 mt-0.5" />
          <p>{feedback}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-oxford-900 mb-1.5">
            Your Name <span className="text-crimson-600">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Karthik Subramanian"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-oxford-700 focus:outline-none focus:ring-2 focus:ring-oxford-700/20"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-oxford-900 mb-1.5">
            Phone Number <span className="text-crimson-600">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your contact phone number"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-oxford-700 focus:outline-none focus:ring-2 focus:ring-oxford-700/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-oxford-900 mb-1.5">
            Email Address <span className="text-crimson-600">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-oxford-700 focus:outline-none focus:ring-2 focus:ring-oxford-700/20"
          />
        </div>

        <div>
          <label htmlFor="product" className="block text-sm font-semibold text-oxford-900 mb-1.5">
            Machine / Service of Interest
          </label>
          <input
            id="product"
            name="product"
            type="text"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="e.g. 40T Vibration Damper Press"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-oxford-700 focus:outline-none focus:ring-2 focus:ring-oxford-700/20"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-oxford-900 mb-1.5">
          Requirement Details <span className="text-crimson-600">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your application, tonnage/capacity, cycle time, or custom specifications..."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-oxford-700 focus:outline-none focus:ring-2 focus:ring-oxford-700/20"
        />
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-crimson-600 px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-crimson-700 disabled:opacity-60 transition-colors"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Enquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Enquiry
          </>
        )}
      </button>
    </form>
  );
}
