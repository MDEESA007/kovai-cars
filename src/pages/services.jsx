import Navbar from "../components/navbar";
import "../styles/InnerPages.css";

function Services() {
  const services = [
    {
      icon: "🚘",
      title: "Car Discovery",
      description:
        "Explore different automobile models and find a vehicle that suits your preferences."
    },
    {
      icon: "🔍",
      title: "Vehicle Information",
      description:
        "Review vehicle specifications, features, images and pricing information."
    },
    {
      icon: "🤝",
      title: "Buying Assistance",
      description:
        "Get in touch with our team for assistance throughout your car selection journey."
    },
    {
      icon: "📋",
      title: "Sell Your Car",
      description:
        "Submit your vehicle information and connect with our team regarding your selling enquiry."
    },
    {
      icon: "📅",
      title: "Test Drive Enquiry",
      description:
        "Contact our team to enquire about arranging a test drive."
    },
    {
      icon: "💬",
      title: "Customer Support",
      description:
        "Reach out to us for questions and assistance related to our platform."
    }
  ];

  return (
    <>
      <Navbar />

      <section className="inner-hero">
        <span className="gold-label">WHAT WE OFFER</span>
        <h1>Services Designed Around You.</h1>
        <p>A convenient automobile discovery experience.</p>
      </section>

      <section className="content-section">
        <div className="feature-grid services-grid">
          {services.map((service, index) => (
            <div className="feature-box service-card" key={index}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Services;