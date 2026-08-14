export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-media">
            <img
              src="/images/profile_image.jpeg"
              alt="Effort Leather Company inspecting premium leather hides"
              loading="lazy"
            />
          </div>
          <div className="about-text">
            <span className="eyebrow">About Us</span>
            <h2>Rooted in Hazaribagh, Dhaka&apos;s Tannery Heartland</h2>
            <p>
              Effort Leather Company is based in <strong>Hazaribagh</strong>, the renowned
              tannery area of Dhaka, Bangladesh — a district with a long and respected
              tradition in leather production.
            </p>
            <p>
              We supply <strong>premium leather</strong> — from wet-blue and crust to fully
              finished hides — to both global and local markets. Every consignment is
              hand-inspected for quality, consistency, and finish, so our clients can build
              their products with complete confidence.
            </p>
            <p>
              Whether you are a manufacturer of footwear, bags, garments, or upholstery, we
              work closely with you to deliver the right leather, on time, at the right price.
            </p>

            <div className="about-stats">
              <div className="stat">
                <div className="num">100%</div>
                <div className="label">Quality Checked</div>
              </div>
              <div className="stat">
                <div className="num">Global</div>
                <div className="label">Export Ready</div>
              </div>
              <div className="stat">
                <div className="num">All Types</div>
                <div className="label">Of Leather</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
