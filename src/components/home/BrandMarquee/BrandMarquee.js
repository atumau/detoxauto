import "./BrandMarquee.css";
const brands = ["Mercedes-Benz", "BMW", "Audi", "Porsche", "Jaguar", "Land Rover", "Lamborghini", "Ferrari", "Rolls-Royce", "McLaren", "Bentley", "Maserati"];
export default function BrandMarquee() {
  const row = [...brands, ...brands];
  return (
    <section className="marquee-section" data-skew aria-label="Vehicle brands we care for">
      <p className="container marquee-label">Trusted hands for the world&apos;s finest machines</p>
      <div className="marquee-track-wrap">
        <div className="marquee-track">
          {row.map((b, i) => <span className="marquee-item" key={i}>{b}<span className="marquee-dot" aria-hidden="true" /></span>)}
        </div>
      </div>
    </section>
  );
}
