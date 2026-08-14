const FEATURES = [
  {
    icon: "ri-sparkling-2-line",
    title: "Premium Selection",
    text: "Carefully graded cow, buffalo, and goat hides selected for consistency, strength, and a flawless surface.",
  },
  {
    icon: "ri-recycle-line",
    title: "Ethical Tanning",
    text: "Rooted in Hazaribagh's tannery heritage, we combine traditional craftsmanship with modern, responsible processing.",
  },
  {
    icon: "ri-flight-takeoff-line",
    title: "Global Supply",
    text: "Reliable, on-time delivery of wet-blue, crust, and finished leather to buyers across local and international markets.",
  },
];

export default function Intro() {
  return (
    <section className="intro">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">Our Commitment</span>
          <h2>Quality Leather, Crafted with Effort</h2>
          <p>
            From raw hides to beautifully finished leather, we uphold the highest standards
            of quality at every stage — sourcing, tanning, and finishing — so our partners
            receive material they can trust.
          </p>
        </div>

        <div className="intro-grid">
          {FEATURES.map((f) => (
            <div className="feature" key={f.title}>
              <div className="icon" aria-hidden="true">
                <i className={f.icon}></i>
              </div>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
