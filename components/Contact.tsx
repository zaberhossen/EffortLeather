export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <footer className="contact" id="contact">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow" style={{ color: "var(--tan-light)" }}>
            Contact
          </span>
          <h2>Get in Touch</h2>
          <p>
            We would be glad to discuss your leather requirements. Reach out by email or
            visit us at our tannery-area office.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="icon" aria-hidden="true">
              <i className="ri-map-pin-line"></i>
            </div>
            <h3>Our Address</h3>
            <p>
              73, Hazaribagh,
              <br />
              Tannery Area,
              <br />
              Dhaka, Bangladesh.
            </p>
          </div>

          <div className="contact-card">
            <div className="icon" aria-hidden="true">
              <i className="ri-mail-line"></i>
            </div>
            <h3>Email Us</h3>
            <p>
              <a href="mailto:effortleather85@gmail.com">effortleather85@gmail.com</a>
              <br />
              <a href="mailto:rabitatrading@gmail.com">rabitatrading@gmail.com</a>
            </p>
          </div>

          <div className="contact-card">
            <div className="icon" aria-hidden="true">
              <i className="ri-phone-line"></i>
            </div>
            <h3>Call / WhatsApp</h3>
            <p>
              <a href="tel:+8801716553891">+880 17 1655 3891</a>
              <br />
              <a href="https://wa.me/8801716553891" target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-identity">
            <span className="brand-name">Effort Leather Company</span>

            <div className="footer-social">
              <a
                href="https://www.facebook.com/profile.php?id=100090909024280"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Effort Leather Company on Facebook"
              >
                <i className="ri-facebook-fill" aria-hidden="true"></i>
              </a>
              <a
                href="https://www.instagram.com/effortleather1985"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Effort Leather Company on Instagram"
              >
                <i className="ri-instagram-line" aria-hidden="true"></i>
              </a>
            </div>
          </div>

          <small>&copy; {year} Effort Leather Company. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}
