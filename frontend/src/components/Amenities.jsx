import { amenitiesLeft, amenitiesRight } from "../data";

export default function Amenities() {
  return (
    <section id="amenities" className="section">
      <div className="container">
        <h2>Available Amenities</h2>
        <div className="amenity-grid">
          <ul>{amenitiesLeft.map((item) => <li key={item}>{item}</li>)}</ul>
          <ul>{amenitiesRight.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
        <p className="offer">Free Registry on One-Time Full Cash Payment*</p>
      </div>
    </section>
  );
}
