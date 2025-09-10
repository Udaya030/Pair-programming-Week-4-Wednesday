import { useState } from "react";
import { services as initialServices } from "../data";
// import "./Services.css"; // Commented out since the file doesn't exist yet
// import { FaBeer } from "react-icons/fa"; // Removed since it's not being used

function Services() {
  const [servicesData, setServicesData] = useState(initialServices);

  const removeService = (id) => {
    setServicesData(prev => prev.filter(service => service.id !== id));
  };

  const restoreServices = () => {
    setServicesData(initialServices);
  };

  return (
    <section className="services-section">
      <h2>Our Services</h2>
      <div className="services-list">
        {servicesData.map(service => (
          <div key={service.id} className="service-item">
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <button 
              className="remove-btn"
              onClick={() => removeService(service.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {servicesData.length === 0 && (
        <button className="restore-btn" onClick={restoreServices}>
          Restore Services
        </button>
      )}
    </section>
  );
}

export default Services;