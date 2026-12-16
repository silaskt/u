"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Send, ShieldCheck, Lock, Sparkles, MessageSquare } from "lucide-react";
import StatusModal from "@/app/components/StatusModal";

const PROJECT_TYPES = [
  "SaaS Platform",
  "Web Application",
  "E-Commerce Engine",
  "AI / LLM Integration",
  "Custom Software System"
] as const;

const BUDGET_RANGES = [
  "$5,000 - $15,000",
  "$15,000 - $30,000",
  "$30,000+",
  "Enterprise Custom"
] as const;

const TIMELINES = [
  "Urgent (< 1 Month)",
  "1 - 2 Months",
  "3+ Months"
] as const;

export function StartProject() {
  const [projectType, setProjectType] = useState<string>("SaaS Platform");
  const [budgetRange, setBudgetRange] = useState<string>("$15,000 - $30,000");
  const [timeline, setTimeline] = useState<string>("1 - 2 Months");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    preferredContact: "Email",
    contactInfo: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    isOpen: boolean;
    type: "success" | "error";
    title: string;
    message: string;
  }>({
    isOpen: false,
    type: "success",
    title: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);

    const subject = `[Project Inquiry] ${projectType} (${budgetRange}, ${timeline})`;
    const fullMessage = `
Project Type: ${projectType}
Budget Range: ${budgetRange}
Timeline: ${timeline}
Preferred Contact: ${formData.preferredContact} ${formData.contactInfo ? `(${formData.contactInfo})` : ""}

Project Scope & Requirements:
${formData.message}
    `.trim();

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          preferredContact: formData.preferredContact,
          contactInfo: formData.contactInfo,
          subject: subject,
          description: fullMessage
        })
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          isOpen: true,
          type: "success",
          title: "Project Scope Transmitted",
          message: "Your requirements have been securely logged into our queue. Our technical lead will review your specifications and reach out within 24 hours."
        });
        setFormData({
          name: "",
          email: "",
          preferredContact: "Email",
          contactInfo: "",
          message: ""
        });
      } else {
        setStatus({
          isOpen: true,
          type: "error",
          title: "Submission Issue",
          message: data.error || "An error occurred while logging your project inquiry. Please try again or email us directly."
        });
      }
    } catch (err) {
      setStatus({
        isOpen: true,
        type: "error",
        title: "Network Connection Issue",
        message: "Failed to connect to backend service. Please check your internet connection."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative border-b border-white/[0.06] bg-[#050505]">
      <div className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10 lg:py-40">
        
        {/* Section Header */}
        <div className="grid gap-10 lg:grid-cols-[0.45fr_1fr]">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-cyan-300/70">
              06 / Kickoff & Inquiry
            </p>
          </div>

          <div>
            <h2 className="max-w-4xl text-[clamp(2.5rem,5vw,5.25rem)] font-medium leading-[0.95] tracking-[-0.065em] text-white">
              Start a project.
              <br />
              <span className="text-white/40">Build something remarkable.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-7 text-white/45 sm:text-lg sm:leading-8">
              Select your project parameters below to submit your inquiry. We analyze specifications thoroughly before scheduling a kick-off session.
            </p>
          </div>
        </div>

        {/* Project Form Container */}
        <div className="mt-20 border border-white/[0.08] bg-white/[0.01] p-7 sm:p-10 lg:p-14">
          <form onSubmit={handleSubmit} className="space-y-12">
            
            {/* Step 1: Project Type */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300/80 mb-4">
                1. Select Project Type
              </label>

              <div className="flex flex-wrap gap-3">
                {PROJECT_TYPES.map((type) => {
                  const isSelected = projectType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setProjectType(type)}
                      className={[
                        "flex items-center gap-2 border px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] transition-all duration-300",
                        isSelected
                          ? "border-cyan-300/40 bg-cyan-300/10 text-cyan-200"
                          : "border-white/10 bg-white/[0.02] text-white/50 hover:border-white/20 hover:text-white"
                      ].join(" ")}
                    >
                      {isSelected && <Check size={14} className="text-cyan-300" />}
                      <span>{type}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Budget Range */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300/80 mb-4">
                2. Estimated Budget Range
              </label>

              <div className="flex flex-wrap gap-3">
                {BUDGET_RANGES.map((b) => {
                  const isSelected = budgetRange === b;
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setBudgetRange(b)}
                      className={[
                        "flex items-center gap-2 border px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] transition-all duration-300",
                        isSelected
                          ? "border-cyan-300/40 bg-cyan-300/10 text-cyan-200"
                          : "border-white/10 bg-white/[0.02] text-white/50 hover:border-white/20 hover:text-white"
                      ].join(" ")}
                    >
                      {isSelected && <Check size={14} className="text-cyan-300" />}
                      <span>{b}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Timeline */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300/80 mb-4">
                3. Expected Target Timeline
              </label>

              <div className="flex flex-wrap gap-3">
                {TIMELINES.map((t) => {
                  const isSelected = timeline === t;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTimeline(t)}
                      className={[
                        "flex items-center gap-2 border px-4 py-3 text-xs font-medium uppercase tracking-[0.12em] transition-all duration-300",
                        isSelected
                          ? "border-cyan-300/40 bg-cyan-300/10 text-cyan-200"
                          : "border-white/10 bg-white/[0.02] text-white/50 hover:border-white/20 hover:text-white"
                      ].join(" ")}
                    >
                      {isSelected && <Check size={14} className="text-cyan-300" />}
                      <span>{t}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Contact & Project Details */}
            <div className="border-t border-white/[0.08] pt-10">
              <label className="block text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300/80 mb-6">
                4. Your Details & Requirements
              </label>

              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">
                    Full Name *
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder-white/20 focus:border-cyan-300/50 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">
                    Professional Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="sarah@company.com"
                    className="w-full border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder-white/20 focus:border-cyan-300/50 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">
                    Preferred Contact Channel
                  </label>
                  <select
                    value={formData.preferredContact}
                    onChange={(e) => setFormData({ ...formData, preferredContact: e.target.value })}
                    className="w-full border border-white/10 bg-[#0a0a0c] px-4 py-3.5 text-sm text-white focus:border-cyan-300/50 focus:outline-none transition-colors"
                  >
                    <option value="Email">Email</option>
                    <option value="Phone">Phone Call</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="LinkedIn">LinkedIn</option>
                  </select>
                </div>

                {formData.preferredContact !== "Email" && (
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">
                      {formData.preferredContact} Contact Details *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.contactInfo}
                      onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                      placeholder={formData.preferredContact === "LinkedIn" ? "https://linkedin.com/in/username" : "+1 (555) 000-0000"}
                      className="w-full border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-white placeholder-white/20 focus:border-cyan-300/50 focus:outline-none transition-colors"
                    />
                  </div>
                )}
              </div>

              <div className="mt-6">
                <label className="block text-[10px] uppercase tracking-[0.14em] text-white/40 mb-2">
                  Project Description & Goals *
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your product vision, key features, architecture requirements, or existing tech stack..."
                  className="w-full border border-white/10 bg-white/[0.03] p-4 text-sm text-white placeholder-white/20 focus:border-cyan-300/50 focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.14em] text-white/40">
                  <span className="flex items-center gap-1.5">
                    <Lock size={12} className="text-cyan-300" />
                    256-bit SSL Encrypted
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck size={12} className="text-cyan-300" />
                    Confidential Inquiry
                  </span>
                </div>

                <button
                  disabled={loading}
                  type="submit"
                  className="group inline-flex items-center justify-center gap-3 border border-cyan-300 bg-cyan-300 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-black transition-all hover:bg-white disabled:opacity-50"
                >
                  {loading ? "Transmitting Requirements..." : "Submit Project Inquiry"}
                  <Send size={15} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
              </div>
            </div>

          </form>
        </div>

      </div>

      <StatusModal
        isOpen={status.isOpen}
        onClose={() => setStatus((prev) => ({ ...prev, isOpen: false }))}
        type={status.type}
        title={status.title}
        message={status.message}
      />
    </section>
  );
}
