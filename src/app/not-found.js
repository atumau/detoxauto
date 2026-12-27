import Link from "next/link";
import { Home, CalendarCheck } from "lucide-react";
import "./not-found.css";

export default function NotFound() {
  return (
    <section className="section notfound-sec">
      <div className="container notfound-inner">
        <p className="notfound-code" aria-hidden="true">404</p>
        <h1>This road leads nowhere.</h1>
        <p className="t-muted">The page you are looking for has moved to another bay. Head back home or book your vehicle in.</p>
        <div className="notfound-btns">
          <Link href="/" className="btn btn-primary"><Home size={16} /> Back to Home</Link>
          <Link href="/book-appointment" className="btn btn-ghost"><CalendarCheck size={16} /> Book Appointment</Link>
        </div>
      </div>
    </section>
  );
}
