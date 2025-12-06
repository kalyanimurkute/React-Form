import React, { useState } from "react";

export default function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    password: "",
    gender: "",
    address: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.age < 18) {
      alert("Age must be 18 or above!");
      return;
    }

    alert("Registration Successful!");
    console.log(formData);
  };

  return (
    <div className="container">

      <h2>Hello, {formData.name ? formData.name : "User"} </h2>

      {formData.age && <p>You are {formData.age} years old.</p>}

      <form onSubmit={handleSubmit} className="form-box">

     
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
        />

        {formData.age && formData.age < 18 && (
          <p style={{ color: "red" }}>Age must be at least 18 years old</p>
        )}

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />

     
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
        />

      
        <textarea
          name="address"
          placeholder="Enter Address"
          value={formData.address}
          onChange={handleChange}
          style={{ padding: "10px", borderRadius: "10px", marginTop: "10px" }}
        ></textarea>

    
        <div style={{ marginTop: "10px" }}>
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              checked={formData.gender === "Male"}
              onChange={handleChange}
            />{" "}
            Male
          </label>

          <label style={{ marginLeft: "20px" }}>
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={formData.gender === "Female"}
              onChange={handleChange}
            />{" "}
            Female
          </label>
        </div>


        <button type="submit" style={{ marginTop: "15px" }}>
          Register
        </button>
      </form>
    </div>
  );
}
