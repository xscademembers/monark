"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const BROCHURE_URL =
  "https://956bf98e-57e8-463e-a150-130335d468bf.usrfiles.com/ugd/956bf9_b49472ddd61d495dbdfe2ca255fb4b61.pdf";

function openBrochure() {
  window.open(BROCHURE_URL, "_blank", "noopener,noreferrer");
}

export function EnquiryForm({
  variant = "default",
}: {
  variant?: "default" | "dark" | "inline";
}) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [brochureHint, setBrochureHint] = useState("");
  const [downloadBrochure, setDownloadBrochure] = useState(false);
  const [brochureDownloaded, setBrochureDownloaded] = useState(false);

  const isInline = variant === "inline";

  function isFormComplete(form: HTMLFormElement) {
    return form.checkValidity();
  }

  function handleBrochureClick(form: HTMLFormElement) {
    setBrochureHint("");

    if (!isFormComplete(form)) {
      form.reportValidity();
      setBrochureHint("Please fill in your details to download the brochure.");
      return;
    }

    setDownloadBrochure(true);
    setBrochureHint("Submit the form to download your brochure.");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setBrochureHint("");

    const form = e.currentTarget;

    if (downloadBrochure && !isFormComplete(form)) {
      form.reportValidity();
      setBrochureHint("Please fill in your details to download the brochure.");
      setSubmitting(false);
      return;
    }

    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      config: (form.elements.namedItem("config") as HTMLSelectElement).value,
      brochureRequested: downloadBrochure,
    };

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("Failed");
      if (downloadBrochure) {
        openBrochure();
        setBrochureDownloaded(true);
      }
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please call us at 95054 95054.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12 px-6 rounded-2xl bg-white"
      >
        <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-heading font-bold mb-2 text-navy">
          Thank You!
        </h3>
        <p className="text-muted-foreground">
          Our team will reach out to you within 24 hours.
          {brochureDownloaded && " Your brochure download should have started."}
        </p>
        {brochureDownloaded && (
          <button
            type="button"
            onClick={openBrochure}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-dark transition-colors"
          >
            <FileDown className="w-4 h-4" />
            Open brochure again
          </button>
        )}
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-4 ${isInline ? "" : "p-6 sm:p-8 rounded-2xl bg-white shadow-xl border border-border"}`}
    >
      {!isInline && (
        <div className="mb-6">
          <h3 className="text-xl font-heading font-bold mb-1 text-navy">
            Schedule a Site Visit
          </h3>
          <p className="text-muted-foreground text-sm">
            Get exclusive pricing and floor plans
          </p>
        </div>
      )}

      <div className={isInline ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" : "grid grid-cols-1 sm:grid-cols-2 gap-4"}>
        <div className="space-y-2">
          <Label htmlFor="name">
            Full Name
          </Label>
          <Input
            id="name"
            name="name"
            placeholder="Your name"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">
            Phone Number
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">
            Email
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@email.com"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="config">
            Configuration
          </Label>
          <select
            id="config"
            name="config"
            required
            className="flex h-10 w-full rounded-md border px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-background border-input text-foreground"
          >
            <option value="">Select BHK</option>
            <option value="3bhk">3 BHK (1,818 - 2,631 sq.ft)</option>
            <option value="4bhk">4 BHK (3,115 - 3,431 sq.ft)</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-cream/50 p-4 space-y-3">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={downloadBrochure}
            onChange={(e) => {
              setDownloadBrochure(e.target.checked);
              setBrochureHint("");
            }}
            className="mt-1 h-4 w-4 rounded border-border text-gold focus:ring-gold/50"
          />
          <span className="text-sm text-navy leading-relaxed">
            I want the{" "}
            <span className="font-semibold">Monark Windwave brochure (PDF)</span>
            {" "}— available after you submit the form
          </span>
        </label>
        <button
          type="button"
          onClick={(e) => {
            const form = (e.currentTarget.closest("form") as HTMLFormElement | null);
            if (form) handleBrochureClick(form);
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-dark transition-colors"
        >
          <FileDown className="w-4 h-4" />
          Download brochure
        </button>
        {brochureHint && (
          <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
            {brochureHint}
          </p>
        )}
      </div>

      {error && (
        <p className="text-red-500 text-sm text-center">{error}</p>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        className="w-full gold-gradient text-white font-semibold text-base hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Request Callback & Pricing"}
      </Button>
      <p className="text-xs text-center text-muted-foreground">
        RERA No: P03290014688 | We respect your privacy
      </p>
    </form>
  );
}
