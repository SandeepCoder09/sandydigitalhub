"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCheck,
  Loader2,
  Mail,
  MapPin,
  Send,
  ShieldCheck,
} from "lucide-react";
import { ECOSYSTEM_CONFIG } from "@/config/ecosystem";
import { PerspectiveGrid } from "@/components/sdh/PerspectiveGrid";
import { SdhBadge } from "@/components/sdh/PlatformUI";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    department: "GENERAL",
    relatedRequestNumber: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.subject || !form.message) {
      setErrorMsg("Please fill in all required fields (*).");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubmittedId(data.enquiryNumber);
      } else {
        setErrorMsg(data.error || "Failed to submit enquiry.");
      }
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : "Submission error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <section className="relative overflow-hidden border-b border-[var(--sdh-border)] bg-[var(--sdh-bg)] py-14 sm:py-20">
        <PerspectiveGrid />
        <div className="relative mx-auto max-w-4xl space-y-4 px-4 text-center sm:px-6">
          <SdhBadge tone="purple">
            <Mail size={12} /> Direct Communication
          </SdhBadge>
          <h1 className="sdh-display text-3xl font-extrabold tracking-[-0.03em] text-[var(--sdh-text)] sm:text-5xl">
            Get in{" "}
            <span className="sdh-editorial italic font-normal sdh-text-gradient">
              touch.
            </span>
          </h1>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-[var(--sdh-text-secondary)] sm:text-base">
            Questions, feedback, project collaborations, or platform support —
            send your message straight to SANDY DIGITAL HUB.
          </p>
        </div>
      </section>

      <section className="bg-[var(--sdh-bg-soft)] py-12 sm:py-18">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-5">
            <div className="sdh-surface space-y-4 rounded-3xl p-6">
              <h2 className="sdh-display text-lg font-bold text-[var(--sdh-text)]">
                Direct Channels
              </h2>
              <div className="space-y-3 text-sm">
                <a
                  href="mailto:helpsandydigitalhub@gmail.com"
                  className="flex items-start gap-3 rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] p-4 transition-colors hover:border-[#8B5CF6]"
                >
                  <Mail size={18} className="mt-0.5 shrink-0 text-[#7C3AED]" />
                  <div>
                    <span className="block font-bold text-[var(--sdh-text)]">
                      Official Email
                    </span>
                    <span className="text-xs text-[var(--sdh-text-secondary)]">
                      helpsandydigitalhub@gmail.com
                    </span>
                  </div>
                </a>
                <div className="flex items-start gap-3 rounded-2xl border border-[var(--sdh-border)] bg-[var(--sdh-bg-soft)] p-4">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-[#7C3AED]" />
                  <div>
                    <span className="block font-bold text-[var(--sdh-text)]">
                      Location
                    </span>
                    <span className="text-xs text-[var(--sdh-text-secondary)]">
                      Kanpur, Uttar Pradesh
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] p-6 text-white">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#A78BFA]" />
                <h3 className="sdh-display text-base font-bold">
                  Active Request Support
                </h3>
              </div>
              <p className="text-xs leading-relaxed text-[#B8B2C4]">
                For active order updates, uploads, or timeline escalations, open
                a ticket in the dedicated Support Center.
              </p>
              <Link
                href="/support"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#8B5CF6]"
              >
                Go to Support Center →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="sdh-surface rounded-3xl p-6 sm:p-8">
              {submittedId ? (
                <div className="space-y-4 py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                    <CheckCheck size={28} />
                  </div>
                  <h2 className="sdh-display text-2xl font-bold text-[var(--sdh-text)]">
                    Enquiry Submitted
                  </h2>
                  <p className="text-sm text-[var(--sdh-text-secondary)]">
                    Reference ID:{" "}
                    <strong className="sdh-mono text-[var(--sdh-accent-text)]">
                      {submittedId}
                    </strong>
                  </p>
                  <p className="mx-auto max-w-sm text-xs text-[var(--sdh-text-muted)]">
                    We will review your message and reply within 24 business
                    hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedId(null);
                      setForm({
                        name: "",
                        email: "",
                        phone: "",
                        department: "GENERAL",
                        relatedRequestNumber: "",
                        subject: "",
                        message: "",
                      });
                    }}
                    className="cursor-pointer rounded-xl bg-[#7C3AED] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#5B21B6]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h2 className="sdh-display text-xl font-bold text-[var(--sdh-text)]">
                      Send an Enquiry
                    </h2>
                    <p className="text-xs text-[var(--sdh-text-muted)]">
                      Choose a topic below so your message goes straight to the right place.
                    </p>
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-center gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs font-semibold text-rose-700 dark:text-rose-300"
                    >
                      <AlertCircle size={15} className="shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <span className="block text-xs font-bold text-[var(--sdh-text)]">
                      Topic *
                    </span>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="group" aria-label="Enquiry topic">
                      {ECOSYSTEM_CONFIG.contactDepartments.map((dept) => {
                        const active = form.department === dept.id;
                        return (
                          <button
                            key={dept.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() =>
                              setForm((f) => ({ ...f, department: dept.id }))
                            }
                            className={`cursor-pointer rounded-xl border p-3 text-left text-xs font-semibold transition-all ${
                              active
                                ? "border-[#8B5CF6] bg-[var(--sdh-primary-soft)] text-[var(--sdh-accent-text)]"
                                : "border-[var(--sdh-border)] bg-[var(--sdh-input)] text-[var(--sdh-text-secondary)] hover:border-[#8B5CF6]/50"
                            }`}
                          >
                            {dept.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1 block text-xs font-bold text-[var(--sdh-text)]">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        placeholder="e.g. Ankit Sharma"
                        className="w-full rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-input)] px-3.5 py-2.5 text-sm text-[var(--sdh-text)] placeholder:text-[var(--sdh-text-muted)] focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1 block text-xs font-bold text-[var(--sdh-text)]">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-input)] px-3.5 py-2.5 text-sm text-[var(--sdh-text)] placeholder:text-[var(--sdh-text-muted)] focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="mb-1 block text-xs font-bold text-[var(--sdh-text)]">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, phone: e.target.value }))
                        }
                        placeholder="+91 9876543210"
                        className="w-full rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-input)] px-3.5 py-2.5 text-sm text-[var(--sdh-text)] placeholder:text-[var(--sdh-text-muted)] focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-request-id" className="mb-1 block text-xs font-bold text-[var(--sdh-text)]">
                        Request ID (Optional)
                      </label>
                      <input
                        id="contact-request-id"
                        name="relatedRequestNumber"
                        type="text"
                        value={form.relatedRequestNumber}
                        onChange={(e) =>
                          setForm((f) => ({
                            ...f,
                            relatedRequestNumber: e.target.value,
                          }))
                        }
                        placeholder="e.g. SDH-20260821-F4A8"
                        className="w-full rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-input)] px-3.5 py-2.5 text-sm text-[var(--sdh-text)] placeholder:text-[var(--sdh-text-muted)] focus:border-[#8B5CF6] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="mb-1 block text-xs font-bold text-[var(--sdh-text)]">
                      Subject *
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, subject: e.target.value }))
                      }
                      placeholder="Brief summary of your message"
                      className="w-full rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-input)] px-3.5 py-2.5 text-sm text-[var(--sdh-text)] placeholder:text-[var(--sdh-text-muted)] focus:border-[#8B5CF6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1 block text-xs font-bold text-[var(--sdh-text)]">
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, message: e.target.value }))
                      }
                      placeholder="Share details so we can help effectively..."
                      className="w-full rounded-xl border border-[var(--sdh-border)] bg-[var(--sdh-input)] px-3.5 py-2.5 text-sm text-[var(--sdh-text)] placeholder:text-[var(--sdh-text-muted)] focus:border-[#8B5CF6] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#7C3AED] text-sm font-semibold text-white shadow-[0_14px_28px_-14px_rgba(124,58,237,0.8)] transition-colors hover:bg-[#5B21B6] disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" /> Sending
                        Enquiry...
                      </>
                    ) : (
                      <>
                        <Send size={15} /> Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
