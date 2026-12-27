const types = ["Hatchback", "Sedan", "SUV", "Luxury Car", "Sports Car", "Other"];
const fuels = ["Petrol", "Diesel", "Electric", "Hybrid", "CNG", "Other"];
export default function VehicleDetails({ register, errors }) {
  return (
    <div>
      <h2 className="bk-step-title">Vehicle Details</h2>
      <p className="bk-step-desc">Tell us about your vehicle so we prepare the right bays, products and film patterns.</p>
      <div className="form-grid">
        <div className="field field-full"><label>Vehicle Type *</label>
          <div className="bk-chips">{types.map((t) => (
            <label key={t} className="bk-chip"><input type="radio" value={t} {...register("vehicleType")} /><span>{t}</span></label>
          ))}</div>{errors.vehicleType && <span className="field-error">{errors.vehicleType.message}</span>}</div>
        <div className="field"><label htmlFor="bk-brand">Brand *</label><input id="bk-brand" {...register("brand")} placeholder="e.g. BMW" />{errors.brand && <span className="field-error">{errors.brand.message}</span>}</div>
        <div className="field"><label htmlFor="bk-model">Model *</label><input id="bk-model" {...register("model")} placeholder="e.g. 530i M Sport" />{errors.model && <span className="field-error">{errors.model.message}</span>}</div>
        <div className="field"><label htmlFor="bk-year">Manufacturing Year *</label><input id="bk-year" inputMode="numeric" {...register("year")} placeholder="2023" />{errors.year && <span className="field-error">{errors.year.message}</span>}</div>
        <div className="field"><label htmlFor="bk-fuel">Fuel Type *</label><select id="bk-fuel" {...register("fuel")}><option value="">Select fuel…</option>{fuels.map((f) => <option key={f} value={f}>{f}</option>)}</select>{errors.fuel && <span className="field-error">{errors.fuel.message}</span>}</div>
        <div className="field field-full"><label htmlFor="bk-reg">Registration Number (optional)</label><input id="bk-reg" {...register("registration")} placeholder="e.g. UP 32 XX 1234" /></div>
      </div>
    </div>
  );
}
