import React from "react";

function Map_1() {
  const lat = 28.7041; // client's latitude
  const lng = 77.1025; // client's longitude

  return (
    <div style={{ width: "100%", minHeight: "100%" }} className="">
      <iframe
        title="aligarh-map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3526.628668038474!2d78.06884902554671!3d27.8826749760826!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3974a485dc61a5b9%3A0xeb4709f243118ef4!2sManik%20Chowk%2C%20Aligarh%2C%20Uttar%20Pradesh%20202001!5e0!3m2!1sen!2sin!4v1759397286115!5m2!1sen!2sin"
        width="100%"
        
        style={{ border: 0,borderRadius:"10px" }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  );
}

export default Map_1;
