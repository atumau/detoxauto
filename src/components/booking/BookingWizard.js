"use client";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, AlertCircle, CalendarCheck } from "lucide-react";
import BookingSteps from "./BookingSteps";
import ServiceSelection from "./ServiceSelection";
import VehicleDetails from "./VehicleDetails";
import PackageSelection from "./PackageSelection";
import DateTimeSelection from "./DateTimeSelection";
import CustomerDetails from "./CustomerDetails";
import BookingReview from "./BookingReview";
import BookingSuccess from "./BookingSuccess";
import { submitBooking } from "@/lib/notify";
import { step1Schema, step2Schema, step3Schema, step4Schema, step5Schema, bookingPackages } from "@/lib/validation";
import { services } from "@/data/services";
import "./BookingWizard.css";

const stepSchemas = [step1Schema, step2Schema, step3Schema, step4Schema, step5Schema];

export default function BookingWizard({ preselect = "", preselectVehicleType = "", preselectTier = "" }) {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [result, setResult] = useState(null);
  const form = useForm({ mode: "onSubmit", defaultValues: { services: preselect ? [preselect] : [], vehicleType: preselectVehicleType, brand: "", model: "", year: "", fuel: "", registration: "", packageId: "", date: "", time: "", fullName: "", mobile: "", email: "", city: "", additional: preselectTier ? `Interested in ${preselectTier} tier` : "", contactMethod: "whatsapp", consent: false } });
  const { register, watch, setValue, getValues, setError, clearErrors, formState: { errors } } = form;
  const selectedServices = watch("services") || [];

  const toggleService = (slug) => {
    const cur = getValues("services") || [];
    const next = cur.includes(slug) ? cur.filter((s) => s !== slug) : [...cur, slug];
    setValue("services", next, { shouldValidate: false });
    if (next.length) clearErrors("services");
  };

  const applyIssues = (issues) => {
    issues.forEach((iss) => setError(iss.path[0], { type: "manual", message: iss.message }));
  };

  const next = () => {
    setServerError("");
    const schema = stepSchemas[step];
    if (!schema) return;
    const parsed = schema.safeParse(getValues());
    if (!parsed.success) { applyIssues(parsed.error.issues || parsed.error.errors || []); return; }
    clearErrors();
    setStep((s) => Math.min(5, s + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = () => { setServerError(""); setStep((s) => Math.max(0, s - 1)); };

  const submit = async () => {
    setServerError("");
    const data = getValues();
    const parsed = stepSchemas.map((sc) => sc.safeParse(data)).find((r) => !r.success);
    if (parsed) { applyIssues(parsed.error.issues || []); setStep(Math.max(0, stepSchemas.findIndex((sc) => !sc.safeParse(data).success))); return; }
    if (!data.consent) { setError("consent", { type: "manual", message: "Please accept the terms to continue" }); return; }
    setSubmitting(true);
    try {
      const [slug, id] = (data.packageId || "").split(":");
      const pkg = (bookingPackages[slug] || []).find((p) => p.id === id);
      const svc = services.find((s) => s.slug === slug);
      const packageLabel = pkg ? `${svc?.title || ""} — ${pkg.name}` : "To be confirmed on call";
      const svcTitles = (data.services || []).map((s) => services.find((x) => x.slug === s)?.title || s).join(", ");
      const summaryLines = [
        `Service(s): ${svcTitles}`,
        `Package: ${packageLabel}`,
        `Vehicle: ${[data.year, data.brand, data.model].filter(Boolean).join(" ")}${data.fuel ? ` (${data.fuel})` : ""}`.trim(),
        data.registration ? `Registration: ${data.registration}` : null,
        `Date & Time: ${data.date || ""} at ${data.time || ""}`,
        `Name: ${data.fullName}`,
        `Mobile: ${data.mobile}`,
        data.email ? `Email: ${data.email}` : null,
        data.city ? `City: ${data.city}` : null,
        data.additional ? `Notes: ${data.additional}` : null,
      ].filter(Boolean);
      const lead = await submitBooking(data, summaryLines);
      setResult({ reference: lead.reference, whatsappUrl: lead.whatsappUrl, mailtoUrl: lead.mailtoUrl, emailSent: lead.emailSent, summary: { ...data, packageLabel } });
    } catch (e) { setServerError("Could not open WhatsApp. Please check your connection and try again, or call us."); } finally { setSubmitting(false); }
  };

  const stepContent = useMemo(() => {
    switch (step) {
      case 0: return <ServiceSelection selected={selectedServices} onToggle={toggleService} error={errors.services?.message} />;
      case 1: return <VehicleDetails register={register} errors={errors} />;
      case 2: return <PackageSelection selectedServices={selectedServices} register={register} errors={errors} />;
      case 3: return <DateTimeSelection register={register} errors={errors} watch={watch} />;
      case 4: return <CustomerDetails register={register} errors={errors} />;
      default: return <BookingReview data={getValues()} onEdit={setStep} register={register} errors={errors} />;
    }
  }, [step, selectedServices, errors]);

  if (result) return <BookingSuccess reference={result.reference} summary={result.summary} whatsappUrl={result.whatsappUrl} mailtoUrl={result.mailtoUrl} emailSent={result.emailSent} />;
  return (
    <div className="bk-shell">
      <BookingSteps step={step} />
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -36 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
          {stepContent}
        </motion.div>
      </AnimatePresence>
      {serverError && <p className="form-msg form-msg--error" role="alert"><AlertCircle size={18} /> {serverError}</p>}
      <div className="bk-nav">
        {step > 0 ? <button type="button" className="btn btn-ghost" onClick={back}><ArrowLeft size={16} /> Back</button> : <span />}
        {step < 5 ? (
          <button type="button" className="btn btn-primary" onClick={next}>Continue <ArrowRight size={16} /></button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={submit} disabled={submitting}><CalendarCheck size={16} /> {submitting ? "Opening WhatsApp…" : "Send Booking via WhatsApp + Email"}</button>
        )}
      </div>
      <p className="bk-note">Submitting opens WhatsApp with your booking ready to send, and emails a copy straight to the studio. No account, no payment on this page.</p>
    </div>
  );
}
