import React, { useState } from "react";

function EnrollForm({ course, onNext, onCancel }) {
  const [student, setStudent] = useState({
    name: localStorage.getItem("username") || "",
    email: "",
    phone: "",
    paymentMethod: "UPI",
    upiId: ""
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    if (!student.name || !student.email || !student.phone) {
      alert("Please fill all fields");
      return;
    }

    if (
      student.paymentMethod === "UPI" &&
      student.upiId.trim() === ""
    ) {
      alert("Please enter your UPI ID");
      return;
    }

    onNext(student);
  };

  return (
    <div className="form-card">
      <h2>Course Enrollment</h2>

      <input
        type="text"
        name="name"
        placeholder="Student Name"
        value={student.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={student.phone}
        onChange={handleChange}
      />

      <div className="course-details">
        <h3>Selected Course</h3>

        <p><strong>Course :</strong> {course.courseName}</p>
        <p><strong>Duration :</strong> {course.duration}</p>
        <p><strong>Fee :</strong> ₹{course.fee}</p>
      </div>

      <h3 style={{ marginTop: "20px", marginBottom: "10px", color: "white" }}>
        Payment Method
      </h3>

      <select
        name="paymentMethod"
        value={student.paymentMethod}
        onChange={handleChange}
      >
        <option value="UPI">UPI</option>
        <option value="Debit Card">Debit Card</option>
        <option value="Credit Card">Credit Card</option>
        <option value="Net Banking">Net Banking</option>
      </select>

      {student.paymentMethod === "UPI" && (
        <input
          type="text"
          name="upiId"
          placeholder="Enter UPI ID (example@upi)"
          value={student.upiId}
          onChange={handleChange}
        />
      )}

      <div className="button-row">
        <button onClick={handleSubmit}>
          Proceed to Payment
        </button>

        <button onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

export default EnrollForm;