export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <p className="tag">T & C.P. Approved Residential Project</p>
          <h1>Shivay Residency</h1>
          <p className="subtitle">Everyone Deserves a Dream Home</p>
          <p className="price">
            Only <strong>799/-</strong> sq.ft.
          </p>
          <p className="description">
            A residential colony based on the idea of One Home, One Tree. Own your plot in a secure,
            clean, and well-planned environment.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href="#contact">Book a Site Visit</a>
            <a className="btn ghost" href="#plots">View Plot Details</a>
          </div>
        </div>
        <div className="hero-image">
          <img src="/assets/brochure-front.png" alt="Shivay Residency front brochure" />
        </div>
      </div>
    </section>
  );
}
