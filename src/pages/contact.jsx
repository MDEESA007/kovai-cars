import { useState } from "react";
import Navbar from "../components/navbar";
import "../styles/InnerPages.css";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const enquiries =
      JSON.parse(localStorage.getItem("kovaiEnquiries")) || [];

    enquiries.push({
      ...form,
      date: new Date().toLocaleString()
    });

    localStorage.setItem("kovaiEnquiries", JSON.stringify(enquiries));

    alert("Thank you! Your enquiry has been submitted.");

    setForm({
      name: "",
      email: "",
      phone: "",
      message: ""
    });
  };

  return (
    <>
      <Navbar />

      <section className="inner-hero">
        <span className="gold-label">GET IN TOUCH</span>
        <h1>We Are Here to Help You.</h1>
        <p>Have a question? Connect with the Kovai Cars team.</p>
      </section>

      <section className="content-section contact-layout">

        <div className="contact-details">
          <span className="gold-label">CONTACT INFORMATION</span>
          <h2>Let's Start a Conversation</h2>

          <div className="contact-item">
            <span>PHONE</span>
            <a href="tel:8760566678">+91 87605 66678</a>
          </div>

          <div className="contact-item">
            <span>EMAIL</span>
            <a href="mailto:m.d.eesa007@gmail.com">
              m.d.eesa007@gmail.com
            </a>
          </div>

          <div className="contact-item">
            <span>ADDRESS</span>
            <p>Coimbatore, Tamil Nadu, India</p>
          </div>

          <div className="contact-item">
            <span>WORKING HOURS</span>
            <p>Monday – Saturday | 9:30 AM – 7:00 PM</p>
          </div>
        </div>

        <div className="contact-form-box">
          <h2>Send an Enquiry</h2>

          <form onSubmit={handleSubmit}>
            <input
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Your Phone Number"
              value={form.phone}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="How can we help you?"
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />

            <button className="primary-btn" type="submit">
              Submit Enquiry
            </button>
          </form>
        </div>

      </section>
    </>
  );
}

export default Contact;