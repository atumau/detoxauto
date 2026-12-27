const labels = ["Select Service", "Vehicle Details", "Select Package", "Date & Time", "Customer Details", "Review & Confirm"];
export default function BookingSteps({ step }) {
  return (
    <ol className="bk-progress" aria-label="Booking progress">
      {labels.map((label, i) => (
        <li key={label} className={`bk-progress-item ${i < step ? "is-done" : ""} ${i === step ? "is-current" : ""}`} aria-current={i === step ? "step" : undefined}>
          <span className="bk-progress-num">{String(i + 1).padStart(2, "0")}</span>
          <span className="bk-progress-label">{label}</span>
          <span className="bk-progress-bar" aria-hidden="true" />
        </li>
      ))}
    </ol>
  );
}
