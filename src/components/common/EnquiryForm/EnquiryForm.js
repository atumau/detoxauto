"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Send, CheckCircle2, AlertCircle, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/common/SocialIcons";
import { enquirySchema } from "@/lib/validation";
import { services } from "@/data/services";
import { siteConfig } from "@/data/siteConfig";
import { submitEnquiry } from "@/lib/notify";
import "./EnquiryForm.css";

export default function EnquiryForm({ defaultService = "", compact = false }) {
  const [status, setStatus] = useState({ type: null, msg: "" });
  const [lead, setLead] = useState(null);
  const { register, handleSubmit, reset, setError, clearErrors, formState: { errors } } = useForm({
    defaultValues: { service: defaultService },
  });
  const [isSubmitting, setSubmitting] = useState(false);
  const onSubmit = async (data) => {
    setStatus({ type: null, msg: "" }); clearErrors();
    const parsed = enquirySchema.safeParse(data);
    if (!parsed.success) {
      (parsed.error.issues || []).forEach((iss) => setError(iss.path[0], { type: "manual", message: iss.message }));
      return;
    }
    if (data.company) { setStatus({ type: "success", msg: "Enquiry cleared." }); reset(); return; }
    setSubmitting(true);
    try {
      const result = await submitEnquiry({ ...data, serviceInterest: data.service });
      setLead(result);
      setStatus({
        type: "success",
        msg: result.emailSent
          ? `Enquiry ${result.reference} has been emailed to the studio. You can also press Send in the WhatsApp chat for a faster reply.`
          : `Almost done — press Send in the WhatsApp window to deliver enquiry ${result.reference} (or use Send via Email App below).`,
      });
      reset();
    } catch (e) { setStatus({ type: "error", msg: "Could not open WhatsApp/email. Please call us or try again." }); } finally { setSubmitting(false); }
  };
  const waText = encodeURIComponent("Hi DETOX AUTO, I would like to enquire about a service for my car.");
  return (
    <form className={`enquiry-form ${compact ? "enquiry-form--compact" : ""}`} onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="form-grid">
        <div className="field"><label htmlFor="enq-name">Name *</label><input id="enq-name" {...register("name")} placeholder="Your full name" />{errors.name && <span className="field-error">{errors.name.message}</span>}</div>
        <div className="field"><label htmlFor="enq-mobile">Mobile *</label><input id="enq-mobile" {...register("mobile")} placeholder="+91 …" inputMode="tel" />{errors.mobile && <span className="field-error">{errors.mobile.message}</span>}</div>
        <div className="field"><label htmlFor="enq-email">Email *</label><input id="enq-email" type="email" {...register("email")} placeholder="you@example.com" />{errors.email && <span className="field-error">{errors.email.message}</span>}</div>
        <div className="field"><label htmlFor="enq-vehicle">Vehicle Model</label><input id="enq-vehicle" {...register("vehicleModel")} placeholder="e.g. BMW 530i" /></div>
        <div className="field field-full"><label htmlFor="enq-service">Interested Service</label>
          <select id="enq-service" {...register("service")}>
            <option value="">Select a service…</option>
            {services.map((s) => <option key={s.slug} value={s.title}>{s.title}</option>)}
            <option value="Other / Not sure">Other / Not sure yet</option>
          </select>
        </div>
        <div className="field field-full"><label htmlFor="enq-message">Message *</label><textarea id="enq-message" rows="4" {...register("message")} placeholder="Tell us about your car and what you need…" />{errors.message && <span className="field-error">{errors.message.message}</span>}</div>
        <input type="text" {...register("company")} className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      </div>
      {status.type === "success" && <p className="form-msg form-msg--success" role="status"><CheckCircle2 size={18} /> {status.msg}</p>}
      {status.type === "success" && lead && (
        <div className="lead-sent-actions">
          <a className="btn btn-primary btn-sm" href={lead.whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={16} /> Send on WhatsApp</a>
          {!lead.emailSent && <a className="btn btn-ghost btn-sm" href={lead.mailtoUrl}><Mail size={15} /> Send via Email App</a>}
        </div>
      )}
      {status.type === "error" && <p className="form-msg form-msg--error" role="alert"><AlertCircle size={18} /> {status.msg}</p>}
      <p className="t-small t-muted" style={{ marginBottom: "0.9rem" }}>
        Tip: When WhatsApp opens, please attach 2–3 clear photos of your car (or the panels you want treated) in the chat so we can give you an accurate quote.
      </p>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}><Send size={16} /> {isSubmitting ? "Opening WhatsApp…" : "Send via WhatsApp + Email"}</button>
        <a className="btn btn-ghost" href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${waText}`} target="_blank" rel="noreferrer"><WhatsAppIcon size={16} /> WhatsApp Us</a>
      </div>
    </form>
  );
}
