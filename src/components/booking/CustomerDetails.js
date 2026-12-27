export default function CustomerDetails({ register, errors }) {
  return (
    <div>
      <h2 className="bk-step-title">Customer Details</h2>
      <p className="bk-step-desc">Where should we send your confirmation and day-of updates?</p>
      <div className="form-grid">
        <div className="field"><label htmlFor="cu-name">Full Name *</label><input id="cu-name" {...register("fullName")} placeholder="Your full name" />{errors.fullName && <span className="field-error">{errors.fullName.message}</span>}</div>
        <div className="field"><label htmlFor="cu-mobile">Mobile Number *</label><input id="cu-mobile" inputMode="tel" {...register("mobile")} placeholder="+91 …" />{errors.mobile && <span className="field-error">{errors.mobile.message}</span>}</div>
        <div className="field"><label htmlFor="cu-email">Email Address *</label><input id="cu-email" type="email" {...register("email")} placeholder="you@example.com" />{errors.email && <span className="field-error">{errors.email.message}</span>}</div>
        <div className="field"><label htmlFor="cu-city">City *</label><input id="cu-city" {...register("city")} placeholder="Your city" />{errors.city && <span className="field-error">{errors.city.message}</span>}</div>
        <div className="field field-full"><label>Preferred Contact Method *</label>
          <div className="bk-chips">{["whatsapp", "call", "email"].map((m) => (
            <label key={m} className="bk-chip"><input type="radio" value={m} {...register("contactMethod")} /><span>{m === "whatsapp" ? "WhatsApp" : m === "call" ? "Phone Call" : "Email"}</span></label>
          ))}</div>{errors.contactMethod && <span className="field-error">{errors.contactMethod.message}</span>}</div>
        <div className="field field-full"><label htmlFor="cu-add">Additional Requirements</label><textarea id="cu-add" rows="3" {...register("additional")} placeholder="Anything we should know — pick-up, pets, damage concerns…" /></div>
      </div>
    </div>
  );
}
