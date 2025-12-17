// Miniprojects 4: Subscription Form

import { useState } from "react";

function SubscriptionForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    agreed: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Subscription successful!");
      setFormData({ name: "", email: "", agreed: false });
    }
  };

  return (
    <div style={{ maxWidth: "450px", margin: "50px auto" }}>
      <h2>Subscription Form</h2>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>

        {/* Checkbox */}
        <div style={{ marginTop: "10px" }}>
          <input
            type="checkbox"
            name="agreed"
            checked={formData.agreed}
            onChange={handleChange}
          />
          <label style={{ marginLeft: "8px" }}>
            I agree to the terms & conditions
          </label>
        </div>

        <button
          type="submit"
          disabled={!formData.agreed}
          style={{
            marginTop: "15px",
            padding: "8px 16px",
            cursor: formData.agreed ? "pointer" : "not-allowed",
            backgroundColor: "blue",
            color: "white"
          }}
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}

export default SubscriptionForm;
