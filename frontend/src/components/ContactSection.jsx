import { useState } from "react";

const initial = {
  fullName: "",
  mobile: "",
  email: "",
  requirement: "Plot Visit",
  message: ""
};

export default function ContactSection() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("");

  const onChange = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:4000"}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("Inquiry sent successfully.");
      setForm(initial);
    } catch {
      setStatus("Could not submit right now. Please try again.");
    }
  };

  return (
    <section id="contact" className="section section-soft">
      <div className="container contact-grid">
        <div>
          <h2>For Site Visit / Inquiries Contact</h2>
          <p>Share your name and mobile number, and our team will contact you shortly.</p>
          <p><strong>Price:</strong> 799/- per sq.ft.</p>
          <p><strong>Project:</strong> Shivay Residency</p>
        </div>
        <form className="contact-form" onSubmit={onSubmit}>
          <label>Full Name<input name="fullName" value={form.fullName} onChange={onChange} required /></label>
          <label>Mobile Number<input name="mobile" value={form.mobile} onChange={onChange} required /></label>
          <label>Email (Optional)<input name="email" type="email" value={form.email} onChange={onChange} /></label>
          <label>
            Your Requirement
            <select name="requirement" value={form.requirement} onChange={onChange}>
              <option>Plot Visit</option>
              <option>Price Information</option>
              <option>Booking Process</option>
              <option>Other</option>
            </select>
          </label>
          <label>Message<textarea name="message" rows="4" value={form.message} onChange={onChange} /></label>
          <button type="submit" className="btn primary">Send Inquiry</button>
          {status ? <p className="status">{status}</p> : null}
        </form>
      </div>
    </section>
  );
}
