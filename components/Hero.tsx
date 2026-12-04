export default function Hero() {
  return (
    <section className="hero" id="home">
      <video autoPlay muted loop playsInline>
        <source src="/videos/video_01.mp4" type="video/mp4" />
      </video>
      <div className="hero-inner">
        <span className="eyebrow">Hazaribagh &bull; Dhaka &bull; Bangladesh</span>
        <h1>Effort Leather Company</h1>
        <p className="slogan">Premier Provider of All Kinds of Leather.</p>
        <div className="hero-cta">
          <a href="#catalog" className="btn">
            View Products
          </a>
          <a href="#contact" className="btn btn-outline">
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
